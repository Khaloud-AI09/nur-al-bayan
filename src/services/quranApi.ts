import { FALLBACK_SURAH_LIST, FALLBACK_SURAHS } from '../data/fallbackSurahs';
import { AyahData, QariScholar, SurahDetail, SurahSummary } from '../types/quran';

const API_BASE = 'https://api.alquran.cloud/v1';

// Lightweight client-side transliteration generator for live API verses
const ARABIC_TRANSLIT_MAP: Record<string, string> = {
  ا: 'a',
  أ: 'a',
  إ: 'i',
  آ: 'aa',
  ٱ: '',
  ب: 'b',
  ت: 't',
  ث: 'th',
  ج: 'j',
  ح: 'h',
  خ: 'kh',
  د: 'd',
  ذ: 'dh',
  ر: 'r',
  ز: 'z',
  س: 's',
  ش: 'sh',
  ص: 's',
  ض: 'd',
  ط: 't',
  ظ: 'z',
  ع: '‘',
  غ: 'gh',
  ف: 'f',
  ق: 'q',
  ك: 'k',
  ل: 'l',
  م: 'm',
  ن: 'n',
  ه: 'h',
  ة: 'h',
  و: 'w',
  ي: 'y',
  ى: 'a',
  ء: '’',
  '\u064E': 'a',
  '\u0650': 'i',
  '\u064F': 'u',
  '\u064B': 'an',
  '\u064D': 'in',
  '\u064C': 'un',
  '\u0670': 'aa',
};

export function approximateTransliteration(arabic: string): string {
  const words = arabic.split(/\s+/);
  const mapped = words.map((word) => {
    let out = '';
    const chars = Array.from(word);
    for (let i = 0; i < chars.length; i++) {
      const ch = chars[i];
      if (ch === '\u0651' && out.length > 0) {
        out += out[out.length - 1];
        continue;
      }
      if (ARABIC_TRANSLIT_MAP[ch] !== undefined) {
        out += ARABIC_TRANSLIT_MAP[ch];
      }
    }
    return out;
  });
  return mapped.filter(Boolean).join(' ');
}

export function buildQariAudioUrls(
  qari: QariScholar,
  surahNumber: number,
  ayahNumberInSurah: number
): string[] {
  const sss = String(surahNumber).padStart(3, '0');
  const aaa = String(ayahNumberInSurah).padStart(3, '0');
  const file = `${sss}${aaa}.mp3`;

  const urls = [`${qari.cdnBase}/${qari.folder}/${file}`];

  // Reliable fallbacks on EveryAyah & Quran.com verses CDN
  if (qari.id === 'husary') {
    urls.push(`https://everyayah.com/data/Husary_128kbps/${file}`);
    urls.push(`https://verses.quran.com/Husary/Muallim/mp3/${file}`);
  } else if (qari.id === 'alafasy') {
    urls.push(`https://verses.quran.com/Alafasy/mp3/${file}`);
  } else if (qari.id === 'abdulbasit') {
    urls.push(`https://everyayah.com/data/Abdul_Basit_Murattal_64kbps/${file}`);
    urls.push(`https://verses.quran.com/AbdulBaset/Murattal/mp3/${file}`);
  }
  return urls;
}

export async function fetchSurahList(): Promise<{ list: SurahSummary[]; fromCache: boolean }> {
  try {
    const cached = localStorage.getItem('nur_surah_list_v1');
    if (cached) {
      const parsed = JSON.parse(cached) as SurahSummary[];
      if (Array.isArray(parsed) && parsed.length === 114) {
        return { list: parsed, fromCache: true };
      }
    }
  } catch {
    // ignore storage errors
  }

  try {
    const res = await fetch(`${API_BASE}/surah`);
    if (!res.ok) throw new Error('Failed to load surah directory');
    const json = await res.json();
    const list: SurahSummary[] = (json.data || []).map((item: SurahSummary) => ({
      number: item.number,
      name: item.name,
      englishName: item.englishName,
      englishNameTranslation: item.englishNameTranslation,
      numberOfAyahs: item.numberOfAyahs,
      revelationType: item.revelationType,
    }));
    if (list.length > 0) {
      try {
        localStorage.setItem('nur_surah_list_v1', JSON.stringify(list));
      } catch {
        // ignore quota errors
      }
      return { list, fromCache: false };
    }
    throw new Error('Empty surah directory');
  } catch {
    return { list: FALLBACK_SURAH_LIST, fromCache: true };
  }
}

interface AlQuranEditionAyah {
  number: number;
  numberInSurah: number;
  text: string;
}

interface AlQuranEditionBlock {
  number: number;
  name: string;
  englishName: string;
  englishNameTranslation: string;
  revelationType: string;
  numberOfAyahs: number;
  ayahs: AlQuranEditionAyah[];
}

export async function fetchSurahDetail(surahNumber: number): Promise<SurahDetail> {
  // Check localStorage cache first for speed, unless it's a curated fallback where we enrich word metadata
  const fallback = FALLBACK_SURAHS[surahNumber];

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    const res = await fetch(
      `${API_BASE}/surah/${surahNumber}/editions/quran-uthmani,en.sahih,ur.jalandhry`,
      { signal: controller.signal }
    );
    clearTimeout(timer);

    if (!res.ok) throw new Error('API request failed');
    const json = await res.json();
    const editions = json.data as AlQuranEditionBlock[];
    if (!Array.isArray(editions) || editions.length < 3) {
      throw new Error('Incomplete editions');
    }

    const [arabicEd, englishEd, urduEd] = editions;
    const ayahs: AyahData[] = arabicEd.ayahs.map((a, idx) => {
      const curatedAyah = fallback?.ayahs.find((fa) => fa.numberInSurah === a.numberInSurah);
      const translit = curatedAyah?.transliteration || approximateTransliteration(a.text);
      return {
        numberInSurah: a.numberInSurah,
        globalNumber: a.number,
        arabic: a.text,
        english: englishEd.ayahs[idx]?.text || curatedAyah?.english || '',
        urdu: urduEd.ayahs[idx]?.text || curatedAyah?.urdu || '',
        transliteration: translit,
        romanUrdu: curatedAyah?.romanUrdu || translit,
        contextNote: curatedAyah?.contextNote,
        words: curatedAyah?.words,
      };
    });

    return {
      number: arabicEd.number,
      name: arabicEd.name,
      englishName: arabicEd.englishName,
      englishNameTranslation: arabicEd.englishNameTranslation,
      numberOfAyahs: arabicEd.numberOfAyahs,
      revelationType: arabicEd.revelationType,
      ayahs,
      isFallback: false,
    };
  } catch {
    if (fallback) {
      return fallback;
    }
    // Ultimate safety fallback: Surah Al-Fatihah
    return FALLBACK_SURAHS[1];
  }
}
