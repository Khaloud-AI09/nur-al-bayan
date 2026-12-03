import { LetterBreakdown, PedagogyMode, TajweedCategory, TajweedTag } from '../types/quran';

export const TAJWEED_META: Record<TajweedCategory, TajweedTag> = {
  qalqalah: {
    category: 'qalqalah',
    indianLabel: 'Qalqalah (Echo Bounce)',
    arabLabel: 'Qalqalah (القلقلة)',
    indianTip:
      'When ق ط ب ج د have a Jazm (ـْ) or stop at the end, give a crisp, light bouncing echo—do not add a full Zabar vowel.',
    arabTip:
      'Echoing release (Idtirab) on the 5 Qalqalah letters (قُطْبُ جَدّ) when Saakinah or stopped upon (Sughra mid-word, Kubra at waqf).',
  },
  ghunnah: {
    category: 'ghunnah',
    indianLabel: 'Ghunnah (Nasal Hum — 2 counts)',
    arabLabel: 'Ghunnah (الغُنّة — 2 Harakat)',
    indianTip:
      'Hold the humming sound inside your nose (Khaishoom) for 2 gentle beats whenever نّ or مّ carries a Tashdeed.',
    arabTip:
      'Nasalization originating from Al-Khayshoom held for 2 natural harakat on Mushaddadah Noon (نّ) and Meem (مّ) or Idgham/Ikhfa.',
  },
  madd: {
    category: 'madd',
    indianLabel: 'Madd / Khada Zabar (Elongation)',
    arabLabel: 'Madd (المدّ — 2/4/6 Harakat)',
    indianTip:
      'Stretch the vowel smoothly for 2 counts (Khada Zabar / Alif-Waw-Yaa) or 4–6 counts when the wavy Madd sign (~) appears.',
    arabTip:
      'Natural Madd Tabee‘ee (2 harakat) or secondary Madd Muttasil/Munfasil/Lazim (4–6 harakat) upon Hamzah or Sukoon.',
  },
  tafkheem: {
    category: 'tafkheem',
    indianLabel: 'Mota Harf / Pur (Heavy Full-Mouth)',
    arabLabel: 'Tafkheem (التفخيم — Isti‘laa)',
    indianTip:
      'Raise the back of your tongue to fill your mouth with an "aw/o" resonance on خ ص ض غ ط ق ظ (and heavy ر/ل in Allah).',
    arabTip:
      'Elevation of the posterior tongue (Isti‘laa) producing acoustic heaviness on خص ضغط قظ and Tafkheem conditions of Raa & Laam.',
  },
  throat: {
    category: 'throat',
    indianLabel: 'Halaqi Letter (Throat Makhraj)',
    arabLabel: 'Huruf al-Halq (حروف الحلق)',
    indianTip:
      'Do not pronounce these from the chest or soft Urdu/Hindi sounds—articulate cleanly from lower, middle, or upper throat (ء هـ ع ح غ خ).',
    arabTip:
      'Articulated across the three throat zones: Adna al-Halq (غ خ), Wasat al-Halq (ع ح), and Aqsa al-Halq (ء هـ).',
  },
  idgham: {
    category: 'idgham',
    indianLabel: 'Idgham (Merging Letters)',
    arabLabel: 'Idgham (الإدغام)',
    indianTip:
      'Blend Noon Sakinah / Tanween smoothly into ي ر م ل و ن—with nasal Ghunnah for ي ن م و, and clean merging without Ghunnah for ل ر.',
    arabTip:
      'Assimilation of Noon Sakinah or Tanween into letters of يَرْمَلُون (with Ghunnah in ينمو, and complete Idgham Kamil without Ghunnah in ل ر).',
  },
  ikhfa: {
    category: 'ikhfa',
    indianLabel: 'Ikhfa (Hidden Nasal Blend)',
    arabLabel: 'Ikhfa Haqiqi (الإخفاء الحقيقي)',
    indianTip:
      'Hide the "n" sound of Noon Sakinah / Tanween lightly in the nose while hovering near the next letter (2 counts).',
    arabTip:
      'Concealment of Noon Sakinah/Tanween between Izhar and Idgham with 2-harakat Ghunnah before the 15 Ikhfa letters.',
  },
};

const ARABIC_LETTER_NAMES: Record<string, string> = {
  ا: 'Alif',
  أ: 'Alif Hamza',
  إ: 'Alif Hamza Below',
  آ: 'Alif Maddah',
  ٱ: 'Alif Wasl',
  ب: 'Baa',
  ت: 'Taa',
  ث: 'Thaa',
  ج: 'Jeem',
  ح: 'Haa (Sharp Throat)',
  خ: 'Khaa (Heavy Throat)',
  د: 'Daal',
  ذ: 'Dhaal',
  ر: 'Raa',
  ز: 'Zaa',
  س: 'Seen',
  ش: 'Sheen',
  ص: 'Saad (Heavy)',
  ض: 'Daad (Heavy)',
  ط: 'Taa (Heavy)',
  ظ: 'Zaa (Heavy)',
  ع: '‘Ayn (Deep Throat)',
  غ: 'Ghayn (Gargled Throat)',
  ف: 'Faa',
  ق: 'Qaaf (Deep Uvular)',
  ك: 'Kaaf',
  ل: 'Laam',
  م: 'Meem',
  ن: 'Noon',
  ه: 'Haa (Chest/Lower Throat)',
  ة: 'Taa Marbutah',
  و: 'Waw',
  ؤ: 'Waw Hamza',
  ي: 'Yaa',
  ى: 'Alif Maqsurah',
  ئ: 'Yaa Hamza',
  ء: 'Hamzah',
};

const THROAT_LETTERS = new Set(['ء', 'أ', 'إ', 'آ', 'ه', 'ع', 'ح', 'غ', 'خ']);
const HEAVY_LETTERS = new Set(['خ', 'ص', 'ض', 'غ', 'ط', 'ق', 'ظ']);
const QALQALAH_LETTERS = new Set(['ق', 'ط', 'ب', 'ج', 'د']);

const HARAKAH_MAP: Record<
  string,
  { indian: string; arab: string; isShaddah?: boolean; isSukoon?: boolean; isMadd?: boolean }
> = {
  '\u064E': { indian: 'Zabar (ـَ)', arab: 'Fathah (ـَ)' },
  '\u0650': { indian: 'Zer (ـِ)', arab: 'Kasrah (ـِ)' },
  '\u064F': { indian: 'Pesh (ـُ)', arab: 'Dammah (ـُ)' },
  '\u064B': { indian: 'Do Zabar (ـً)', arab: 'Tanween Fath (ـً)' },
  '\u064D': { indian: 'Do Zer (ـٍ)', arab: 'Tanween Kasr (ـٍ)' },
  '\u064C': { indian: 'Do Pesh (ـٌ)', arab: 'Tanween Damm (ـٌ)' },
  '\u0652': { indian: 'Jazm / Sukoon (ـْ)', arab: 'Sukoon (ـْ)', isSukoon: true },
  '\u06E1': { indian: 'Jazm / Sukoon (ـۡ)', arab: 'Sukoon Ras al-Khaa (ـۡ)', isSukoon: true },
  '\u06DF': { indian: 'Silent Zero (ـ۟)', arab: 'Sifr Mustadeer (ـ۟)' },
  '\u0651': { indian: 'Tashdeed (ـّ)', arab: 'Shaddah (ـّ)', isShaddah: true },
  '\u0670': { indian: 'Khada Zabar (ـٰ)', arab: 'Alif Khanjariyyah (ـٰ)', isMadd: true },
  '\u0656': { indian: 'Khada Zer (ـٖ)', arab: 'Kasrah Tawilah / Madd (ـٖ)', isMadd: true },
  '\u0657': { indian: 'Ulta Pesh (ـٗ)', arab: 'Dammah Maqlubah (ـٗ)', isMadd: true },
  '\u0653': { indian: 'Madd (~)', arab: 'Maddah (ـٓ)', isMadd: true },
};

const MAKHRAJ_GUIDE: Record<string, { indian: string; arab: string }> = {
  ء: { indian: 'Lower throat — crisp stop like catching breath.', arab: 'Aqsa al-Halq (deepest throat).' },
  أ: { indian: 'Lower throat Hamza with Zabar/Pesh.', arab: 'Aqsa al-Halq (glottal stop).' },
  إ: { indian: 'Lower throat Hamza with Zer.', arab: 'Aqsa al-Halq (glottal stop).' },
  ه: { indian: 'Deep chest/lower throat breathy "h" — never drop it.', arab: 'Aqsa al-Halq (gentle vocal fold breath).' },
  ع: { indian: 'Middle throat — squeeze gently, never confuse with Alif.', arab: 'Wasat al-Halq (epiglottal constriction).' },
  ح: { indian: 'Middle throat — clear, whisper-sharp "h" (like fogging glass).', arab: 'Wasat al-Halq (pharyngeal fricative).' },
  غ: { indian: 'Upper throat — smooth gargling sound, keep mouth round.', arab: 'Adna al-Halq (uvular voiced fricative).' },
  خ: { indian: 'Upper throat — clear scraping "kh", fuller than Urdu خ.', arab: 'Adna al-Halq (uvular voiceless fricative).' },
  ق: { indian: 'Deep back of tongue touching soft palate — heavy "Q", not Kaaf.', arab: 'Aqsa al-Lisan with soft palate (heavy Tafkheem).' },
  ك: { indian: 'Front soft-palate "K" — light and clean.', arab: 'Aqsa al-Lisan slightly forward of Qaaf (Tarqeeq).' },
  ص: { indian: 'Heavy whistling "S" — tongue back raised, lips neutral.', arab: 'Tip of tongue near lower incisors + Isti‘laa.' },
  ض: { indian: 'Side edge of tongue pressing upper molars — never "z" like Urdu.', arab: 'Hafat al-Lisan against upper molars (Istitalah).' },
  ط: { indian: 'Heavy "T" from gum ridge behind upper teeth — not retroflex ट.', arab: 'Tip of tongue on upper gum ridge + Itbaq.' },
  ظ: { indian: 'Heavy "DH" with tongue tip touching upper teeth edge — not "z".', arab: 'Tip of tongue at upper incisors edge + Isti‘laa.' },
  ث: { indian: 'Soft "TH" (as in "think") — tongue tip gently between teeth.', arab: 'Taraf al-Lisan at edges of upper incisors.' },
  ذ: { indian: 'Soft "DH" (as in "this") — never buzz like Urdu ز.', arab: 'Taraf al-Lisan at edges of upper incisors (voiced).' },
  ز: { indian: 'Buzzing "Z" from tip of tongue near lower teeth.', arab: 'Tip of tongue near lower incisors (Safeer).' },
  س: { indian: 'Light whistling "S" — keep mouth flat (Tarqeeq).', arab: 'Tip of tongue near lower incisors (Tarqeeq).' },
  ر: { indian: 'Rolled/trilled lightly once from tongue tip; heavy on Zabar/Pesh, light on Zer.', arab: 'Taraf al-Lisan near upper gums; Tafkheem/Tarqeeq by vowel.' },
  ل: { indian: 'Light front tongue tip, except heavy in "Allah" after Zabar/Pesh.', arab: 'Adna Hafat al-Lisan; Tafkheem only in Lafz al-Jalalah.' },
  م: { indian: 'Both lips close gently.', arab: 'Ash-Shafatan (bilabial closure).' },
  ب: { indian: 'Both lips press softly; bounce if Jazm/Sukoon.', arab: 'Ash-Shafatan (bilabial stop + Qalqalah when Saakin).' },
  و: { indian: 'Round both lips completely into an "O" circle (unlike English V).', arab: 'Ash-Shafatan (circling lips without contact).' },
  ف: { indian: 'Upper teeth lightly touch inner lower lip.', arab: 'Inner lower lip against edges of upper incisors.' },
};

function isCombiningMark(char: string): boolean {
  const code = char.charCodeAt(0);
  return (code >= 0x064b && code <= 0x065f) || code === 0x0670 || (code >= 0x06d6 && code <= 0x06ed);
}

/**
 * Strips all Arabic diacritics and Quranic pause marks for fair phonetic/speech comparison.
 */
export function normalizeArabicForComparison(text: string): string {
  return text
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/[^\u0621-\u064A\s]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Splits an Arabic Ayah into displayable word tokens (filtering standalone Waqf stop marks).
 */
export function tokenizeArabicWords(ayahText: string): string[] {
  return ayahText
    .split(/\s+/)
    .map((w) => w.trim())
    .filter((w) => w.length > 0 && !/^[\u06D6-\u06DC\u06DF-\u06E8\u06EA-\u06ED]+$/.test(w));
}

/**
 * Decomposes an Arabic word into individual letters with their harakat & Makharij metadata.
 */
export function analyzeArabicWord(word: string): LetterBreakdown[] {
  const chars = Array.from(word);
  const letters: LetterBreakdown[] = [];

  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    if (isCombiningMark(ch)) {
      if (letters.length > 0) {
        const last = letters[letters.length - 1];
        const markInfo = HARAKAH_MAP[ch];
        if (markInfo) {
          last.diacritics.push(ch);
          last.indianLabels.push(markInfo.indian);
          last.arabLabels.push(markInfo.arab);
          if (markInfo.isShaddah) last.hasShaddah = true;
          if (markInfo.isSukoon) last.hasSukoon = true;
          if (markInfo.isMadd) last.hasMadd = true;
        }
      }
      continue;
    }

    // Ignore decorative end-of-ayah markers or punctuation
    if (!/[\u0621-\u064A\u0671]/.test(ch)) continue;

    const baseName = ARABIC_LETTER_NAMES[ch] || 'Arabic Letter';
    const makhraj = MAKHRAJ_GUIDE[ch] || {
      indian: 'Articulate cleanly from tongue/palate without extra breath.',
      arab: 'Standard Makhraj al-Huruf articulation.',
    };

    letters.push({
      letter: ch,
      letterName: baseName,
      diacritics: [],
      indianLabels: [],
      arabLabels: [],
      makhrajIndian: makhraj.indian,
      makhrajArab: makhraj.arab,
      isThroatLetter: THROAT_LETTERS.has(ch),
      isHeavyLetter: HEAVY_LETTERS.has(ch),
      isQalqalahLetter: QALQALAH_LETTERS.has(ch),
      hasShaddah: false,
      hasMadd: ch === 'آ',
      hasSukoon: false,
    });
  }

  // Mark silent/unstressed letters cleanly
  for (const item of letters) {
    if (item.indianLabels.length === 0) {
      if (item.letter === 'ا' || item.letter === 'ٱ' || item.letter === 'ى') {
        item.indianLabels.push('Khali Alif (Madd / Silent Connector)');
        item.arabLabels.push('Alif Madd / Wasl');
        item.hasMadd = true;
      } else {
        item.indianLabels.push('Saakin / Unmarked');
        item.arabLabels.push('Unvowelled Consonant');
      }
    }
  }

  return letters;
}

/**
 * Automatically detects Tajweed rules present in any Arabic word for live API Surahs.
 */
export function detectWordTajweed(word: string): TajweedCategory[] {
  const letters = analyzeArabicWord(word);
  const rules = new Set<TajweedCategory>();

  letters.forEach((l, idx) => {
    if (l.isQalqalahLetter && (l.hasSukoon || idx === letters.length - 1)) {
      rules.add('qalqalah');
    }
    if ((l.letter === 'ن' || l.letter === 'م') && l.hasShaddah) {
      rules.add('ghunnah');
    }
    if (l.hasMadd || word.includes('\u0653') || word.includes('\u0670')) {
      rules.add('madd');
    }
    if (l.isHeavyLetter) {
      rules.add('tafkheem');
    }
    if (l.isThroatLetter) {
      rules.add('throat');
    }
  });

  // Detect Noon Sakinah / Tanween followed by Idgham or Ikhfa letters within word
  for (let i = 0; i < letters.length - 1; i++) {
    const curr = letters[i];
    const next = letters[i + 1];
    if (curr.letter === 'ن' && curr.hasSukoon) {
      if (['ي', 'ر', 'م', 'ل', 'و', 'ن'].includes(next.letter)) {
        rules.add('idgham');
      } else if (['ت', 'ث', 'ج', 'د', 'ذ', 'ز', 'س', 'ش', 'ص', 'ض', 'ط', 'ظ', 'ف', 'ق', 'ك'].includes(next.letter)) {
        rules.add('ikhfa');
      }
    }
  }

  return Array.from(rules);
}

/**
 * Formats diacritic labels according to active pedagogy mode.
 */
export function getDiacriticGlossary(mode: PedagogyMode) {
  if (mode === 'indian') {
    return [
      { symbol: 'ـَ', title: 'Zabar', desc: 'Short "a" sound above letter' },
      { symbol: 'ـِ', title: 'Zer', desc: 'Short "i/e" sound below letter' },
      { symbol: 'ـُ', title: 'Pesh', desc: 'Short "u/o" sound above letter' },
      { symbol: 'ـً ـٍ ـٌ', title: 'Do Zabar / Zer / Pesh', desc: 'Double vowels adding "-n" (Tanween)' },
      { symbol: 'ـْ', title: 'Jazm / Sukoon', desc: 'Rest/stop sign joining previous vowel' },
      { symbol: 'ـّ', title: 'Tashdeed', desc: 'Double emphasis on the letter' },
      { symbol: 'ـٰ', title: 'Khada Zabar', desc: 'Standing Zabar stretched 2 counts' },
    ];
  }
  return [
    { symbol: 'ـَ', title: 'Fathah', desc: 'Open short vowel /a/ above letter' },
    { symbol: 'ـِ', title: 'Kasrah', desc: 'Front short vowel /i/ below letter' },
    { symbol: 'ـُ', title: 'Dammah', desc: 'Rounded short vowel /u/ above letter' },
    { symbol: 'ـً ـٍ ـٌ', title: 'Tanween', desc: 'Nunation (-an, -in, -un) on nouns' },
    { symbol: 'ـْ', title: 'Sukoon', desc: 'Absence of vowel; quiescent consonant' },
    { symbol: 'ـّ', title: 'Shaddah', desc: 'Gemination (Saakin + Mutaharrik)' },
    { symbol: 'ـٰ', title: 'Alif Khanjariyyah', desc: 'Dagger Alif — 2-harakat Madd' },
  ];
}
