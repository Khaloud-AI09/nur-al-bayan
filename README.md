# Nur Al-Bayan (نور البيان) — Culturally Adaptive AI Quran Tutor

> **Homingo Hack Days — LLM Apps Track (`C3: A Tutor for Every Learner`)**  
> An interactive, Tazhib-inspired Quran tutor that adapts to **Indian / South Asian Ustadh** and **Classical Arab Qari** teaching pedagogies—combining real human scholar recitations, interactive diacritic and Tajweed word anatomy, active Hifz recall, contextual AI tutoring, Tadabbur journaling, and measurable before-and-after learning tracking.

---

## 1. What the Project Does

**Nur Al-Bayan** is built around a simple problem: generic learning apps treat every learner the same, rely on robotic speech for sacred recitation, and measure busyness rather than actual learning.

* **Dual Cultural Pedagogy Switcher (`Indian Ustadh` vs. `Arab Qari`):** Toggle dynamically across the entire app between South Asian Qaida terminology (**Zabar, Zer, Pesh, Do Zabar/Zer/Pesh, Jazm, Tashdeed, Khada Zabar, Mota Harf**) with Urdu/Hindi-aware phonetic guidance and Classical Tajweed terminology (**Fathah, Kasrah, Dammah, Tanween, Sukoon, Shaddah, Alif Khanjariyyah, Tafkheem, Makharij**).
* **Interactive Ayah & Word Anatomy Explorer:** Browse all 114 Surahs (with curated offline Surahs bundled for reliability), inspect word-by-word harakat and Tajweed rules (*Qalqalah, Ghunnah, Madd, Tafkheem*), toggle parallel translation layers and Tajweed color highlights, and explore Arabic roots.
* **Human Scholar Audio Studio & Speech Practice:** Plays real human scholar recitations (*Shaykh Mahmoud Khalil Al-Husary Muallim* with fallback to *Husary*, *Mishary Rashid Alafasy*, and *Qari Abdul Basit Abdul Samad*) with `1x/3x/5x/∞` repeat loops, `0.75x/1.0x/1.25x` playback speeds, auto-advance, and `ar-SA` browser speech recognition word comparison—with **zero robotic text-to-speech (`window.speechSynthesis`)** used for Quranic verses.
* **Hifz Studio & Learning Evidence Tracker:** Practice active recall with progressive word masking (`0%–100%`), take 3-question Surah quizzes, and track **Pre-Session Baseline vs. Post-Session Mastery** scores persisted locally in `localStorage` (no login required, no personal data collected).
* **Contextual AI Ustadh / Qari Tutor:** Answers questions grounded in the active Surah, Ayah, and selected pedagogy mode using `gemini-2.5-flash` via `@google/genai`, with a built-in deterministic local fallback so the tutor works even without an API key.
* **Tadabbur Reflection Journal:** Save verse-linked reflections with tags, search entries, and export or print reflections.

---

## 2. AI Tools, Models, Libraries & Data Sources Used

### AI Models & SDKs
* **LLM Model:** `gemini-2.5-flash` (used for contextual AI Ustadh / Qari explanations, with a deterministic offline fallback engine in `src/services/aiTutor.ts`).
* **AI SDK:** `@google/genai` (Google Gen AI TypeScript/JavaScript SDK).
* **Development & Coding Tools:** Built with AI coding assistance (including Google Antigravity and Claude during ideation/refinement; AI tools are permitted under Homingo Hack Days rules).

### Frontend Libraries & Frameworks
* **React 18** & **TypeScript** (`tsc -b`)
* **Vite** (dev server, preview server, and production bundler)
* **Tailwind CSS** & custom Tazhib CSS styling (`src/index.css`, `src/components/TazhibBackground.tsx`)
* **Lucide React** (UI icons)
* **Browser Web APIs:** HTML5 `<audio>` streaming, `localStorage` persistence, and Web Speech API (`SpeechRecognition` with `ar-SA` locale where supported by the browser)

### Open Quranic APIs & Audio Sources
* **Text & Translations:** [AlQuran.cloud API](https://alquran.cloud/api) (`quran-uthmani`, `en.sahih`, `ur.jalandhry`), backed by a local fallback dataset (`src/data/fallbackSurahs.ts`) for *Al-Fatihah (1)*, *Ayat al-Kursi (2:255)*, *Al-Kawthar (108)*, *Al-Ikhlas (112)*, *Al-Falaq (113)*, and *An-Nas (114)*.
* **Human Recitation Audio:** Public educational Quran recitation streams via [EveryAyah.com](https://everyayah.com/) / Quran.com (`Husary_Muallim_128kbps` with `Husary_128kbps` fallback, `Alafasy_128kbps`, and `Abdul_Basit_Murattal_192kbps`).

---

## 3. How to Install and Run Locally

### Prerequisites
* **Node.js** `v18+` and **npm**
* **Google Chrome** or **Microsoft Edge** recommended (for `ar-SA` Web Speech API microphone comparison)

### Step-by-Step Setup
1. **Clone the repository:**
   ```bash
   git clone [https://github.com/Khaloud-AI09/nur-al-bayan.git](https://github.com/Khaloud-AI09/nur-al-bayan.git)
   cd nur-al-bayan
