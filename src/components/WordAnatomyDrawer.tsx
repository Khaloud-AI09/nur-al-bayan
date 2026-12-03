import React from 'react';
import { AlertTriangle, BookOpenCheck, Sparkles, X } from 'lucide-react';
import { PedagogyMode, TajweedCategory, WordMetadata } from '../types/quran';
import { analyzeArabicWord, detectWordTajweed, TAJWEED_META } from '../utils/arabicAnalysis';

interface WordAnatomyDrawerProps {
  word: string | null;
  metadata?: WordMetadata;
  mode: PedagogyMode;
  onClose: () => void;
  onAskTutorAboutWord: (word: string) => void;
}

const RULE_COLOR_MAP: Record<TajweedCategory, string> = {
  qalqalah: 'border-amber-400/50 bg-amber-500/15 text-amber-200',
  ghunnah: 'border-emerald-400/50 bg-emerald-500/15 text-emerald-200',
  madd: 'border-cyan-400/50 bg-cyan-500/15 text-cyan-200',
  tafkheem: 'border-orange-400/50 bg-orange-500/15 text-orange-200',
  throat: 'border-purple-400/50 bg-purple-500/15 text-purple-200',
  idgham: 'border-teal-400/50 bg-teal-500/15 text-teal-200',
  ikhfa: 'border-pink-400/50 bg-pink-500/15 text-pink-200',
};

export const WordAnatomyDrawer: React.FC<WordAnatomyDrawerProps> = ({
  word,
  metadata,
  mode,
  onClose,
  onAskTutorAboutWord,
}) => {
  if (!word) return null;

  const letters = analyzeArabicWord(word);
  const rules = metadata?.tajweedRules?.length ? metadata.tajweedRules : detectWordTajweed(word);
  const commonMistake =
    mode === 'indian' ? metadata?.commonMistakeIndian : metadata?.commonMistakeArab;

  const autoMistake =
    commonMistake ||
    (letters.some((l) => l.isThroatLetter)
      ? mode === 'indian'
        ? 'Contains a throat (Halaqi) letter—avoid softening it into a regular Urdu/Hindi sound.'
        : 'Contains Huruf al-Halq—maintain precise pharyngeal or uvular articulation.'
      : letters.some((l) => l.isHeavyLetter)
        ? mode === 'indian'
          ? 'Keep the Mota Harf (heavy letter) full-mouthed without making neighboring light letters heavy.'
          : 'Apply Isti‘laa on heavy letters while preserving Tarqeeq on adjacent light consonants.'
        : mode === 'indian'
          ? 'Keep Zabar, Zer, and Pesh crisp and short unless followed by Madd or Khada Zabar.'
          : 'Maintain balanced 1-harakah short vowels and clean Sukoon transitions.');

  return (
    <div className="fixed inset-0 z-40 flex items-end justify-center bg-black/60 backdrop-blur-sm sm:items-center sm:p-4">
      <div className="tazhib-card relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-t-2xl p-5 sm:rounded-2xl sm:p-6">
        <div className="flex items-start justify-between gap-4 border-b border-[#D4AF37]/25 pb-4">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-widest text-[#2DD4BF]">
              {mode === 'indian' ? 'Noorani Qaida Word Anatomy' : 'Classical Makharij & Sarf Anatomy'}
            </span>
            <div className="mt-1 flex flex-wrap items-center gap-4">
              <span className="font-arabic-uthmani text-4xl text-[#F7F3E9]" dir="rtl" lang="ar">
                {word}
              </span>
              {metadata && (
                <div className="text-sm">
                  <p className="font-semibold text-[#FBBF24]">
                    {mode === 'indian' ? metadata.romanUrdu || metadata.transliteration : metadata.transliteration}
                  </p>
                  <p className="text-[#F7F3E9]/85">{metadata.englishMeaning}</p>
                  <p className="font-arabic text-sm text-[#2DD4BF]" dir="rtl" lang="ur">
                    {metadata.urduMeaning}
                  </p>
                </div>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-[#D4AF37]/30 p-1.5 text-[#F7F3E9]/70 transition hover:border-[#D4AF37] hover:text-[#F7F3E9]"
            aria-label="Close Word Anatomy Drawer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Root & Meaning pill */}
        {metadata?.root && (
          <div className="mt-4 flex flex-wrap items-center gap-2 rounded-xl border border-[#2DD4BF]/25 bg-[#0B1F1A]/70 px-3.5 py-2.5 text-xs">
            <BookOpenCheck className="h-4 w-4 text-[#2DD4BF]" />
            <span className="font-semibold text-[#2DD4BF]">3-Letter Root:</span>
            <span className="font-arabic text-base text-[#F7F3E9]" dir="rtl" lang="ar">
              {metadata.root}
            </span>
            {metadata.rootMeaning && (
              <span className="text-[#F7F3E9]/80">— {metadata.rootMeaning}</span>
            )}
          </div>
        )}

        {/* Tajweed Rule Badges */}
        <div className="mt-4">
          <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
            Detected Tajweed & Harakat Rules
          </h4>
          {rules.length > 0 ? (
            <div className="space-y-2">
              {rules.map((r) => {
                const tag = TAJWEED_META[r];
                return (
                  <div
                    key={r}
                    className={`rounded-xl border px-3 py-2 text-xs ${RULE_COLOR_MAP[r]}`}
                  >
                    <p className="font-semibold">
                      {mode === 'indian' ? tag.indianLabel : tag.arabLabel}
                    </p>
                    <p className="mt-0.5 opacity-90">
                      {mode === 'indian' ? tag.indianTip : tag.arabTip}
                    </p>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="rounded-xl border border-[#D4AF37]/20 bg-[#08121E]/60 px-3 py-2 text-xs text-[#F7F3E9]/75">
              Clean vowel clarity — no special elongation or nasalization rule required on this word.
            </p>
          )}
        </div>

        {/* Common Mistake Alert */}
        <div className="mt-4 rounded-xl border border-[#FBBF24]/40 bg-[#FBBF24]/10 p-3.5 text-xs">
          <div className="flex items-center gap-2 font-semibold text-[#FBBF24]">
            <AlertTriangle className="h-4 w-4" />
            <span>
              {mode === 'indian'
                ? 'Common Mistake Alert (South Asian Learners)'
                : 'Precision Alert (Classical Qari Standard)'}
            </span>
          </div>
          <p className="mt-1 leading-relaxed text-[#F7F3E9]/90">{autoMistake}</p>
        </div>

        {/* Letter-by-letter decomposition */}
        <div className="mt-5">
          <h4 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
            Letter-by-Letter Decomposition (Right → Left)
          </h4>
          <div className="grid gap-2 sm:grid-cols-2" dir="rtl">
            {letters.map((item, idx) => (
              <div
                key={`${item.letter}-${idx}`}
                dir="ltr"
                className="flex items-start gap-3 rounded-xl border border-[#D4AF37]/25 bg-[#08121E]/75 p-3"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#D4AF37]/40 bg-[#0B1F1A] font-arabic-uthmani text-2xl text-[#FBBF24]">
                  {item.letter}
                  {item.diacritics.join('')}
                </div>
                <div className="min-w-0 flex-1 text-xs">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="font-semibold text-[#F7F3E9]">{item.letterName}</span>
                    {item.isThroatLetter && (
                      <span className="rounded bg-purple-500/20 px-1.5 py-0.5 text-[10px] text-purple-200">
                        Throat
                      </span>
                    )}
                    {item.isHeavyLetter && (
                      <span className="rounded bg-orange-500/20 px-1.5 py-0.5 text-[10px] text-orange-200">
                        {mode === 'indian' ? 'Mota' : 'Tafkheem'}
                      </span>
                    )}
                    {item.isQalqalahLetter && item.hasSukoon && (
                      <span className="rounded bg-amber-500/20 px-1.5 py-0.5 text-[10px] text-amber-200">
                        Qalqalah
                      </span>
                    )}
                  </div>
                  <p className="mt-1 font-medium text-[#2DD4BF]">
                    {mode === 'indian' ? item.indianLabels.join(' • ') : item.arabLabels.join(' • ')}
                  </p>
                  <p className="mt-1 text-[11px] leading-snug text-[#F7F3E9]/70">
                    {mode === 'indian' ? item.makhrajIndian : item.makhrajArab}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-end gap-2 border-t border-[#D4AF37]/20 pt-4">
          <button
            type="button"
            onClick={() => {
              onAskTutorAboutWord(word);
              onClose();
            }}
            className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#FBBF24] px-4 py-2 text-xs font-bold text-[#08121E] transition hover:brightness-110"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Ask AI {mode === 'indian' ? 'Ustadh' : 'Qari'} about "{word}"</span>
          </button>
        </div>
      </div>
    </div>
  );
};
