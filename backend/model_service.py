"""
Model service for Career Path Predictor.
Handles TensorFlow model loading, text preprocessing, and prediction.

Uses Keras 3 API (standalone keras) with TensorFlow backend.
"""

import os

# Set Keras backend before importing keras
os.environ["KERAS_BACKEND"] = "tensorflow"

import json
import pickle
import re
import time
from typing import Optional

import numpy as np
import keras
from keras import layers, ops


# ── Custom Attention Layer ────────────────────────────────────
# Must match the exact architecture used during training.
class AttentionLayer(layers.Layer):
    """Bahdanau-style attention layer (custom, matches training code)."""

    def __init__(self, units=64, **kwargs):
        super(AttentionLayer, self).__init__(**kwargs)
        self.units = units
        self.W = layers.Dense(units, use_bias=False)
        self.V = layers.Dense(1, use_bias=False)

    def build(self, input_shape):
        self.W.build(input_shape)
        self.V.build((input_shape[0], input_shape[1], self.units))
        super(AttentionLayer, self).build(input_shape)

    def call(self, hidden_states):
        score = self.V(ops.tanh(self.W(hidden_states)))
        attn_w = ops.softmax(score, axis=1)
        context = ops.sum(attn_w * hidden_states, axis=1)
        return context, ops.squeeze(attn_w, axis=-1)

    def get_config(self):
        cfg = super().get_config()
        cfg.update({"units": self.units})
        return cfg


# ── Build Model Architecture ─────────────────────────────────
def build_model(cfg: dict) -> keras.Model:
    """Reconstruct the model architecture from config."""
    text_input = keras.Input(shape=(cfg["max_len"],), name="text_input")
    x = layers.Embedding(cfg["vocab_size"], cfg["embed_dim"], name="embedding")(
        text_input
    )
    x = layers.SpatialDropout1D(0.3)(x)
    x = layers.Bidirectional(
        layers.LSTM(128, return_sequences=True, dropout=0.2, recurrent_dropout=0.1),
        name="bilstm",
    )(x)
    context, _ = AttentionLayer(units=64, name="attention")(x)
    x_text = layers.Dropout(0.4)(context)

    feat_input = keras.Input(shape=(4,), name="feat_input")
    x_feat = layers.Dense(32, activation="relu", name="feat_dense")(feat_input)
    x_feat = layers.Dropout(0.3)(x_feat)

    merged = layers.Concatenate(name="merge")([x_text, x_feat])
    merged = layers.Dense(256, activation="relu", name="dense_1")(merged)
    merged = layers.BatchNormalization()(merged)
    merged = layers.Dropout(0.4)(merged)
    merged = layers.Dense(128, activation="relu", name="dense_2")(merged)
    merged = layers.Dropout(0.3)(merged)

    output = layers.Dense(cfg["num_classes"], activation="softmax", name="output")(
        merged
    )
    return keras.Model(
        inputs=[text_input, feat_input], outputs=output, name="CareerPathClassifier"
    )


# ── Tokenizer helper (Keras 3 removed texts_to_sequences) ────
def texts_to_sequences_compat(tokenizer, texts):
    """
    Compatible tokenizer call that works with both old-style
    Keras Tokenizer (pickled from training) and Keras 3.
    """
    # The pickled tokenizer is a keras.preprocessing.text.Tokenizer
    # from Keras 2 / tf.keras — it has texts_to_sequences method
    return tokenizer.texts_to_sequences(texts)


def pad_sequences_compat(sequences, maxlen, padding="post", truncating="post"):
    """Pad sequences without relying on tf.keras.preprocessing."""
    result = []
    for seq in sequences:
        if len(seq) > maxlen:
            if truncating == "post":
                seq = seq[:maxlen]
            else:
                seq = seq[-maxlen:]
        pad_len = maxlen - len(seq)
        if padding == "post":
            seq = seq + [0] * pad_len
        else:
            seq = [0] * pad_len + seq
        result.append(seq)
    return np.array(result, dtype="int32")


# ── Model Service Singleton ──────────────────────────────────
class ModelService:
    """Singleton service that loads and manages the ML model."""

    def __init__(self):
        self.model: Optional[keras.Model] = None
        self.tokenizer = None
        self.config: dict = {}
        self.label_map: dict[int, str] = {}
        self.max_len: int = 300
        self.feat_min: Optional[np.ndarray] = None
        self.feat_max: Optional[np.ndarray] = None
        self.domain_stops: set[str] = set()
        self.has_translator: bool = False
        self._loaded: bool = False

    def load(self, model_dir: str) -> None:
        """
        Load model weights, tokenizer, and config from the saved_model directory.

        Args:
            model_dir: Path to the directory containing saved_model/ folder.
                        e.g., 'd:/capstone dbs/drive_export'
        """
        saved_model_path = os.path.join(model_dir, "saved_model")

        # Load config
        config_path = os.path.join(saved_model_path, "config.json")
        with open(config_path, "r") as f:
            self.config = json.load(f)

        # Load tokenizer (pickled Keras 2 Tokenizer object)
        tokenizer_path = os.path.join(saved_model_path, "tokenizer.pkl")
        with open(tokenizer_path, "rb") as f:
            self.tokenizer = pickle.load(f)

        # Build and load model weights
        self.model = build_model(self.config)
        weights_file = self.config.get("weights_file", "career_path_model.weights.h5")
        weights_path = os.path.join(saved_model_path, weights_file)
        if not os.path.exists(weights_path):
            weights_path = os.path.join(saved_model_path, "career_path_model.keras")
        self.model.load_weights(weights_path)

        # Extract config values
        self.max_len = self.config["max_len"]
        self.feat_min = np.array(self.config["feat_min"])
        self.feat_max = np.array(self.config["feat_max"])
        self.label_map = {
            int(k): v for k, v in self.config["label_mapping"].items()
        }
        self.domain_stops = set(self.config.get("domain_stopwords", []))

        # Try loading translator
        try:
            from deep_translator import GoogleTranslator
            self.has_translator = True
        except ImportError:
            self.has_translator = False

        self._loaded = True
        print(f"[OK] Model loaded successfully from {saved_model_path}")
        print(f"     Classes: {self.config['num_classes']}, "
              f"Vocab: {self.config['vocab_size']}, "
              f"MaxLen: {self.max_len}")

    @property
    def is_loaded(self) -> bool:
        return self._loaded

    def _clean_text(self, text: str) -> str:
        """Clean and preprocess input text (same as training pipeline)."""
        t = re.sub(r"http\S+", "", str(text).lower())
        t = re.sub(r"[^a-z\s]", " ", t)
        t = re.sub(r"\s+", " ", t).strip()
        if self.domain_stops:
            t = " ".join(
                w for w in t.split() if w not in self.domain_stops and len(w) > 2
            )
        return t

    def _translate_text(self, text: str, source_locale: str = "auto") -> str:
        """Translate text to English if translator is available."""
        if not self.has_translator:
            return text
        if source_locale == "en":
            return text
        try:
            from deep_translator import GoogleTranslator
            translated = GoogleTranslator(source="auto", target="en").translate(text)
            return translated if translated else text
        except Exception:
            return text

    def predict(
        self,
        text: str,
        top_k: int = 5,
        locale: str = "en",
    ) -> dict:
        """
        Run full prediction pipeline.

        Returns dict with:
            - predictions: list of (career_name, confidence_float) tuples
            - breakdown: list of (career_name, confidence_float) for chart
            - translated_text: the text after translation (if applicable)
            - latency_ms: inference time in milliseconds
        """
        if not self._loaded:
            raise RuntimeError("Model not loaded. Call load() first.")

        start_time = time.time()

        # Step 1: Translate if needed
        translated = text
        if locale != "en":
            translated = self._translate_text(text)

        # Step 2: Clean text
        cleaned = self._clean_text(translated)
        words = cleaned.split()
        num_words = max(len(words), 1)
        unique_words = len(set(words))

        # Step 3: Tokenize & pad (using compat helpers)
        seq = texts_to_sequences_compat(self.tokenizer, [cleaned])
        padded = pad_sequences_compat(seq, maxlen=self.max_len)

        # Step 4: Extract features
        avg_word_len = sum(len(w) for w in words) / num_words if num_words > 0 else 0
        ft_raw = np.array(
            [[num_words, unique_words, unique_words / num_words, avg_word_len]],
            dtype="float32",
        )
        ft = np.clip(ft_raw, self.feat_min, self.feat_max)
        ft = (ft - self.feat_min) / (self.feat_max - self.feat_min + 1e-8)

        # Step 5: Model inference
        probs = self.model.predict(
            {"text_input": padded, "feat_input": ft}, verbose=0
        )
        # Keras 3 may return different shapes, ensure we get 1D probabilities
        if len(probs.shape) > 1:
            probs = probs[0]

        # Step 6: Sort and get top-K
        top_indices = sorted(range(len(probs)), key=lambda i: -probs[i])[:top_k]

        latency_ms = int((time.time() - start_time) * 1000)

        predictions = [
            (self.label_map[idx], float(probs[idx])) for idx in top_indices
        ]

        # Also get top-6+ for classification breakdown (slightly more for charts)
        breakdown_k = min(max(top_k + 2, 6), len(probs))
        breakdown_indices = sorted(range(len(probs)), key=lambda i: -probs[i])[
            :breakdown_k
        ]
        breakdown = [
            (self.label_map[idx], float(probs[idx])) for idx in breakdown_indices
        ]

        return {
            "predictions": predictions,
            "breakdown": breakdown,
            "translated_text": translated if translated != text else None,
            "latency_ms": latency_ms,
        }


# Global singleton instance
model_service = ModelService()
