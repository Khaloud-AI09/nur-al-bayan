# Nur Al-Bayan (نور البيان) — Culturally Adaptive Personal AI Quran Tutor

> **Homingo Hack Days — LLM Apps Track (`C3: A Tutor for Every Learner`)**  
> An interactive, Tazhib-inspired AI Quran tutor that adapts to **Indian / South Asian Ustadh** and **Classical Arab Qari** teaching pedagogies—combining real human scholar recitations, interactive diacritic and Tajweed word anatomy, active Hifz recall, contextual AI tutoring, Tadabbur journaling, and measurable before-and-after learning tracking.

---

## 1. Why Nur Al-Bayan?

Generic learning apps treat every learner the same, rely on robotic speech for sacred recitation, and measure busyness rather than real mastery. Beginners across different cultural backgrounds learn Qur'an with completely different terminology and phonetic hurdles:

- **South Asian / Noorani Qaida learners** think in terms of *Zabar, Zer, Pesh, Jazm, Tashdeed, Khada Zabar*, and Urdu/Hindi letter contrasts.
- **Classical Arab / Tajweed learners** think in terms of *Fathah, Kasrah, Dammah, Sukoon, Shaddah, Alif Khanjariyyah*, anatomical *Makharij al-Huruf*, and trilateral roots.

**Nur Al-Bayan** adapts its entire interface, word breakdowns, mistake alerts, and AI tutor persona dynamically with one click—while strictly streaming **real human Qari recitations** (zero robotic TTS for Quranic verses).

---

## 2. Core Features (6 Integrated Modules)

### Dual Cultural Pedagogy Switcher (`Indian Ustadh` vs. `Arab Qari`)
- **Indian / South Asian Ustadh Mode (`Noorani Qaida & Urdu-Hindi`):** Maps vowels to **Zabar** (ـَ), **Zer** (ـِ), **Pesh** (ـُ), **Do Zabar / Do Zer / Do Pesh**, **Jazm / Sukoon** (ـْ), **Tashdeed** (ـّ), **Khada Zabar** (ـٰ), **Madd**, **Ghunnah**, and **Qalqalah**, contrasting tricky Arabic letters against Urdu/Hindi phonetics (*ق vs ك*, *ص vs س*, *ع، ح، غ، خ*).
- **Classical Arab Qari Mode (`Classical Tajweed & Makharij`):** Uses **Fathah, Kasrah, Dammah, Tanween, Sukoon, Shaddah, Alif Khanjariyyah**, anatomical articulation (*Al-Halq, Al-Lisan, Ash-Shafatan*), *Tafkheem/Tarqeeq*, *Idgham*, *Ikhfa*, and exact `2 / 4 / 6` harakat counts.

### Module A: Interactive Ayah & Diacritic Study Canvas
- Browse all **114 Surahs** live from **AlQuran.cloud**, with quick-jump pills (*Al-Fatihah, Ayat al-Kursi 2:255, Al-Mulk, Ar-Rahman, Al-Kawthar, Al-Ikhlas, Al-Falaq, An-Nas*) and a bundled offline fallback dataset.
- Click any Arabic word to open the **Word Anatomy Drawer** with letter-by-letter harakah decomposition, toggleable Tajweed color highlights, and pedagogy-tailored *Common Mistake Alerts*.

### Module B: Human Qari Audio Studio & Real-Time Recitation Practice
- Streams verified human Qari MP3 recitations:
  - **Shaykh Mahmoud Khalil Al-Husary (Muallim / Slow Teaching)**
  - **Shaykh Mishary Rashid Alafasy**
  - **Qari Abdul Basit Abdul Samad (Murattal)**
- Includes **1x / 3x / 5x / ∞** memorization loops, **0.75x / 1.0x / 1.25x** speed controls, auto-advance, and a playback visualizer.
- **Arabic Speech Recognition (`ar-SA`)** compares live spoken recitation against normalized Uthmani text and highlights missed words in amber.

### Module C: Hifz Active Recall Studio & Learning Evidence Dashboard
- Progressive word masking (**0%, 25%, 50%, 75%, 100%**) with shimmering gold reveal capsules.
- 3-question Surah mastery quizzes adapted to the active pedagogy mode.
- **Pre-Session Baseline vs. Post-Session Mastery** tracker persisted locally in `localStorage`.

### Module D: Contextual AI Ustadh / Qari (`gemini-2.5-flash` + Smart Fallback)
- Grounded in the active Surah, Ayah, and pedagogy mode via `@google/genai`, with one-click contextual prompt chips and a built-in deterministic fallback engine so it works seamlessly even without an API key.

### Module E & F: Tadabbur Reflection Journal & Arabic Root Explorer
- Verse-linked gratitude & reflection journal with guided prompts, tags (*Gratitude, Patience, Tawakkul, Guidance*), search/filtering, **Markdown export**, and **Printable Reflection Cards**.
- Slide-over **Arabic Root Explorer** with trilateral roots, Urdu glosses, occurrences, and derivatives, alongside toggleable parallel layers (Uthmani Arabic, Roman Urdu / Transliteration, Urdu Jalandhry, Sahih International English).

---

## 3. AI Tools, Models, Libraries & Data Sources

- **LLM Model & SDK:** `gemini-2.5-flash` via `@google/genai` (with offline deterministic Ustadh/Qari fallback in `src/services/aiTutor.ts`).
- **Frontend Stack:** React 18, TypeScript (`tsc -b`), Vite, Tailwind CSS, Framer Motion, Lucide React.
- **Browser Web APIs:** HTML5 `<audio>` streaming, `localStorage` persistence, and Web Speech API (`SpeechRecognition`, `ar-SA` locale).
- **Open Quranic APIs & Audio CDNs:**
  - **Text & Translations:** [AlQuran.cloud API](https://alquran.cloud/api) (`quran-uthmani`, `en.sahih`, `ur.jalandhry`) + curated offline fallback (`src/data/fallbackSurahs.ts`).
  - **Human Recitation Audio:** [EveryAyah.com](https://everyayah.com/) / Quran.com (`Husary_Muallim_128kbps` with `Husary_128kbps` fallback, `Alafasy_128kbps`, `Abdul_Basit_Murattal_192kbps`). Zero `window.speechSynthesis` is used for Quranic verses.

---

## 4. Setup & Installation Steps

### Prerequisites
- **Node.js** `v18+` (tested on `v24.19.0`) and **npm**
- **Google Chrome** or **Microsoft Edge** recommended (for `ar-SA` Web Speech API microphone comparison)
- *(Optional)* A Google Gemini API key from [Google AI Studio](https://aistudio.google.com/)

### 1. Clone the Repository
```bash
git clone https://github.com/Khaloud-AI09/nur-al-bayan.git
cd nur-al-bayan
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables *(Optional)*
You can either configure `.env` locally or paste a key inside the app's **API Key** modal (without a key, the built-in offline pedagogy engine handles tutoring automatically):

**Windows PowerShell:**
```powershell
Copy-Item .env.example .env
```

**macOS / Linux:**
```bash
cp .env.example .env
```

Set `VITE_GEMINI_API_KEY` inside `.env`:
```env
VITE_GEMINI_API_KEY=your_gemini_api_key_here
```

### 4. Start the Development Server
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

## 5. Build, Lint & Preview

```bash
# Type-check and create production bundle in dist/
npm run build

# Run ESLint checks
npm run lint

# Preview the production bundle locally
npm run preview
```

---

## 6. Project Structure

```text
nur-al-bayan/
├── index.html                        # Google Fonts (Scheherazade New, Amiri, Cormorant Garamond, Plus Jakarta Sans)
├── vercel.json                       # SPA rewrite rules for Vercel
├── .env.example                      # Optional VITE_GEMINI_API_KEY template
├── src/
│   ├── App.tsx                       # Core state, tabs, drawers, and progress tracking
│   ├── index.css                     # Tazhib styling, glassmorphism, and typography
│   ├── types/quran.ts                # Shared TypeScript interfaces
│   ├── utils/arabicAnalysis.ts       # Unicode harakah parser & Tajweed detector
│   ├── data/
│   │   ├── fallbackSurahs.ts         # Offline curated Surahs & Qari scholar config
│   │   └── rootsAndQuizzes.ts        # Surah mastery quizzes & trilateral Arabic roots
│   ├── services/
│   │   ├── quranApi.ts               # AlQuran.cloud fetcher & Qari MP3 URL builder
│   │   └── aiTutor.ts                # Gemini 2.5 Flash + deterministic Ustadh fallback
│   └── components/
│       ├── Header.tsx                # Dual Cultural Pedagogy Switcher & navigation
│       ├── TazhibBackground.tsx      # Girih SVG watermark & gold corner filigree
│       ├── AyahStudyCanvas.tsx       # Interactive Uthmani canvas & parallel layers
│       ├── WordAnatomyDrawer.tsx     # Letter-by-letter harakah & Common Mistake Alerts
│       ├── ScholarAudioStudio.tsx    # Qari MP3 player, loops, speed & Mic ASR
│       ├── HifzStudio.tsx            # Masking studio, quizzes & mastery dashboard
│       ├── AiTutorDrawer.tsx         # Contextual AI Ustadh / Qari chat drawer
│       ├── TadabburJournal.tsx       # Verse-linked journal + Markdown export/print
│       ├── RootExplorerDrawer.tsx    # Trilateral root browser
│       └── ApiKeyModal.tsx           # Optional runtime Gemini API key modal
└── README.md
```

---

## 7. Deployment (Vercel / Netlify)

- **Vercel:** Import `Khaloud-AI09/nur-al-bayan` in Vercel (`vercel.json` handles SPA routing automatically). Optionally add `VITE_GEMINI_API_KEY` under Project Environment Variables.
- **Netlify:** Set build command to `npm run build` and publish directory to `dist`.

---

## Author

- **GitHub:** [@Khaloud-AI09](https://github.com/Khaloud-AI09)
- **Email:** khaloudaltaf@gmail.com
