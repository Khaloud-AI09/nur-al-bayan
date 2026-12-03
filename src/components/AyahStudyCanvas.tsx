import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Eye, EyeOff, Highlighter, Info, Layers, Search } from 'lucide-react';
import { FEATURED_SURAH_PILLS } from '../data/fallbackSurahs';
import { AyahData, PedagogyMode, SurahDetail, SurahSummary, TajweedCategory, WordMetadata } from '../types/quran';
import { detectWordTajweed, getDiacriticGlossary, tokenizeArabicWords } from '../utils/arabicAnalysis';
import { CornerFiligree } from './TazhibBackground';

interface AyahStudyCanvasProps {
  surahs: SurahSummary[];
  currentSurah: SurahDetail;
  currentAyahIndex: number;
  loadingSurah: boolean;
  mode: PedagogyMode;
  onSelectSurah: (surahNumber: number, targetAyahNumber?: number) => void;
  onSelectAyahIndex: (idx: number) => void;
  onInspectWord: (word: string, metadata?: WordMetadata) => void;
  hifzMaskPercent?: number;
  missedWords?: string[];
}

const RULE_TEXT_COLOR: Record<TajweedCategory, string> = {
  qalqalah: 'text-amber-300',
  ghunnah: 'text-emerald-300',
  madd: 'text-cyan-300',
  tafkheem: 'text-orange-300',
  throat: 'text-purple-300',
  idgham: 'text-teal-300',
  ikhfa: 'text-pink-300',
};

export const AyahStudyCanvas: React.FC<AyahStudyCanvasProps> = ({
  surahs,
  currentSurah,
  currentAyahIndex,
  loadingSurah,
  mode,
  onSelectSurah,
  onSelectAyahIndex,
  onInspectWord,
  hifzMaskPercent = 0,
  missedWords = [],
}) => {
  const [highlightTajweed, setHighlightTajweed] = useState(true);
  const [showTranslit, setShowTranslit] = useState(true);
  const [showUrdu, setShowUrdu] = useState(mode === 'indian');
  const [showEnglish, setShowEnglish] = useState(true);
  const [showGlossary, setShowGlossary] = useState(false);
  const [revealedIndices, setRevealedIndices] = useState<Set<number>>(new Set());
  const [surahSearch, setSurahSearch] = useState('');

  const ayah: AyahData = currentSurah.ayahs[currentAyahIndex] || currentSurah.ayahs[0];
  const words = useMemo(() => tokenizeArabicWords(ayah?.arabic || ''), [ayah?.arabic]);

  // Reset revealed masked words when ayah or mask changes
  React.useEffect(() => {
    setRevealedIndices(new Set());
  }, [ayah?.globalNumber, hifzMaskPercent]);

  // Sync Urdu visibility thoughtfully when user switches mode (still toggleable manually)
  React.useEffect(() => {
    setShowUrdu(mode === 'indian');
  }, [mode]);

  const maskedSet = useMemo(() => {
    if (hifzMaskPercent <= 0) return new Set<number>();
    const total = words.length;
    const countToHide = Math.round((total * hifzMaskPercent) / 100);
    const set = new Set<number>();
    // Deterministic spread so masking feels balanced across the verse
    for (let i = 0; i < total && set.size < countToHide; i++) {
      const idx = (i * 3 + 1) % total;
      set.add(idx);
    }
    return set;
  }, [words.length, hifzMaskPercent]);

  const filteredSurahs = useMemo(() => {
    const q = surahSearch.trim().toLowerCase();
    if (!q) return surahs;
    return surahs.filter(
      (s) =>
        s.englishName.toLowerCase().includes(q) ||
        s.englishNameTranslation.toLowerCase().includes(q) ||
        String(s.number) === q
    );
  }, [surahs, surahSearch]);

  const glossary = getDiacriticGlossary(mode);

  const toggleRevealWord = (idx: number) => {
    setRevealedIndices((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  return (
    <section className="space-y-4">
      {/* Surah & Ayah Selector Bar */}
      <div className="tazhib-card rounded-2xl p-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-1 flex-wrap items-center gap-2">
            <div className="relative min-w-[210px] flex-1 sm:max-w-xs">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#D4AF37]/70" />
              <input
                type="text"
                value={surahSearch}
                onChange={(e) => setSurahSearch(e.target.value)}
                placeholder="Filter 114 Surahs by name or #..."
                className="w-full rounded-xl border border-[#D4AF37]/30 bg-[#08121E]/85 py-2 pl-8 pr-3 text-xs text-[#F7F3E9] placeholder:text-[#F7F3E9]/45 focus:border-[#D4AF37] focus:outline-none"
              />
            </div>

            <select
              aria-label="Select Surah"
              value={currentSurah.number}
              onChange={(e) => onSelectSurah(Number(e.target.value))}
              className="rounded-xl border border-[#D4AF37]/35 bg-[#08121E]/90 px-3 py-2 text-xs font-semibold text-[#F7F3E9] focus:border-[#D4AF37] focus:outline-none"
            >
              {filteredSurahs.map((s) => (
                <option key={s.number} value={s.number}>
                  {s.number}. {s.englishName} ({s.numberOfAyahs} Ayahs)
                </option>
              ))}
            </select>

            <div className="flex items-center gap-1 rounded-xl border border-[#D4AF37]/30 bg-[#08121E]/80 px-2 py-1">
              <button
                type="button"
                disabled={currentAyahIndex <= 0}
                onClick={() => onSelectAyahIndex(Math.max(0, currentAyahIndex - 1))}
                className="rounded-lg p-1 text-[#D4AF37] transition hover:bg-[#D4AF37]/15 disabled:opacity-30"
                aria-label="Previous Ayah"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <select
                aria-label="Select Ayah"
                value={currentAyahIndex}
                onChange={(e) => onSelectAyahIndex(Number(e.target.value))}
                className="bg-transparent px-1 text-xs font-semibold text-[#F7F3E9] focus:outline-none"
              >
                {currentSurah.ayahs.map((a, idx) => (
                  <option key={a.globalNumber} value={idx} className="bg-[#08121E]">
                    Ayah {a.numberInSurah}
                  </option>
                ))}
              </select>
              <button
                type="button"
                disabled={currentAyahIndex >= currentSurah.ayahs.length - 1}
                onClick={() =>
                  onSelectAyahIndex(Math.min(currentSurah.ayahs.length - 1, currentAyahIndex + 1))
                }
                className="rounded-lg p-1 text-[#D4AF37] transition hover:bg-[#D4AF37]/15 disabled:opacity-30"
                aria-label="Next Ayah"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Toggle Parallel Layers */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setHighlightTajweed((v) => !v)}
              className={`flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-medium transition ${
                highlightTajweed
                  ? 'border-[#2DD4BF]/60 bg-[#2DD4BF]/15 text-[#2DD4BF]'
                  : 'border-[#D4AF37]/25 bg-[#08121E]/70 text-[#F7F3E9]/70'
              }`}
            >
              <Highlighter className="h-3.5 w-3.5" />
              <span>Tajweed Colors</span>
            </button>

            <button
              type="button"
              onClick={() => setShowGlossary((v) => !v)}
              className={`flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-medium transition ${
                showGlossary
                  ? 'border-[#D4AF37] bg-[#D4AF37]/20 text-[#FBBF24]'
                  : 'border-[#D4AF37]/25 bg-[#08121E]/70 text-[#F7F3E9]/75'
              }`}
            >
              <Info className="h-3.5 w-3.5" />
              <span>{mode === 'indian' ? 'Zabar/Zer Guide' : 'Harakat Guide'}</span>
            </button>
          </div>
        </div>

        {/* Quick-Jump Featured Teaching Pills */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-[11px] font-medium text-[#D4AF37]/85">Quick Jump:</span>
          {FEATURED_SURAH_PILLS.map((pill) => {
            const isActive =
              pill.number === 2
                ? currentSurah.number === 2 && ayah?.numberInSurah === 255
                : currentSurah.number === pill.number;
            return (
              <button
                key={pill.label}
                type="button"
                onClick={() => onSelectSurah(pill.number, pill.number === 2 ? 255 : undefined)}
                className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] transition ${
                  isActive
                    ? 'border-[#D4AF37] bg-[#D4AF37]/25 font-semibold text-[#FBBF24]'
                    : 'border-[#D4AF37]/25 bg-[#08121E]/70 text-[#F7F3E9]/80 hover:border-[#D4AF37]/60'
                }`}
              >
                <span>{pill.label}</span>
                <span className="font-arabic text-xs text-[#D4AF37]" dir="rtl" lang="ar">
                  {pill.arabic}
                </span>
              </button>
            );
          })}
        </div>

        {/* Collapsible Harakat Glossary */}
        {showGlossary && (
          <div className="mt-3 grid gap-2 rounded-xl border border-[#D4AF37]/30 bg-[#08121E]/90 p-3 sm:grid-cols-2 lg:grid-cols-4">
            {glossary.map((item) => (
              <div key={item.title} className="rounded-lg border border-[#D4AF37]/20 bg-[#101E2C]/70 p-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-[#FBBF24]">{item.title}</span>
                  <span className="font-arabic-uthmani text-lg text-[#2DD4BF]">{item.symbol}</span>
                </div>
                <p className="mt-0.5 text-[11px] text-[#F7F3E9]/75">{item.desc}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Main Illuminated Ayah Card */}
      <div className="tazhib-card-emerald relative overflow-hidden rounded-2xl p-6 sm:p-8">
        <CornerFiligree position="tl" />
        <CornerFiligree position="tr" />
        <CornerFiligree position="bl" />
        <CornerFiligree position="br" />

        {/* Surah Header Strip */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#D4AF37]/25 pb-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#FBBF24]">
                Surah {currentSurah.number} • Ayah {ayah?.numberInSurah} of {currentSurah.numberOfAyahs}
              </span>
              <span className="text-xs text-[#2DD4BF]">{currentSurah.revelationType}</span>
              {currentSurah.isFallback && (
                <span className="rounded-full bg-[#2DD4BF]/15 px-2 py-0.5 text-[10px] text-[#2DD4BF]">
                  Verified Curated Dataset
                </span>
              )}
            </div>
            <h2 className="mt-1 font-editorial text-2xl font-bold text-[#F7F3E9]">
              {currentSurah.englishName}{' '}
              <span className="text-base font-normal text-[#F7F3E9]/65">
                — {currentSurah.englishNameTranslation}
              </span>
            </h2>
          </div>

          <div className="text-right">
            <p className="font-arabic-uthmani text-2xl text-[#D4AF37]" dir="rtl" lang="ar">
              {currentSurah.name}
            </p>
            <p className="text-[11px] text-[#F7F3E9]/65">
              Tap any Arabic word to inspect letters & rules
            </p>
          </div>
        </div>

        {/* Arabic Interactive Word-by-Word Canvas */}
        {loadingSurah ? (
          <div className="flex h-40 items-center justify-center text-sm text-[#D4AF37]">
            Loading verified Uthmani text & translations from AlQuran.cloud...
          </div>
        ) : (
          <div
            className="font-arabic-uthmani flex flex-wrap items-center justify-center gap-x-3 gap-y-4 py-4 text-center text-3xl sm:text-4xl md:text-[2.65rem]"
            dir="rtl"
            lang="ar"
          >
            {words.map((w, idx) => {
              const curatedMeta = ayah?.words?.find((m) => m.arabic === w) || ayah?.words?.[idx];
              const rules = curatedMeta?.tajweedRules?.length
                ? curatedMeta.tajweedRules
                : detectWordTajweed(w);
              const primaryRule = rules[0];
              const isMasked = maskedSet.has(idx) && !revealedIndices.has(idx);
              const isMissed = missedWords.includes(w);

              if (isMasked) {
                return (
                  <button
                    key={`${w}-${idx}`}
                    type="button"
                    onClick={() => toggleRevealWord(idx)}
                    className="gold-shimmer-capsule inline-flex items-center gap-1.5 rounded-xl px-4 py-1 text-sm font-sans font-semibold text-[#FBBF24] transition hover:scale-105"
                    title="Click to reveal hidden Hifz word"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>Reveal</span>
                  </button>
                );
              }

              const colorClass = isMissed
                ? 'text-amber-300 underline decoration-amber-400 decoration-wavy underline-offset-8'
                : highlightTajweed && primaryRule
                  ? RULE_TEXT_COLOR[primaryRule]
                  : 'text-[#F7F3E9]';

              return (
                <button
                  key={`${w}-${idx}`}
                  type="button"
                  onClick={() => onInspectWord(w, curatedMeta)}
                  className={`group relative rounded-xl px-2 py-0.5 transition-all hover:bg-[#D4AF37]/15 hover:ring-1 hover:ring-[#D4AF37]/50 ${colorClass}`}
                  title="Inspect word harakat & Tajweed"
                >
                  <span>{w}</span>
                  {rules.length > 0 && highlightTajweed && (
                    <span className="mx-auto mt-1 block h-1 w-4 rounded-full bg-current opacity-60 transition group-hover:w-full" />
                  )}
                </button>
              );
            })}
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#D4AF37]/10 text-base text-[#D4AF37]">
              ﴿{ayah?.numberInSurah}﴾
            </span>
          </div>
        )}

        {/* Tajweed Color Legend */}
        {highlightTajweed && (
          <div className="mt-2 flex flex-wrap items-center justify-center gap-3 text-[11px] text-[#F7F3E9]/75">
            <span className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-amber-300" /> Qalqalah
            </span>
            <span className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-emerald-300" /> Ghunnah
            </span>
            <span className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-cyan-300" /> {mode === 'indian' ? 'Madd / Khada Zabar' : 'Madd'}
            </span>
            <span className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-orange-300" /> {mode === 'indian' ? 'Mota Harf' : 'Tafkheem'}
            </span>
            <span className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-purple-300" /> Throat (Halaqi)
            </span>
          </div>
        )}

        {/* Module F: Parallel Translation & Transliteration Layers */}
        <div className="mt-6 border-t border-[#D4AF37]/20 pt-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
              <Layers className="h-3.5 w-3.5" />
              <span>Parallel Learning Layers</span>
            </div>
            <div className="flex flex-wrap gap-1.5 text-[11px]">
              <button
                type="button"
                onClick={() => setShowTranslit((v) => !v)}
                className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 ${
                  showTranslit
                    ? 'border-[#D4AF37]/50 bg-[#D4AF37]/15 text-[#FBBF24]'
                    : 'border-white/10 text-[#F7F3E9]/60'
                }`}
              >
                {showTranslit ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
                <span>{mode === 'indian' ? 'Roman Urdu/Hindi' : 'Transliteration'}</span>
              </button>
              <button
                type="button"
                onClick={() => setShowUrdu((v) => !v)}
                className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 ${
                  showUrdu
                    ? 'border-[#2DD4BF]/50 bg-[#2DD4BF]/15 text-[#2DD4BF]'
                    : 'border-white/10 text-[#F7F3E9]/60'
                }`}
              >
                {showUrdu ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
                <span>Urdu Script</span>
              </button>
              <button
                type="button"
                onClick={() => setShowEnglish((v) => !v)}
                className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 ${
                  showEnglish
                    ? 'border-[#D4AF37]/50 bg-[#D4AF37]/15 text-[#F7F3E9]'
                    : 'border-white/10 text-[#F7F3E9]/60'
                }`}
              >
                {showEnglish ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
                <span>Sahih English</span>
              </button>
            </div>
          </div>

          <div className="space-y-2.5 text-sm">
            {showTranslit && (
              <div className="rounded-xl border border-[#D4AF37]/20 bg-[#08121E]/60 px-4 py-2.5">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[#FBBF24]">
                  {mode === 'indian' ? 'Roman Urdu / Hindi Phonetic Guide' : 'Academic Transliteration'}
                </span>
                <p className="mt-0.5 text-[#F7F3E9]/90">
                  {mode === 'indian' ? ayah?.romanUrdu || ayah?.transliteration : ayah?.transliteration}
                </p>
              </div>
            )}

            {showUrdu && ayah?.urdu && (
              <div className="rounded-xl border border-[#2DD4BF]/25 bg-[#08121E]/65 px-4 py-3 text-right">
                <span className="block text-left text-[10px] font-semibold uppercase tracking-wider text-[#2DD4BF]">
                  Urdu Translation (Maulana Fateh Muhammad Jalandhry)
                </span>
                <p className="mt-1 font-arabic text-xl leading-loose text-[#F7F3E9]" dir="rtl" lang="ur">
                  {ayah.urdu}
                </p>
              </div>
            )}

            {showEnglish && (
              <div className="rounded-xl border border-[#D4AF37]/20 bg-[#08121E]/60 px-4 py-2.5">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[#D4AF37]">
                  English Meaning (Sahih International)
                </span>
                <p className="mt-0.5 leading-relaxed text-[#F7F3E9]/90">{ayah?.english}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
