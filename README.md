# Nur Al-Bayan (نور البيان) — Personal AI Quran Tutor

Built for the **"A Tutor for Every Learner"** hackathon track, **Nur Al-Bayan** pairs a Tazhib illuminated manuscript aesthetic with a **Dual Cultural Pedagogy Switcher** so learners across South Asian (*Noorani Qaida* / Urdu-Hindi) and Classical Arab (*Tajweed & Makharij*) traditions learn comfortably in their own pedagogical vocabulary.

## Key Capabilities

1. **Dual Cultural Pedagogy Switcher**
   - **Indian / South Asian Ustadh Mode:** Maps vowels to *Zabar, Zer, Pesh, Do Zabar/Zer/Pesh, Jazm, Tashdeed, Khada Zabar*, contrasts tricky Arabic letters with Urdu/Hindi phonetics (*Qaaf vs Kaaf*, *Saad vs Seen*, throat letters), and shows Roman Urdu + Urdu script.
   - **Classical Arab Qari Mode:** Uses *Fathah, Kasrah, Dammah, Tanween, Sukoon, Shaddah, Alif Khanjariyyah*, anatomical *Makharij al-Huruf*, *Tafkheem/Tarqeeq*, and 3-letter Arabic roots.
2. **Interactive Ayah & Diacritic Study Canvas**
   - Live Uthmani Arabic, Sahih International English, and Jalandhry Urdu fetched from **AlQuran.cloud** across all 114 Surahs, backed by an offline curated dataset (*Al-Fatihah, Ayat al-Kursi 2:255, Al-Kawthar, Al-Ikhlas, Al-Falaq, An-Nas*).
   - Click any word for a **Word Anatomy Drawer** with letter-by-letter harakah parsing, Tajweed badges, and pedagogy-tailored Common Mistake Alerts.
3. **Human Qari Audio Studio & Pronunciation Practice**
   - Real human Qari MP3 streams (**Shaykh Al-Husary Muallim**, **Shaykh Mishary Alafasy**, **Qari Abdul Basit Murattal**) with 1x/3x/5x/∞ memorization loops, 0.75x–1.25x speed, auto-advance, and animated visualizer.
   - Browser `SpeechRecognition` (`ar-SA`) word-by-word accuracy check highlighting missed words in amber.
4. **Hifz Active Recall Studio & Learning Evidence Dashboard**
   - Progressive masking (0%–100%) with shimmering gold reveal capsules, Surah mastery quizzes, and persistent baseline-vs-post-session mastery tracking.
5. **Contextual AI Ustadh / Qari (`@google/genai` `gemini-2.5-flash` + Offline Fallback)**
   - Aware of current Surah, Ayah, and active pedagogy mode. Works out-of-the-box with its deterministic engine or live with a Gemini API key (`VITE_GEMINI_API_KEY` or in-app modal).
6. **Tadabbur Reflection Journal & Arabic Root Explorer**
   - Verse-linked gratitude & reflection journal with tags, search, Markdown export, and printable reflection cards, plus a trilateral root explorer drawer.

## Local Development

```bash
npm install
cp .env.example .env # optional: add VITE_GEMINI_API_KEY
npm run dev
```

## Production Build & Deployment

```bash
npm run build
npm run lint
```

Ready to deploy directly to **Vercel** (`vercel.json` included) or **Netlify**.
