import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { AiTutorDrawer } from './components/AiTutorDrawer';
import { ApiKeyModal } from './components/ApiKeyModal';
import { AyahStudyCanvas } from './components/AyahStudyCanvas';
import { Header } from './components/Header';
import { HifzStudio } from './components/HifzStudio';
import { RootExplorerDrawer } from './components/RootExplorerDrawer';
import { ScholarAudioStudio } from './components/ScholarAudioStudio';
import { TadabburJournal } from './components/TadabburJournal';
import { TazhibBackground } from './components/TazhibBackground';
import { WordAnatomyDrawer } from './components/WordAnatomyDrawer';
import { FALLBACK_SURAH_LIST, FALLBACK_SURAHS } from './data/fallbackSurahs';
import { fetchSurahDetail, fetchSurahList } from './services/quranApi';
import {
  LearningProgress,
  PedagogyMode,
  SurahDetail,
  SurahSummary,
  TadabburEntry,
  TajweedCategory,
  WordMetadata,
} from './types/quran';
import { detectWordTajweed } from './utils/arabicAnalysis';

const STORAGE_KEYS = {
  MODE: 'nur_pedagogy_mode_v1',
  PROGRESS: 'nur_learning_progress_v1',
  JOURNAL: 'nur_tadabbur_journal_v1',
  GEMINI_KEY: 'nur_gemini_api_key_v1',
};

const INITIAL_PROGRESS: LearningProgress = {
  baselineScore: 42,
  postScore: 42,
  ayahsPracticed: ['1:1'],
  recitationScores: [],
  quizzesCompleted: 0,
  rulesMastered: [],
  streakMinutes: 1,
};

export function App() {
  const [mode, setMode] = useState<PedagogyMode>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.MODE);
    return saved === 'arab' ? 'arab' : 'indian';
  });

  const [activeTab, setActiveTab] = useState<'study' | 'hifz' | 'journal'>('study');
  const [surahs, setSurahs] = useState<SurahSummary[]>(FALLBACK_SURAH_LIST);
  const [currentSurah, setCurrentSurah] = useState<SurahDetail>(FALLBACK_SURAHS[1]);
  const [currentAyahIndex, setCurrentAyahIndex] = useState(0);
  const [loadingSurah, setLoadingSurah] = useState(false);

  const [inspectedWord, setInspectedWord] = useState<{
    word: string;
    metadata?: WordMetadata;
  } | null>(null);

  const [hifzMaskPercent, setHifzMaskPercent] = useState(0);
  const [missedWords, setMissedWords] = useState<string[]>([]);

  const [isTutorOpen, setIsTutorOpen] = useState(false);
  const [tutorInitialQuestion, setTutorInitialQuestion] = useState<string | null>(null);
  const [isRootsOpen, setIsRootsOpen] = useState(false);
  const [isApiKeyModalOpen, setIsApiKeyModalOpen] = useState(false);

  const [apiKey, setApiKey] = useState<string>(() => {
    return localStorage.getItem(STORAGE_KEYS.GEMINI_KEY) || '';
  });

  const [progress, setProgress] = useState<LearningProgress>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PROGRESS);
      if (saved) return JSON.parse(saved) as LearningProgress;
    } catch {
      // ignore parse errors
    }
    return INITIAL_PROGRESS;
  });

  const [journalEntries, setJournalEntries] = useState<TadabburEntry[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.JOURNAL);
      if (saved) return JSON.parse(saved) as TadabburEntry[];
    } catch {
      // ignore parse errors
    }
    return [];
  });

  // Load 114 Surah directory on mount
  useEffect(() => {
    fetchSurahList().then(({ list }) => {
      if (list.length > 0) setSurahs(list);
    });
  }, []);

  // Persist user preferences & progress
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.MODE, mode);
  }, [mode]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(progress));
  }, [progress]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.JOURNAL, JSON.stringify(journalEntries));
  }, [journalEntries]);

  const currentAyah = currentSurah.ayahs[currentAyahIndex] || currentSurah.ayahs[0];

  // Track practiced verses automatically
  useEffect(() => {
    if (!currentAyah) return;
    const key = `${currentSurah.number}:${currentAyah.numberInSurah}`;
    setProgress((prev) => {
      if (prev.ayahsPracticed.includes(key)) return prev;
      const updatedAyahs = [...prev.ayahsPracticed, key];
      const nextPost = Math.min(100, prev.postScore + 3);
      return {
        ...prev,
        ayahsPracticed: updatedAyahs,
        postScore: nextPost,
      };
    });
    setMissedWords([]);
  }, [currentSurah.number, currentAyah]);

  const handleSelectSurah = async (surahNumber: number, targetAyahNumber?: number) => {
    setLoadingSurah(true);
    setMissedWords([]);
    const detail = await fetchSurahDetail(surahNumber);
    setCurrentSurah(detail);

    if (targetAyahNumber) {
      const targetIdx = detail.ayahs.findIndex((a) => a.numberInSurah === targetAyahNumber);
      setCurrentAyahIndex(targetIdx >= 0 ? targetIdx : 0);
    } else {
      setCurrentAyahIndex(0);
    }
    setLoadingSurah(false);
  };

  const handleInspectWord = (word: string, metadata?: WordMetadata) => {
    setInspectedWord({ word, metadata });
    const detected = metadata?.tajweedRules?.length
      ? metadata.tajweedRules
      : detectWordTajweed(word);
    if (detected.length > 0) {
      setProgress((prev) => {
        const merged = Array.from(new Set<TajweedCategory>([...prev.rulesMastered, ...detected]));
        if (merged.length === prev.rulesMastered.length) return prev;
        return {
          ...prev,
          rulesMastered: merged,
          postScore: Math.min(100, prev.postScore + 2),
        };
      });
    }
  };

  const handleRecitationScored = (accuracy: number, missed: string[]) => {
    setMissedWords(missed);
    setProgress((prev) => ({
      ...prev,
      recitationScores: [...prev.recitationScores.slice(-14), accuracy],
      postScore: Math.min(100, Math.max(prev.postScore, Math.round((prev.postScore + accuracy) / 2))),
    }));
  };

  const handleQuizCompleted = (quizScorePct: number) => {
    setProgress((prev) => ({
      ...prev,
      quizzesCompleted: prev.quizzesCompleted + 1,
      postScore: Math.min(100, Math.max(prev.postScore, Math.round(prev.postScore * 0.4 + quizScorePct * 0.6))),
    }));
  };

  const handleSaveApiKey = (newKey: string) => {
    setApiKey(newKey);
    if (newKey) localStorage.setItem(STORAGE_KEYS.GEMINI_KEY, newKey);
    else localStorage.removeItem(STORAGE_KEYS.GEMINI_KEY);
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden pb-16">
      <TazhibBackground />

      <div className="relative z-10">
        <Header
          mode={mode}
          onModeChange={setMode}
          onOpenTutor={() => setIsTutorOpen(true)}
          onOpenRoots={() => setIsRootsOpen(true)}
          onOpenApiKeyModal={() => setIsApiKeyModalOpen(true)}
          hasApiKey={Boolean(apiKey || import.meta.env.VITE_GEMINI_API_KEY)}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />

        <main className="mx-auto max-w-7xl space-y-6 px-4 pt-6 lg:px-6">
          {/* Always keep the Ayah Study Canvas visible on Study & Hifz tabs so masking works seamlessly */}
          {activeTab !== 'journal' && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
            >
              <AyahStudyCanvas
                surahs={surahs}
                currentSurah={currentSurah}
                currentAyahIndex={currentAyahIndex}
                loadingSurah={loadingSurah}
                mode={mode}
                onSelectSurah={handleSelectSurah}
                onSelectAyahIndex={setCurrentAyahIndex}
                onInspectWord={handleInspectWord}
                hifzMaskPercent={activeTab === 'hifz' ? hifzMaskPercent : 0}
                missedWords={missedWords}
              />
            </motion.div>
          )}

          {activeTab === 'study' && currentAyah && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.05 }}
            >
              <ScholarAudioStudio
                surahNumber={currentSurah.number}
                ayah={currentAyah}
                hasNextAyah={currentAyahIndex < currentSurah.ayahs.length - 1}
                mode={mode}
                onAdvanceAyah={() =>
                  setCurrentAyahIndex((idx) => Math.min(currentSurah.ayahs.length - 1, idx + 1))
                }
                onRecitationScored={handleRecitationScored}
              />
            </motion.div>
          )}

          {activeTab === 'hifz' && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
            >
              <HifzStudio
                currentSurah={currentSurah}
                mode={mode}
                maskPercent={hifzMaskPercent}
                onMaskPercentChange={setHifzMaskPercent}
                progress={progress}
                onQuizCompleted={handleQuizCompleted}
                onResetProgress={() => setProgress(INITIAL_PROGRESS)}
              />
            </motion.div>
          )}

          {activeTab === 'journal' && currentAyah && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
            >
              <TadabburJournal
                surah={currentSurah}
                ayah={currentAyah}
                entries={journalEntries}
                onAddEntry={(entry) => setJournalEntries((prev) => [entry, ...prev])}
                onDeleteEntry={(id) =>
                  setJournalEntries((prev) => prev.filter((item) => item.id !== id))
                }
              />
            </motion.div>
          )}
        </main>
      </div>

      {/* Drawers & Modals */}
      <WordAnatomyDrawer
        word={inspectedWord?.word || null}
        metadata={inspectedWord?.metadata}
        mode={mode}
        onClose={() => setInspectedWord(null)}
        onAskTutorAboutWord={(word) => {
          setTutorInitialQuestion(
            mode === 'indian'
              ? `Break down the Zabar, Zer, Pesh, and Makhraj of the word "${word}" in this Ayah.`
              : `Explain the Harakat, Makharij, and Tajweed rules for "${word}" in this Ayah.`
          );
          setIsTutorOpen(true);
        }}
      />

      {currentAyah && (
        <AiTutorDrawer
          isOpen={isTutorOpen}
          onClose={() => setIsTutorOpen(false)}
          mode={mode}
          surah={currentSurah}
          ayah={currentAyah}
          apiKey={apiKey}
          onOpenApiKeyModal={() => setIsApiKeyModalOpen(true)}
          initialQuestion={tutorInitialQuestion}
          onClearInitialQuestion={() => setTutorInitialQuestion(null)}
        />
      )}

      <RootExplorerDrawer
        isOpen={isRootsOpen}
        onClose={() => setIsRootsOpen(false)}
        onJumpToSurah={(surahNum) => handleSelectSurah(surahNum)}
      />

      <ApiKeyModal
        isOpen={isApiKeyModalOpen}
        currentKey={apiKey}
        onSave={handleSaveApiKey}
        onClose={() => setIsApiKeyModalOpen(false)}
      />
    </div>
  );
}

export default App;
