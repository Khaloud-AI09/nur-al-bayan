import React, { useState } from 'react';
import { Award, CheckCircle2, EyeOff, RotateCcw, TrendingUp, XCircle } from 'lucide-react';
import { getQuizForSurah } from '../data/rootsAndQuizzes';
import { LearningProgress, PedagogyMode, SurahDetail } from '../types/quran';

interface HifzStudioProps {
  currentSurah: SurahDetail;
  mode: PedagogyMode;
  maskPercent: number;
  onMaskPercentChange: (pct: number) => void;
  progress: LearningProgress;
  onQuizCompleted: (scoreGain: number) => void;
  onResetProgress: () => void;
}

const MASK_LEVELS = [0, 25, 50, 75, 100];

export const HifzStudio: React.FC<HifzStudioProps> = ({
  currentSurah,
  mode,
  maskPercent,
  onMaskPercentChange,
  progress,
  onQuizCompleted,
  onResetProgress,
}) => {
  const questions = getQuizForSurah(currentSurah.number);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  React.useEffect(() => {
    setSelectedAnswers({});
    setSubmitted(false);
  }, [currentSurah.number]);

  const correctCount = questions.filter((q) => selectedAnswers[q.id] === q.correctOptionId).length;

  const handleSubmitQuiz = () => {
    setSubmitted(true);
    const pct = Math.round((correctCount / questions.length) * 100);
    onQuizCompleted(pct);
  };

  const avgRecitation =
    progress.recitationScores.length > 0
      ? Math.round(
          progress.recitationScores.reduce((a, b) => a + b, 0) / progress.recitationScores.length
        )
      : 0;

  const gainDelta = Math.max(0, progress.postScore - progress.baselineScore);

  return (
    <div className="space-y-6">
      {/* Live Learning Evidence Dashboard (Hackathon Judging Metric) */}
      <div className="tazhib-card-emerald rounded-2xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D4AF37]/25 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#2DD4BF]/40 bg-[#2DD4BF]/15">
              <TrendingUp className="h-5 w-5 text-[#2DD4BF]" />
            </div>
            <div>
              <h3 className="font-editorial text-2xl font-bold text-[#F7F3E9]">
                Live Learning Evidence Dashboard
              </h3>
              <p className="text-xs text-[#F7F3E9]/70">
                Measurable Pre-Session Baseline vs. Post-Session Mastery Score (persisted locally)
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onResetProgress}
            className="flex items-center gap-1.5 rounded-xl border border-[#D4AF37]/30 px-3 py-1.5 text-xs text-[#F7F3E9]/80 hover:border-[#D4AF37]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Baseline</span>
          </button>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-[#D4AF37]/25 bg-[#08121E]/80 p-4">
            <span className="text-[11px] uppercase tracking-wider text-[#F7F3E9]/60">
              Pre-Session Baseline
            </span>
            <p className="mt-1 text-3xl font-bold text-[#F7F3E9]">{progress.baselineScore}%</p>
            <p className="mt-1 text-[11px] text-[#F7F3E9]/65">Initial diagnostic benchmark</p>
          </div>

          <div className="rounded-xl border border-[#2DD4BF]/40 bg-[#08121E]/80 p-4">
            <span className="text-[11px] uppercase tracking-wider text-[#2DD4BF]">
              Post-Session Mastery
            </span>
            <div className="mt-1 flex items-baseline gap-2">
              <p className="text-3xl font-bold text-[#2DD4BF]">{progress.postScore}%</p>
              <span className="rounded-full bg-[#2DD4BF]/20 px-2 py-0.5 text-xs font-bold text-[#2DD4BF]">
                +{gainDelta}% gain
              </span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#D4AF37] to-[#2DD4BF] transition-all duration-500"
                style={{ width: `${Math.min(100, progress.postScore)}%` }}
              />
            </div>
          </div>

          <div className="rounded-xl border border-[#D4AF37]/25 bg-[#08121E]/80 p-4">
            <span className="text-[11px] uppercase tracking-wider text-[#FBBF24]">
              Verses & Quizzes
            </span>
            <p className="mt-1 text-3xl font-bold text-[#FBBF24]">
              {progress.ayahsPracticed.length}
            </p>
            <p className="mt-1 text-[11px] text-[#F7F3E9]/65">
              Ayahs studied • {progress.quizzesCompleted} quizzes done
            </p>
          </div>

          <div className="rounded-xl border border-[#D4AF37]/25 bg-[#08121E]/80 p-4">
            <span className="text-[11px] uppercase tracking-wider text-[#D4AF37]">
              Mic Accuracy & Rules
            </span>
            <p className="mt-1 text-3xl font-bold text-[#F7F3E9]">
              {avgRecitation > 0 ? `${avgRecitation}%` : '—'}
            </p>
            <p className="mt-1 text-[11px] text-[#F7F3E9]/65">
              {progress.rulesMastered.length} Tajweed rules inspected
            </p>
          </div>
        </div>
      </div>

      {/* Progressive Masking Slider */}
      <div className="tazhib-card rounded-2xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <EyeOff className="h-4 w-4 text-[#FBBF24]" />
            <h3 className="font-editorial text-xl font-bold text-[#F7F3E9]">
              Hifz Active Recall — Progressive Word Masking
            </h3>
          </div>
          <span className="rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/15 px-3 py-1 text-xs font-bold text-[#FBBF24]">
            {maskPercent}% Masked
          </span>
        </div>
        <p className="mt-1.5 text-xs text-[#F7F3E9]/75">
          Hide words on the Ayah Study Canvas above and tap any shimmering gold capsule when you
          need a hint during memorization.
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          {MASK_LEVELS.map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => onMaskPercentChange(lvl)}
              className={`rounded-xl border px-4 py-2 text-xs font-bold transition ${
                maskPercent === lvl
                  ? 'border-[#D4AF37] bg-gradient-to-r from-[#D4AF37] to-[#FBBF24] text-[#08121E]'
                  : 'border-[#D4AF37]/30 bg-[#08121E]/80 text-[#F7F3E9]/80 hover:border-[#D4AF37]'
              }`}
            >
              {lvl === 0 ? '0% (Full Text)' : `${lvl}% Hidden`}
            </button>
          ))}
        </div>
      </div>

      {/* 3-Question Next-Phrase & Diacritic Mastery Mini-Quiz */}
      <div className="tazhib-card rounded-2xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D4AF37]/20 pb-3">
          <div className="flex items-center gap-2">
            <Award className="h-5 w-5 text-[#D4AF37]" />
            <h3 className="font-editorial text-xl font-bold text-[#F7F3E9]">
              {currentSurah.englishName} Mastery Check ({mode === 'indian' ? 'Zabar/Zer/Pesh & Hifz' : 'Tajweed & Hifz'})
            </h3>
          </div>
          {submitted && (
            <span className="rounded-full bg-[#2DD4BF]/20 px-3 py-1 text-xs font-bold text-[#2DD4BF]">
              Score: {correctCount} / {questions.length}
            </span>
          )}
        </div>

        <div className="mt-4 space-y-5">
          {questions.map((q, qIdx) => {
            const chosen = selectedAnswers[q.id];
            return (
              <div
                key={q.id}
                className="rounded-xl border border-[#D4AF37]/25 bg-[#08121E]/75 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#D4AF37]">Question {qIdx + 1}</span>
                  {q.arabicPrompt && (
                    <span
                      className="font-arabic-uthmani rounded-lg bg-[#0B1F1A] px-3 py-1 text-xl text-[#FBBF24]"
                      dir="rtl"
                      lang="ar"
                    >
                      {q.arabicPrompt}
                    </span>
                  )}
                </div>

                <p className="mt-2 text-sm font-medium text-[#F7F3E9]">
                  {mode === 'indian' ? q.questionIndian : q.questionArab}
                </p>

                <div className="mt-3 space-y-2">
                  {q.options.map((opt) => {
                    const isSelected = chosen === opt.id;
                    const isCorrect = opt.id === q.correctOptionId;
                    let borderStyle = 'border-[#D4AF37]/25 bg-[#101E2C]/70 hover:border-[#D4AF37]/60';
                    if (submitted) {
                      if (isCorrect) borderStyle = 'border-[#2DD4BF] bg-[#2DD4BF]/15 text-[#F7F3E9]';
                      else if (isSelected && !isCorrect) borderStyle = 'border-rose-400 bg-rose-500/15';
                    } else if (isSelected) {
                      borderStyle = 'border-[#D4AF37] bg-[#D4AF37]/20';
                    }

                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={submitted}
                        onClick={() =>
                          setSelectedAnswers((prev) => ({ ...prev, [q.id]: opt.id }))
                        }
                        className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs transition ${borderStyle}`}
                      >
                        <span>{mode === 'indian' ? opt.indianText : opt.arabText}</span>
                        {submitted && isCorrect && <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2DD4BF]" />}
                        {submitted && isSelected && !isCorrect && (
                          <XCircle className="h-4 w-4 shrink-0 text-rose-400" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {submitted && (
                  <p className="mt-2.5 rounded-lg bg-[#0B1F1A]/80 px-3 py-2 text-xs text-[#2DD4BF]">
                    {mode === 'indian' ? q.explanationIndian : q.explanationArab}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-end gap-3">
          {submitted ? (
            <button
              type="button"
              onClick={() => {
                setSelectedAnswers({});
                setSubmitted(false);
              }}
              className="rounded-xl border border-[#D4AF37]/40 px-4 py-2 text-xs font-semibold text-[#FBBF24] hover:bg-[#D4AF37]/15"
            >
              Retake Mastery Check
            </button>
          ) : (
            <button
              type="button"
              disabled={Object.keys(selectedAnswers).length < questions.length}
              onClick={handleSubmitQuiz}
              className="rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#FBBF24] px-5 py-2.5 text-xs font-bold text-[#08121E] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Submit & Update Mastery Score
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
