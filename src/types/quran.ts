export type PedagogyMode = 'indian' | 'arab';

export type TajweedCategory =
  | 'qalqalah'
  | 'ghunnah'
  | 'madd'
  | 'tafkheem'
  | 'idgham'
  | 'ikhfa'
  | 'throat';

export interface TajweedTag {
  category: TajweedCategory;
  indianLabel: string;
  arabLabel: string;
  indianTip: string;
  arabTip: string;
}

export interface LetterBreakdown {
  letter: string;
  letterName: string;
  diacritics: string[];
  indianLabels: string[];
  arabLabels: string[];
  makhrajIndian: string;
  makhrajArab: string;
  isThroatLetter: boolean;
  isHeavyLetter: boolean;
  isQalqalahLetter: boolean;
  hasShaddah: boolean;
  hasMadd: boolean;
  hasSukoon: boolean;
}

export interface WordMetadata {
  arabic: string;
  transliteration: string;
  romanUrdu?: string;
  englishMeaning: string;
  urduMeaning: string;
  root?: string;
  rootMeaning?: string;
  tajweedRules: TajweedCategory[];
  commonMistakeIndian?: string;
  commonMistakeArab?: string;
}

export interface AyahData {
  numberInSurah: number;
  globalNumber: number;
  arabic: string;
  english: string;
  urdu: string;
  transliteration: string;
  romanUrdu: string;
  contextNote?: string;
  words?: WordMetadata[];
}

export interface SurahSummary {
  number: number;
  name: string;
  englishName: string;
  englishNameTranslation: string;
  numberOfAyahs: number;
  revelationType: 'Meccan' | 'Medinan' | string;
}

export interface SurahDetail extends SurahSummary {
  ayahs: AyahData[];
  isFallback?: boolean;
}

export interface QariScholar {
  id: string;
  name: string;
  subtitle: string;
  badge: string;
  folder: string;
  cdnBase: string;
  recommendedFor: string;
}

export interface QuizQuestion {
  id: string;
  surahNumber: number;
  questionIndian: string;
  questionArab: string;
  arabicPrompt?: string;
  options: {
    id: string;
    indianText: string;
    arabText: string;
  }[];
  correctOptionId: string;
  explanationIndian: string;
  explanationArab: string;
}

export interface RootEntry {
  root: string;
  translit: string;
  coreMeaning: string;
  urduGloss: string;
  occurrencesApprox: string;
  derivatives: { arabic: string; meaning: string }[];
  surahRef: number;
}

export interface TadabburEntry {
  id: string;
  surahNumber: number;
  surahName: string;
  ayahNumber: number;
  ayahArabic: string;
  reflection: string;
  actionHabit: string;
  tags: string[];
  createdAt: string;
}

export interface LearningProgress {
  baselineScore: number;
  postScore: number;
  ayahsPracticed: string[]; // "surah:ayah"
  recitationScores: number[];
  quizzesCompleted: number;
  rulesMastered: TajweedCategory[];
  streakMinutes: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  modeUsed: PedagogyMode;
  source?: 'gemini' | 'offline-ustadh';
}
