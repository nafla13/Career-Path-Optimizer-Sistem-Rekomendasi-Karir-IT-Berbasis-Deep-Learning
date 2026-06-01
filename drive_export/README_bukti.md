# 📁 Bukti Kemajuan Proyek Capstone — Career Path Predictor
**Kelompok:** CC26-PRU430  
**Program:** Bangkit 2025  
**Periode Capstone:** 24 April — 28 Mei 2026

---

## 🏗️ Ringkasan Proyek

**Career Path Predictor** adalah sistem berbasis Kecerdasan Buatan (AI) yang mampu menganalisis resume/deskripsi keahlian seseorang dan memprediksi jalur karir IT yang paling sesuai dari **36 kategori karir** yang tersedia.

---

## 🗂️ Isi Folder Ini

| File | Deskripsi |
|------|-----------|
| `viz_class_dist.png` | Visualisasi distribusi 36 kelas karir dalam dataset training |
| `viz_confusion_matrix.png` | Confusion matrix hasil evaluasi model pada test set |
| `viz_training_curves.png` | Grafik akurasi dan loss selama proses training |
| `viz_text_length.png` | Distribusi panjang teks resume per kelas |
| `viz_top_words_dev.png` | Kata kunci teratas untuk profesi developer |
| `viz_wordcloud.png` | Word cloud visualisasi kata kunci per profesi |
| `requirements.txt` | Seluruh library Python yang digunakan |
| `label_mapping.json` | Pemetaan 36 label kelas karir |
| `README_bukti.md` | File ini |

---

## 🚀 Pencapaian Teknis

### ✅ Machine Learning / AI Engineer
- **Dataset:** 7,945 sampel resume unik dari 36 kelas karir (gabungan dataset awal 5,760 dan data_tambahan dari DS, disaring dan didekluter dari total 23,760 baris)
- **Model Arsitektur:** `Embedding → SpatialDropout → BiLSTM → Custom Attention Layer → Dense`
- **Framework:** TensorFlow / Keras (Functional API)
- **Hyperparameters:** VOCAB_SIZE=30,000 | MAX_LEN=300 | EMBED_DIM=128
- **Teknik:** Class weighting, EarlyStopping, ReduceLROnPlateau
- **Custom Layer:** `AttentionLayer` (Bahdanau-style attention) diimplementasi dari scratch

### ✅ Cloud Computing / Backend
- **API Framework:** FastAPI (Python)
- **Fitur:** Auto-translation Bahasa Indonesia → Bahasa Inggris (deep_translator)
- **Endpoint:** `POST /predict` — mengembalikan Top-N prediksi + confidence score
- **Format response:** JSON standar REST API

### ✅ Frontend / Deployment
- **Dashboard:** Streamlit Web Application dengan 3 halaman (Prediksi, EDA, Tentang)
- **Fitur UI:** Progress bar confidence, Word Cloud interaktif, Tab EDA
- **Deployed:** Streamlit Cloud (akses publik)
- **Version Control:** GitHub

---

## 📊 36 Kelas Karir yang Diprediksi

| # | Karir | # | Karir |
|---|-------|---|-------|
| 0 | AI Engineer | 18 | Machine Learning Engineer |
| 1 | Backend Developer | 19 | Mobile Developer |
| 2 | Blockchain | 20 | Network Security Engineer |
| 3 | Blockchain Developer | 21 | Principal Engineer |
| 4 | Business Analyst | 22 | Product Manager |
| 5 | Cloud Engineer | 23 | Python Developer |
| 6 | Cybersecurity Analyst | 24 | QA Engineer |
| 7 | Data Science | 25 | React Developer |
| 8 | Database | 26 | SAP Developer |
| 9 | Database Administrator | 27 | Site Reliability Engineer |
| 10 | DevOps | 28 | Software Developer |
| 11 | Digital Media | 29 | SQL Developer |
| 12 | Dotnet Developer | 30 | System Administrator |
| 13 | Engineering Manager | 31 | Technical Lead |
| 14 | ETL Developer | 32 | Technical Writer |
| 15 | Frontend Developer | 33 | Testing |
| 16 | Full Stack Developer | 34 | UI/UX Designer |
| 17 | Java Developer | 35 | Web Designing |

---

## 🔗 Link Penting

- **GitHub Repository:** https://github.com/mhdyusufmaulana01-wq/career-path-predictor
- **Streamlit App (Live Demo):** *(URL Streamlit Cloud Anda)*

---

*Dokumen ini dibuat sebagai bukti kemajuan proyek Capstone untuk evaluasi Mandatory Achievement.*
