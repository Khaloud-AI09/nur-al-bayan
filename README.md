# Nur Al-Bayan (نور البيان) — Personal AI Quran Tutor

> **Built for the "A Tutor for Every Learner" Hackathon Track**  
> An AI-powered, culturally adaptive Quran learning studio combining an illuminated Tazhib manuscript aesthetic, real human Qari recitations, live word-by-word harakah anatomy, and dual-pedagogy AI tutoring.

---

## Why Nur Al-Bayan?

Beginners learn Qur'an differently across traditions. A learner raised in South Asia learns through **Noorani Qaida** (*Zabar, Zer, Pesh, Jazm, Tashdeed*) and Urdu/Hindi sound contrasts, while a learner in Arab or classical settings learns **Fathah, Kasrah, Dammah, Sukoon, Shaddah** and anatomical *Makharij al-Huruf*.

**Nur Al-Bayan** bridges both worlds with a **real-time Cultural Pedagogy Switcher** that transforms vowel labels, pronunciation alerts, translations, and AI Tutor explanations across the entire app—while streaming **verified human Qari audio** (never robotic browser TTS for Qur'an recitation).

---

## Core Features

### 1. Dual Cultural Pedagogy Switcher
- **Indian / South Asian Ustadh Mode (`Noorani Qaida & Urdu-Hindi`)**
  - Maps Arabic diacritics to **Zabar** (ـَ), **Zer** (ـِ), **Pesh** (ـُ), **Do Zabar / Do Zer / Do Pesh**, **Jazm / Sukoon** (ـْ), **Tashdeed** (ـّ), **Khada Zabar** (ـٰ), **Madd**, **Ghunnah**, and **Qalqalah**.
  - Highlights common South Asian phonetic traps (e.g., throat-deep **ق** vs. **ك**, heavy **ص** vs. **س**, soft interdental **ث/ذ**, and throat letters **ع، ح، غ، خ**).
  - Displays Uthmani Arabic alongside **Roman Urdu/Hindi**, **Urdu script** (Jalandhry), and **Sahih International English**.
- **Classical Arab Qari Mode (`Classical Tajweed & Makharij`)**
  - Uses **Fathah**, **Kasrah**, **Dammah**, **Tanween**, **Sukoon**, **Shaddah**, **Alif Khanjariyyah**, **Tafkheem/Tarqeeq**, **Idgham**, and **Ikhfa**.
  - Guides anatomical articulation (*Aqsa/Wasat/Adna al-Halq*, *Al-Lisan*, *Ash-Shafatan*) and exact harakat elongation counts (`2`, `4`, or `6`).

### 2. Interactive Ayah & Diacritic Study Canvas
- Browse all **114 Surahs** live from the CORS-enabled **AlQuran.cloud API** (`quran-uthmani,en.sahih,ur.jalandhry`), plus quick-jump pills (*Al-Fatihah, Ayat al-Kursi 2:255, Al-Mulk, Ar-Rahman, Al-Kawthar, Al-Ikhlas, Al-Falaq, An-Nas*).
- Complete **offline curated fallback dataset** for demo reliability even without internet.
- **Word Anatomy Drawer:** Click any Arabic word to inspect letter-by-letter diacritic breakdowns, toggleable Tajweed color highlights, and pedagogy-specific *Common Mistake Alerts*.

### 3. Human Qari Audio Studio & Pronunciation Practice
- Streams verified human recitations from EveryAyah / Quran.com CDNs:
  - **Shaykh Mahmoud Khalil Al-Husary (Muallim / Slow Teaching)**
  - **Shaykh Mishary Rashid Alafasy**
  - **Qari Abdul Basit Abdul Samad (Murattal)**
- Includes **1x / 3x / 5x / ∞ Ayah Loop**, **0.75x / 1.0x / 1.25x Speed**, **Auto-Advance**, and an animated playback visualizer.
- **Arabic Speech Recognition (`ar-SA`)** compares live spoken recitation against normalized Uthmani words and highlights missed words in amber.

### 4. Hifz Active Recall Studio & Learning Evidence Dashboard
- Progressive masking (**0%, 25%, 50%, 75%, 100%**) turns hidden words into interactive gold reveal capsules.
- 3-question Surah mastery quizzes adapted to the active pedagogy mode.
- Persistent **Pre-Session Baseline vs. Post-Session Mastery Score** dashboard in `localStorage`.

### 5. Contextual AI Ustadh / Qari (`@google/genai` + Smart Fallback)
- Powered by `gemini-2.5-flash` via `VITE_GEMINI_API_KEY` or the in-app **API Key Modal**, aware of the active Surah, Ayah, and pedagogy mode.
- Works immediately without an API key via a built-in deterministic pedagogy analysis engine.

### 6. Tadabbur Journal & Arabic Root Explorer
- Verse-linked reflection & gratitude journal with guided prompts, tags (*Gratitude, Patience, Tawakkul, Guidance*), search/filtering, **Markdown export**, and **Printable Reflection Cards**.
- Slide-over **3-Letter Arabic Root Explorer** showing core meanings, Urdu glosses, occurrences, and derivatives.

---

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS
- **Animations & Icons:** Framer Motion, Lucide React
- **AI Integration:** `@google/genai` (`gemini-2.5-flash`)
- **Quran Data & Audio:** AlQuran.cloud REST API + EveryAyah / Quran.com MP3 CDNs
- **Deployment:** Ready for Vercel (`vercel.json` included) or Netlify

---

## Setup & Installation Steps

### Prerequisites
- **Node.js** `v18+` (tested on `v24.19.0`) and **npm** `v9+`
- Optional: A Google Gemini API key from [Google AI Studio](https://aistudio.google.com/)

### 1. Clone the Repository
```bash
git clone https://github.com/Khaloud-AI09/nur-al-bayan.git
cd nur-al-bayan
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables (Optional)
You can either add a `.env` file or enter your Gemini API key directly inside the app's **API Key** modal:

**macOS / Linux:**
```bash
cp .env.example .env
```

**Windows PowerShell:**
```powershell
Copy-Item .env.example .env
```

Edit `.env` and add your key (optional — the built-in offline Ustadh engine works out of the box):
```env
VITE_GEMINI_API_KEY=your_gemini_api_key_here
```

### 4. Run the Development Server
**Windows PowerShell:**
```powershell
cd "C:\path\to\nur-al-bayan"
npm run dev
```

**macOS / Linux:**
```bash
npm run dev
```

Open the local URL printed in the terminal (default: `http://localhost:5173/`).

---

## Build, Lint & Preview

```bash
# Type-check and create production bundle in dist/
npm run build

# Run ESLint checks
npm run lint

# Preview the production bundle locally
npm run preview
```

---

## Project Structure

```text
nur-al-bayan/
├── index.html                        # Google Fonts & document metadata
├── vercel.json                       # SPA rewrite rules for Vercel
├── .env.example                      # Optional VITE_GEMINI_API_KEY template
├── src/
│   ├── App.tsx                       # Main state, tabs, drawers, progress tracking
│   ├── index.css                     # Tazhib theme, fonts, glassmorphism styles
│   ├── types/quran.ts                # TypeScript interfaces
│   ├── utils/arabicAnalysis.ts       # Unicode harakah parser & Tajweed detector
│   ├── data/
│   │   ├── fallbackSurahs.ts         # Offline curated Surahs & Qari scholar config
│   │   └── rootsAndQuizzes.ts        # Surah quizzes & trilateral Arabic roots
│   ├── services/
│   │   ├── quranApi.ts               # AlQuran.cloud fetcher & Qari MP3 URL builder
│   │   └── aiTutor.ts                # Gemini 2.5 Flash + deterministic Ustadh fallback
│   └── components/
│       ├── Header.tsx                # Dual Cultural Pedagogy Switcher & navigation
│       ├── TazhibBackground.tsx      # Girih SVG pattern & corner filigree
│       ├── AyahStudyCanvas.tsx       # Interactive Uthmani canvas & parallel layers
│       ├── WordAnatomyDrawer.tsx     # Letter-by-letter harakah & Mistake Alerts
│       ├── ScholarAudioStudio.tsx    # Qari MP3 player, loops, speed & Mic ASR
│       ├── HifzStudio.tsx            # Masking studio, quizzes & mastery metrics
│       ├── AiTutorDrawer.tsx         # Contextual AI Ustadh / Qari chat drawer
│       ├── TadabburJournal.tsx       # Verse-linked journal + Markdown export
│       ├── RootExplorerDrawer.tsx    # Trilateral root browser
│       └── ApiKeyModal.tsx           # Optional runtime Gemini API key modal
└── README.md
```

---

## Deploying to Vercel or Netlify

- **Vercel:** Import the GitHub repository in Vercel; Vite framework presets + `vercel.json` SPA rewrites work automatically. Optionally set `VITE_GEMINI_API_KEY` in Environment Variables.
- **Netlify:** Build command `npm run build`, publish directory `dist`.

---

## Author

- **GitHub:** [@Khaloud-AI09](https://github.com/Khaloud-AI09)
- **Email:** khaloudaltaf@gmail.com
