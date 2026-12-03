# Nur Al-Bayan (نور البيان) — Culturally Adaptive AI Quran Tutor

> **Homingo Hack Days — LLM Apps Track (`C3: A Tutor for Every Learner`)**  
> An interactive, Tazhib-inspired Quran learning companion that adapts to South Asian (*Indian Ustadh*) and Classical (*Arab Qari*) teaching pedagogies, combining verified human scholar recitations, interactive diacritic/Tajweed word anatomy, active Hifz recall, contextual AI tutoring, and measurable learning telemetry.

---

## 1. Problem Framing

### What Has Changed
Advances in multimodal LLMs, browser speech recognition, and open Quranic APIs make it possible to deliver responsive, interactive tutoring that adapts to how a student actually thinks, speaks, and pronounces words—rather than static text readers or rigid flashcard apps.

### What Is Broken Today
* **One-size-fits-all pedagogy:** Most digital Quran apps ignore regional teaching traditions. Hundreds of millions of learners across India and South Asia learn through Noorani Qaida terminology (**Zabar, Zer, Pesh, Jazm, Tashdeed**) and need Urdu/Hindi-aware phonetic guidance for throat letters (*Huroof Halqiyyah*), whereas classical curricula use Arabic Tajweed terms (**Fathah, Kasrah, Dammah, Sukoon, Shaddah, Makharij**).
* **Robotic or passive experiences:** Generic text-to-speech mangles Quranic pronunciation, and passive reading tools keep learners busy without proving they actually retained vowel rules, word meanings, or verses.

### What We Built
**Nur Al-Bayan** bridges this gap with a zero-friction personal tutor where learners switch seamlessly between **Indian Ustadh** and **Arab Qari** modes, listen to verified human scholars at adjustable speeds, inspect every letter's diacritics and Tajweed rules, practice active Hifz recall, reflect in a verse-linked Tadabbur journal, and measure before-and-after mastery gains.

---

## 2. Key Features

* **Dual Cultural Pedagogy Switcher (`Indian Ustadh` vs. `Arab Qari`):** Dynamically transforms vowel labels (*Zabar/Zer/Pesh* vs. *Fathah/Kasrah/Dammah*), pronunciation tips, transliteration/translation layers, and AI tutor explanations across the entire app.
* **Interactive Word-by-Word Anatomy & Tajweed Explorer:** Click any Arabic word across all 114 Surahs to decompose its letters, harakat, and Tajweed rules (*Qalqalah, Ghunnah, Madd, Tafkheem*), complete with an Arabic root explorer.
* **Human Scholar Audio Studio & Speech Practice:** Streams authentic recitations from **Shaykh Mahmoud Khalil Al-Husary (Muallim teaching style)**, **Shaykh Mishary Rashid Alafasy**, and **Qari Abdul Basit Abdul Samad** with loop controls (`1x, 3x, 5x, ∞`), speed toggles (`0.75x, 1.0x, 1.25x`), and browser `ar-SA` speech recognition comparison. *(Zero robotic TTS is used for Quranic verses.)*
* **Hifz Studio & Measurable Learning Evidence:** Progressive word-masking (`0%–100%`), Surah mastery mini-quizzes, and a `localStorage`-persisted **Pre-Session Baseline vs. Post-Session Mastery** tracker to verify real learning outcomes.
* **Contextual AI Tutor (`gemini-2.5-flash` + Offline Fallback):** Grounded in the active Surah, Ayah, and selected pedagogy mode, with a built-in deterministic fallback engine so the tutor works seamlessly even without an API key.
* **Tadabbur Reflection Journal:** Verse-linked reflection notes with mood/theme tags, search
