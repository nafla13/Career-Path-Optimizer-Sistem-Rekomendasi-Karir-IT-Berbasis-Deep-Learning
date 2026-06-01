# 🎓 Career Path AI

A powerful fullstack application designed to predict IT career paths based on a candidate's resume/skills using an AI model (BiLSTM with Attention) trained on IT career data. 

This repository contains:
1. 🖥️ **Frontend:** A React + Vite + Tailwind CSS dashboard.
2. ⚙️ **Backend:** A FastAPI server running our TensorFlow-powered machine learning model.
3. 🧠 **ML Model:** The trained model weights, tokenizer, and config files.

---

## 🛠️ Prerequisites

Make sure you have the following installed on your machine:
- **Node.js** (v18 or higher recommended) & **npm**
- **Python** (v3.10 or v3.11 recommended)
- **Git**

---

## 🚀 Setup & Installation

Follow these steps to run the application locally on your machine.

### 1. Clone the Repository
```bash
git clone <your-repository-url>
cd career-path-ai
```

---

### 2. ⚙️ Backend Setup (FastAPI)

1. Navigate to the `backend` folder:
   ```bash
   cd backend
   ```

2. Create a Python Virtual Environment:
   * **Windows:**
     ```bash
     python -m venv venv
     .\venv\Scripts\activate
     ```
   * **macOS/Linux:**
     ```bash
     python3 -m venv venv
     source venv/bin/activate
     ```

3. Install required Python packages:
   ```bash
   pip install -r requirements.txt
   ```

4. Run the FastAPI development server:
   ```bash
   python main.py
   ```
   *The backend server will run on [http://127.0.0.1:8000](http://127.0.0.1:8000).*
   *API documentation will be available at [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs).*

*(Note: The SQLite database `career_path.db` will be initialized automatically in the `backend` folder on the first launch).*

---

### 3. 🖥️ Frontend Setup (React + Vite)

1. Open a new terminal and navigate to the frontend folder:
   ```bash
   cd FE-Career-Path-V1-main/FE-Career-Path-V1-main
   ```

2. Install the frontend dependencies:
   ```bash
   npm install
   ```

3. Configure the environment variables:
   * Copy the example environment file:
     ```bash
     cp .env.example .env
     ```
   * Ensure `VITE_API_BASE_URL` in `.env` matches your backend address:
     ```env
     VITE_API_BASE_URL=http://localhost:8000
     ```

4. Start the frontend development server:
   ```bash
   npm run dev
   ```
   *The frontend dashboard will run on [http://localhost:5173](http://localhost:5173).*

---

## 📂 Project Structure

```text
├── backend/
│   ├── main.py            # Main FastAPI endpoints & application initialization
│   ├── auth.py            # User authentication logic (JWT, password hashing)
│   ├── database.py        # SQLAlchemy configurations & SQLite models
│   ├── model_service.py   # Machine learning inference logic
│   ├── requirements.txt   # Python backend dependencies
│   └── ...
├── drive_export/
│   ├── saved_model/       # TF saved model weights, tokenizer, config
│   └── ...
└── FE-Career-Path-V1-main/
    └── FE-Career-Path-V1-main/
        ├── src/           # React dashboard components, context, and pages
        ├── package.json   # Frontend Node.js dependencies
        └── ...
```

---

## 🧠 ML Model Details

The application utilizes a deep learning **BiLSTM + Bahdanau Attention** network to perform multi-class classification over IT job descriptions.
- **Model Size:** ~50.8 MB (saved weights file)
- **Input Preprocessing:** Custom text cleaning & translation to English (via Google Translator if Indonesian text is input)
- **Latency:** ~30ms - 150ms per prediction depending on hardware
