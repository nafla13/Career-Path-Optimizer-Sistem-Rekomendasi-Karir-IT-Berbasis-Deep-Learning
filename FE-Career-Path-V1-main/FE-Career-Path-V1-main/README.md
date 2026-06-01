# Career Path AI 🚀

<div align="center">

![Career Path AI Banner](https://img.shields.io/badge/Career%20Path%20AI-v2.0.7-2563eb?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZmlsbD0id2hpdGUiIGQ9Ik0zIDNIMjFWMjFIM1YzWk01IDE5SDE5VjVINVYxOVpNNyA3SDE3VjlIN1Y3Wk03IDExSDE3VjEzSDdWMTFaTTcgMTVIMTNWMTdIN1YxNVoiLz48L3N2Zz4=)
![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![PWA](https://img.shields.io/badge/PWA-Ready-5A0FC8?style=for-the-badge&logo=pwa)

**Sistem rekomendasi karir IT berbasis AI — analisis resume dan klasifikasi ke 36 jalur karir IT nyata.**

[Demo](#) · [Dokumentasi API](#api-docs) · [Laporkan Bug](issues)

</div>

---

## 📋 Daftar Isi

- [Tentang Proyek](#tentang-proyek)
- [Tampilan](#tampilan)
- [Tech Stack](#tech-stack)
- [Menjalankan di Lokal](#menjalankan-di-lokal)
- [Struktur Folder](#struktur-folder)
- [Integrasi Backend](#integrasi-backend)
- [API Docs](#api-docs)
- [Tim](#tim)

---

## 🧠 Tentang Proyek

**Career Path AI** adalah platform rekomendasi karir cerdas yang menganalisis teks resume dan mengklasifikasikannya ke **36 jalur karir IT** menggunakan model NLP (Natural Language Processing).

Proyek ini adalah **Capstone Project** yang terdiri dari:
- **Frontend** (repo ini) — React + Vite + Tailwind + Glassmorphism UI
- **Backend** — REST API dengan model ML/NLP (Python, FastAPI/Flask)

**Fitur Utama:**
- 📄 Upload / paste resume (PDF, DOC, DOCX, TXT)
- 🤖 Klasifikasi ke 36 karir IT dari dataset ResumeAtlas
- 📊 Visualisasi skor kecocokan dengan progress bar berwarna
- 📥 Download laporan PDF bergaya glassmorphic
- 🌙 Dark mode + Light mode
- 📱 Responsif — mobile, tablet, desktop
- ⚡ PWA — bisa diinstal ke homescreen

---

## 🖼️ Tampilan

| Halaman | Deskripsi |
|---|---|
| **Home / Hero** | Landing page dengan animasi blob dan 36 career chips interaktif |
| **Scanner** | Drag & drop resume, validasi bahasa, ToS modal sebelum analisis |
| **Results** | Top 3 karir dengan medal 🥇🥈🥉, progress bar, PDF download |
| **About Us** | Profil tim dengan efek blur glow di foto |
| **Privacy & Terms** | Halaman legal bergaya glassmorphism |

---

## ⚙️ Tech Stack

| Layer | Teknologi |
|---|---|
| Framework | React 18 + Vite 5 |
| Styling | Tailwind CSS 3 + Custom Glassmorphism |
| Animasi | Framer Motion 12 |
| Routing | React Router DOM 6 |
| Icons | Lucide React |
| PDF Upload | pdfjs-dist 5 |
| PDF Export | jsPDF 4 |
| PWA | vite-plugin-pwa |

---

## 🚀 Menjalankan di Lokal

### Prerequisites

Pastikan sudah terinstal:
- **Node.js** versi **18 atau lebih baru**
  ```bash
  node --version   # harus v18+
  ```
- Download Node.js: https://nodejs.org

### Langkah 1 — Clone Repository

```bash
git clone https://github.com/username/career-path-ai.git
cd career-path-ai
```

### Langkah 2 — Install Dependencies

```bash
npm install
```

> Proses ini akan mengunduh semua package yang dibutuhkan ke folder `node_modules/`. Tunggu hingga selesai (±1–2 menit tergantung koneksi).

### Langkah 3 — Jalankan Development Server

```bash
npm run dev
```

Buka browser dan akses:
```
http://localhost:5173
```

### Langkah 4 — Tambahkan Foto Tim (Opsional)

Taruh foto profil di folder `public/images/` dengan nama persis berikut:

```
public/
└── images/
    ├── profile alfan.jpeg
    ├── profile ratu.jpg
    ├── profile syifa.png
    ├── profile alya.png
    └── profile yusuf.jpeg
```

### Perintah Lainnya

```bash
npm run build      # Build untuk production (output ke folder dist/)
npm run preview    # Preview hasil build secara lokal
```

---

## 📁 Struktur Folder

```
career-path-ai/
│
├── public/
│   ├── favicon.svg
│   └── images/              ← Letakkan foto tim di sini
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx        # Navigasi utama + hamburger mobile
│   │   ├── Footer.jsx        # Footer dengan link legal
│   │   └── ScrollToTop.jsx   # Auto scroll ke atas saat ganti halaman
│   │
│   ├── pages/
│   │   ├── Home.jsx          # Landing page + Scanner + Results
│   │   ├── AboutUs.jsx       # Halaman tim
│   │   ├── PrivacyPolicy.jsx
│   │   ├── TermsOfService.jsx
│   │   └── ApiDocumentation.jsx
│   │
│   ├── utils/
│   │   ├── mockData.js       # ⭐ Data mock — diganti API call saat BE siap
│   │   ├── api.js            # ⭐ Fungsi fetch ke Backend API
│   │   ├── exportResults.js  # Generator laporan PDF
│   │   └── pdfParser.js      # Parser file PDF yang diupload user
│   │
│   ├── App.jsx               # Setup Router + Dark Mode
│   ├── main.jsx
│   └── index.css             # Tailwind + utility glassmorphism
│
├── .env.example              # Template environment variable
├── index.html
├── vite.config.js            # Konfigurasi Vite + PWA
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

## 🔌 Integrasi Backend

Frontend sudah **siap dihubungkan** ke backend. Ikuti langkah berikut ketika backend sudah siap.

### Langkah 1 — Buat file `.env`

Salin file `.env.example` menjadi `.env`:

```bash
cp .env.example .env
```

Isi dengan URL backend kamu:

```env
# Development
VITE_API_BASE_URL=http://localhost:8000

# Production
# VITE_API_BASE_URL=https://api.careerpath.ai
```

### Langkah 2 — Hubungkan Scanner ke API

Buka `src/pages/Home.jsx`, cari fungsi `runAnalysis` di dalam `ScannerSection`, lalu ganti:

```jsx
// ❌ SEBELUM — menggunakan mock data (delay buatan)
const runAnalysis = () => {
  setShowTos(false)
  setIsAnalyzing(true)
  setTimeout(() => {
    setIsAnalyzing(false)
    onAnalyzeComplete()
    setTimeout(() => document.querySelector('#results')?.scrollIntoView({ behavior: 'smooth' }), 100)
  }, 2200)
}
```

```jsx
// ✅ SESUDAH — memanggil backend API nyata
import { analyzeResume } from '../utils/api'   // tambahkan di baris import atas

const runAnalysis = async () => {
  setShowTos(false)
  setIsAnalyzing(true)
  try {
    const data = await analyzeResume(resumeText)
    onAnalyzeComplete(data)
    setTimeout(() => document.querySelector('#results')?.scrollIntoView({ behavior: 'smooth' }), 100)
  } catch (err) {
    setValidationError('Analisis gagal: ' + err.message)
  } finally {
    setIsAnalyzing(false)
  }
}
```

### Langkah 3 — Alirkan Data Nyata ke ResultsSection

Buka `src/pages/Home.jsx`, cari komponen `Home()` di bagian paling bawah, lalu update:

```jsx
// ❌ SEBELUM
const [hasAnalyzed, setHasAnalyzed] = useState(false)

<ScannerSection
  onAnalyzeComplete={() => setHasAnalyzed(true)}
  onReset={() => setHasAnalyzed(false)}
/>
```

```jsx
// ✅ SESUDAH
const [hasAnalyzed, setHasAnalyzed] = useState(false)
const [analysisData, setAnalysisData] = useState(null)   // tambahkan ini

<ScannerSection
  onAnalyzeComplete={(data) => {       // terima data dari API
    setAnalysisData(data)
    setHasAnalyzed(true)
  }}
  onReset={() => {
    setHasAnalyzed(false)
    setAnalysisData(null)
  }}
/>

// Teruskan data ke ResultsSection:
<ResultsSection data={analysisData} onReset={...} />
```

### Langkah 4 — Gunakan Data API di ResultsSection

Di `ResultsSection`, ganti import mockData dengan props:

```jsx
// ❌ SEBELUM — pakai data statis
import { careerMatchScores, classificationBreakdown } from '../utils/mockData'

// Gunakan langsung:
const careers = careerMatchScores
```

```jsx
// ✅ SESUDAH — pakai data dari API, fallback ke mock jika null
import { careerMatchScores, classificationBreakdown } from '../utils/mockData'

function ResultsSection({ data, onReset }) {
  // Gunakan data API jika ada, fallback ke mock untuk development
  const careers   = data?.careers               || careerMatchScores
  const breakdown = data?.classificationBreakdown || classificationBreakdown

  // ...lanjutkan render seperti biasa
}
```

---

## 📡 API Docs

Backend perlu mengekspos endpoint berikut:

### `POST /api/v1/analyze`

Menganalisis teks resume dan mengembalikan rekomendasi karir.

**Request:**
```json
{
  "resume_text": "John Doe\nSoftware Engineer with 3 years experience in React...",
  "top_k": 5,
  "locale": "en"
}
```

**Response yang diharapkan:**
```json
{
  "careers": [
    {
      "title": "Full Stack Developer",
      "match_score": 0.94,
      "skills_matched": ["React", "Node.js", "PostgreSQL"],
      "skills_gap": ["Kubernetes", "Terraform"]
    },
    {
      "title": "Frontend Developer",
      "match_score": 0.82,
      "skills_matched": ["React", "TypeScript", "CSS"]
    }
  ],
  "confidence_score": 0.92,
  "metadata": {
    "model_version": "v2.0.7",
    "latency_ms": 24
  }
}
```

> File `src/utils/api.js` sudah menangani normalisasi response ini ke format yang dipakai komponen React secara otomatis.

### `GET /api/v1/health`

Mengecek status backend.

**Response:**
```json
{
  "status": "ok",
  "model_version": "v2.0.7",
  "latency_ms": 12
}
```

---

## 👥 Tim

| Nama | Role | GitHub | LinkedIn |
|---|---|---|---|
| Alfanshuri | Full-Stack Web Developer | [@nafla13](https://github.com/nafla13) | [LinkedIn](https://www.linkedin.com/in/alfan-shuri-54ab752b8/) |
| Ratu Qurratul Aini | Frontend Developer & UX | [@ratuqurratul33](https://github.com/ratuqurratul33) | [LinkedIn](https://www.linkedin.com/in/ratu-qurratul-aini-885b7a2a6/) |
| Syifa Akmaliyah | Data Processing | [@syifajourney](https://github.com/syifajourney) | [LinkedIn](https://www.linkedin.com/in/syifaakmaliyah01) |
| Alya Aulia Rahma | Data Scientist | [@mangiferadica](https://github.com/mangiferadica) | [LinkedIn](https://www.linkedin.com/in/alya-aulia-rahma/) |
| M. Yusuf Maulana | AI Engineer | [@mhdyusufmaulana01-wq](https://github.com/mhdyusufmaulana01-wq) | [LinkedIn](https://www.linkedin.com/in/m-yusuf-maulana-879977245/) |

---

## 📄 Lisensi

Proyek ini dibuat untuk keperluan Capstone Project. Seluruh hak cipta milik tim Career Path AI — 2026.

---

<div align="center">
  <sub>Built with ❤️ by Career Path AI Team · Bandung, 2026</sub>
</div>
