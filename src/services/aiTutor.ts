import { GoogleGenAI } from '@google/genai';
import { AyahData, PedagogyMode, SurahSummary } from '../types/quran';
import { analyzeArabicWord, detectWordTajweed, TAJWEED_META, tokenizeArabicWords } from '../utils/arabicAnalysis';

interface AskTutorParams {
  question: string;
  mode: PedagogyMode;
  surah: SurahSummary;
  ayah: AyahData;
  apiKey?: string;
}

function buildSystemPrompt(mode: PedagogyMode, surah: SurahSummary, ayah: AyahData): string {
  const persona =
    mode === 'indian'
      ? `You are an encouraging, deeply knowledgeable South Asian / Indian Quran Ustadh teaching through Noorani Qaida & Urdu-Hindi pedagogy.
Use Indian/South Asian terminology consistently: Zabar (ـَ), Zer (ـِ), Pesh (ـُ), Do Zabar/Zer/Pesh, Jazm/Sukoon (ـْ), Tashdeed (ـّ), Khada Zabar (ـٰ), Madd, Ghunnah, Qalqalah, Mota Harf (Pur/heavy).
Compare tricky Arabic letters with Urdu/Hindi sounds (e.g., Qaaf ق vs Kaaf ك, Saad ص vs Seen س, Dhaal ذ vs Zaa ز, throat letters ع ح غ خ). Include gentle Roman Urdu / Hindi pronunciation cues where helpful.`
      : `You are a classical Arab Qari and certified Tajweed scholar (Ijazah pedagogy).
Use classical Arabic Tajweed terminology consistently: Fathah (ـَ), Kasrah (ـِ), Dammah (ـُ), Tanween, Sukoon (ـْ), Shaddah (ـّ), Alif Khanjariyyah (ـٰ), Makharij al-Huruf (Aqsa/Wasat/Adna al-Halq, Al-Lisan, Ash-Shafatan), Tafkheem vs Tarqeeq, Idgham, Ikhfa, Izhar, and exact elongation counts (2, 4, or 6 harakat). Include 3-letter Arabic root insights when explaining meaning.`;

  return `${persona}

Current Lesson Context:
- Surah: ${surah.englishName} (${surah.name}, Surah #${surah.number}, ${surah.revelationType})
- Ayah #${ayah.numberInSurah}
- Uthmani Arabic: ${ayah.arabic}
- Sahih International English: ${ayah.english}
- Urdu Translation: ${ayah.urdu}

Keep answers structured, warm, concise (2-4 short sections or bullet points), practical for recitation mastery, and never fabricate Hadith or verses.`;
}

function buildSmartOfflineResponse({ question, mode, surah, ayah }: AskTutorParams): string {
  const q = question.toLowerCase();
  const words = tokenizeArabicWords(ayah.arabic);

  // 1. Diacritic / Zabar-Zer-Pesh / Fathah-Kasrah-Dammah breakdown
  if (
    q.includes('zabar') ||
    q.includes('zer') ||
    q.includes('pesh') ||
    q.includes('fathah') ||
    q.includes('kasrah') ||
    q.includes('dammah') ||
    q.includes('harak') ||
    q.includes('vowel') ||
    q.includes('break down')
  ) {
    const sampleWords = words.slice(0, 4);
    const lines = sampleWords.map((w) => {
      const letters = analyzeArabicWord(w);
      const summary = letters
        .map((l) => `${l.letter} (${mode === 'indian' ? l.indianLabels.join(' + ') : l.arabLabels.join(' + ')})`)
        .join(' → ');
      return `• **${w}**: ${summary}`;
    });

    const heading =
      mode === 'indian'
        ? `**Noorani Qaida Harakat Breakdown — ${surah.englishName} (${surah.number}:${ayah.numberInSurah})**`
        : `**Classical Harakat & Gemination Analysis — ${surah.englishName} (${surah.number}:${ayah.numberInSurah})**`;

    const tip =
      mode === 'indian'
        ? `**Ustadh Tip:** Watch every **Jazm (ـْ)** so you don't accidentally add a short Zabar after consonants, and stretch **Khada Zabar (ـٰ)** for 2 steady counts.`
        : `**Qari Tip:** Keep short Harakat (Fathah/Kasrah/Dammah) crisp at 1 harakah each so they never bleed into a 2-harakat Madd Tabee‘ee.`;

    return `${heading}\n\n${lines.join('\n')}${words.length > 4 ? `\n• *(Tap any remaining word on the Ayah Canvas to inspect all ${words.length} words letter-by-letter.)*` : ''}\n\n${tip}`;
  }

  // 2. Throat / Makhraj / Tajweed rules
  if (q.includes('throat') || q.includes('makhraj') || q.includes('makharij') || q.includes('tajweed') || q.includes('rule')) {
    const ruleMap = new Map<string, string[]>();
    words.forEach((w) => {
      const detected = detectWordTajweed(w);
      detected.forEach((rule) => {
        const list = ruleMap.get(rule) || [];
        if (!list.includes(w)) list.push(w);
        ruleMap.set(rule, list);
      });
    });

    const bullets: string[] = [];
    ruleMap.forEach((matchedWords, ruleKey) => {
      const meta = TAJWEED_META[ruleKey as keyof typeof TAJWEED_META];
      if (meta) {
        const label = mode === 'indian' ? meta.indianLabel : meta.arabLabel;
        const tip = mode === 'indian' ? meta.indianTip : meta.arabTip;
        bullets.push(`• **${label}** in \`${matchedWords.slice(0, 3).join(' ، ')}\`: ${tip}`);
      }
    });

    if (bullets.length === 0) {
      bullets.push(
        mode === 'indian'
          ? '• This Ayah focuses on clean Zabar/Zer/Pesh clarity and steady breath without heavy nasalization.'
          : '• Focus on crisp Tarqeeq and balanced short Harakat across every consonant in this Ayah.'
      );
    }

    return `**${mode === 'indian' ? 'Makharij & Tajweed Focus' : 'Makharij al-Huruf & Ahkam at-Tajweed'} (${surah.number}:${ayah.numberInSurah})**\n\n${bullets.join('\n')}`;
  }

  // 3. Context / Story / Asbab al-Nuzul / Meaning
  if (q.includes('story') || q.includes('context') || q.includes('asbab') || q.includes('meaning') || q.includes('mean')) {
    const context =
      ayah.contextNote ||
      `Surah ${surah.englishName} (${surah.revelationType}) nurtures direct awareness of Allah's guidance and mercy. Reflect on how Ayah ${ayah.numberInSurah} connects its Arabic wording to your daily remembrance.`;
    return `**Context & Reflection — ${surah.englishName} (${surah.number}:${ayah.numberInSurah})**\n\n• **Meaning:** "${ayah.english}"\n• **Urdu:** ${ayah.urdu}\n• **Insight:** ${context}\n\n${
      mode === 'indian'
        ? '**Ustadh Advice:** Read this Ayah 3 times slowly with Shaykh Al-Husary, then write one heartfelt sentence in your Tadabbur Journal.'
        : '**Qari Advice:** Recite at moderate Tartil pace, pausing intentionally on the Ayah’s meaning before moving to the next verse.'
    }`;
  }

  // 4. Memory test / Hifz quiz prompt
  if (q.includes('test') || q.includes('memory') || q.includes('hifz') || q.includes('memorize')) {
    const firstWord = words[0] || '';
    const lastWord = words[words.length - 1] || '';
    return `**Quick Hifz Recall Check — ${surah.englishName} (${surah.number}:${ayah.numberInSurah})**\n\n1. This Ayah begins with **${firstWord}** and concludes with **${lastWord}** (${words.length} words total).\n2. Try setting the **Hifz Masking Slider** to **50%**, recite aloud while pressing **Record Practice**, then uncover hidden gold capsules to verify!\n\n${
      mode === 'indian'
        ? '**Memorization Method (Sabaq):** Repeat the Ayah 5 times looking at the Mushaf, then 3 times from memory using the 5x Loop button.'
        : '**Hifz Technique (Tikrar):** Pair 3x audio repetition with Al-Husary Muallim, then test full recall at 100% masking.'
    }`;
  }

  // General intelligent response anchored in current Ayah
  return `**${mode === 'indian' ? 'Ustadh Guidance' : 'Qari Guidance'} — ${surah.englishName} (${surah.number}:${ayah.numberInSurah})**\n\n• **Focus Ayah:** ${ayah.arabic}\n• **Translation:** "${ayah.english}"\n• **Key Practice:** ${
    mode === 'indian'
      ? 'Check each word’s Zabar, Zer, Pesh, and Jazm carefully. Click any word on the Study Canvas to view Urdu/Hindi letter contrast and common mistake alerts.'
      : 'Observe exact Makharij al-Huruf, Tafkheem vs Tarqeeq balance, and 2/4/6-harakat Madd lengths. Tap any word on the Study Canvas for letter-by-letter anatomy.'
  }\n\n*Tip: Add a Gemini API key in the "API Key" button above if you'd like live free-form Gemini 2.5 Flash conversations!*`;
}

export async function askAiTutor(params: AskTutorParams): Promise<{ reply: string; source: 'gemini' | 'offline-ustadh' }> {
  const envKey = import.meta.env.VITE_GEMINI_API_KEY as string | undefined;
  const activeKey = (params.apiKey || envKey || '').trim();

  if (activeKey) {
    try {
      const ai = new GoogleGenAI({ apiKey: activeKey });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: params.question,
        config: {
          systemInstruction: buildSystemPrompt(params.mode, params.surah, params.ayah),
          temperature: 0.6,
        },
      });

      const text = response.text?.trim();
      if (text) {
        return { reply: text, source: 'gemini' };
      }
    } catch (err) {
      console.warn('Gemini call failed, switching gracefully to built-in pedagogy tutor:', err);
    }
  }

  return {
    reply: buildSmartOfflineResponse(params),
    source: 'offline-ustadh',
  };
}
