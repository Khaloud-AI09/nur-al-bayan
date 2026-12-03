import React from 'react';
import { BookOpen, Compass, KeyRound, MessageSquareText, Sparkles } from 'lucide-react';
import { PedagogyMode } from '../types/quran';

interface HeaderProps {
  mode: PedagogyMode;
  onModeChange: (mode: PedagogyMode) => void;
  onOpenTutor: () => void;
  onOpenRoots: () => void;
  onOpenApiKeyModal: () => void;
  hasApiKey: boolean;
  activeTab: 'study' | 'hifz' | 'journal';
  onTabChange: (tab: 'study' | 'hifz' | 'journal') => void;
}

export const Header: React.FC<HeaderProps> = ({
  mode,
  onModeChange,
  onOpenTutor,
  onOpenRoots,
  onOpenApiKeyModal,
  hasApiKey,
  activeTab,
  onTabChange,
}) => {
  return (
    <header className="no-print sticky top-0 z-30 border-b border-[#D4AF37]/25 bg-[#08121E]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 lg:flex-row lg:items-center lg:justify-between lg:px-6">
        {/* Brand Identity */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4AF37]/50 bg-gradient-to-br from-[#0B1F1A] to-[#101E2C] shadow-lg shadow-[#D4AF37]/10">
              <Sparkles className="h-5 w-5 text-[#D4AF37]" />
              <span className="absolute -bottom-1 -right-1 rounded-full bg-[#2DD4BF] px-1 text-[9px] font-bold text-[#08121E]">
                AI
              </span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-editorial text-2xl font-bold tracking-wide text-[#F7F3E9]">
                  Nur Al-Bayan
                </h1>
                <span className="font-arabic-uthmani text-lg text-[#D4AF37]" dir="rtl" lang="ar">
                  نور البيان
                </span>
              </div>
              <p className="text-xs text-[#F7F3E9]/65">
                A Tutor for Every Learner • Dual Cultural Quranic Pedagogy
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenApiKeyModal}
            className="flex items-center gap-1.5 rounded-lg border border-[#D4AF37]/30 bg-[#101E2C] px-2.5 py-1.5 text-xs font-medium text-[#F7F3E9]/85 transition hover:border-[#D4AF37] lg:hidden"
            title="Configure Gemini API Key"
          >
            <KeyRound className={`h-3.5 w-3.5 ${hasApiKey ? 'text-[#2DD4BF]' : 'text-[#D4AF37]'}`} />
            <span>{hasApiKey ? 'Gemini Live' : 'API Key'}</span>
          </button>
        </div>

        {/* Prominent Dual Cultural Pedagogy Switcher */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between lg:justify-end lg:gap-3">
          <div
            className="inline-flex rounded-xl border border-[#D4AF37]/40 bg-[#0B1F1A]/90 p-1 shadow-inner"
            role="group"
            aria-label="Cultural Pedagogy Switcher"
          >
            <button
              type="button"
              onClick={() => onModeChange('indian')}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                mode === 'indian'
                  ? 'bg-gradient-to-r from-[#D4AF37] to-[#FBBF24] text-[#08121E] shadow-md'
                  : 'text-[#F7F3E9]/75 hover:text-[#F7F3E9]'
              }`}
            >
              <span>🕌</span>
              <span>Indian Ustadh</span>
              <span className="hidden opacity-80 xl:inline">(Zabar • Zer • Pesh)</span>
            </button>
            <button
              type="button"
              onClick={() => onModeChange('arab')}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                mode === 'arab'
                  ? 'bg-gradient-to-r from-[#2DD4BF] to-[#14B8A6] text-[#08121E] shadow-md'
                  : 'text-[#F7F3E9]/75 hover:text-[#F7F3E9]'
              }`}
            >
              <span>🌙</span>
              <span>Arab Qari</span>
              <span className="hidden opacity-80 xl:inline">(Fathah • Kasrah • Dammah)</span>
            </button>
          </div>

          {/* Primary Module Navigation + Action Drawers */}
          <div className="flex flex-wrap items-center gap-1.5">
            <nav className="flex rounded-xl border border-[#D4AF37]/25 bg-[#101E2C]/80 p-1">
              {(
                [
                  { id: 'study', label: 'Study & Recite' },
                  { id: 'hifz', label: 'Hifz & Mastery' },
                  { id: 'journal', label: 'Tadabbur' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onTabChange(tab.id)}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition ${
                    activeTab === tab.id
                      ? 'bg-[#D4AF37]/20 text-[#FBBF24] ring-1 ring-[#D4AF37]/50'
                      : 'text-[#F7F3E9]/70 hover:text-[#F7F3E9]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>

            <button
              type="button"
              onClick={onOpenRoots}
              className="flex items-center gap-1.5 rounded-xl border border-[#D4AF37]/30 bg-[#101E2C]/90 px-3 py-2 text-xs font-medium text-[#F7F3E9] transition hover:border-[#2DD4BF]/70 hover:text-[#2DD4BF]"
              title="Open Arabic Root Explorer"
            >
              <Compass className="h-3.5 w-3.5 text-[#2DD4BF]" />
              <span>Roots</span>
            </button>

            <button
              type="button"
              onClick={onOpenTutor}
              className="flex items-center gap-1.5 rounded-xl border border-[#D4AF37]/50 bg-gradient-to-r from-[#D4AF37]/20 to-[#2DD4BF]/15 px-3 py-2 text-xs font-semibold text-[#FBBF24] transition hover:border-[#D4AF37] hover:bg-[#D4AF37]/30"
            >
              <MessageSquareText className="h-3.5 w-3.5" />
              <span>AI {mode === 'indian' ? 'Ustadh' : 'Qari'}</span>
            </button>

            <button
              type="button"
              onClick={onOpenApiKeyModal}
              className="hidden items-center gap-1.5 rounded-xl border border-[#D4AF37]/30 bg-[#101E2C]/90 px-2.5 py-2 text-xs font-medium text-[#F7F3E9]/85 transition hover:border-[#D4AF37] lg:flex"
              title="Configure Gemini API Key"
            >
              <KeyRound className={`h-3.5 w-3.5 ${hasApiKey ? 'text-[#2DD4BF]' : 'text-[#D4AF37]'}`} />
              <span>{hasApiKey ? 'Gemini Live' : 'API Key'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Sub-banner showing active pedagogy dialect terminology live */}
      <div className="border-t border-[#D4AF37]/15 bg-[#0B1F1A]/60 px-4 py-1.5 text-[11px] text-[#F7F3E9]/80">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <BookOpen className="h-3.5 w-3.5 text-[#D4AF37]" />
            {mode === 'indian' ? (
              <span>
                <strong className="text-[#FBBF24]">Noorani Qaida & Urdu-Hindi Mode:</strong>{' '}
                Zabar (ـَ) • Zer (ـِ) • Pesh (ـُ) • Jazm (ـْ) • Tashdeed (ـّ) • Khada Zabar (ـٰ) • Mota Harf contrast
              </span>
            ) : (
              <span>
                <strong className="text-[#2DD4BF]">Classical Arab Tajweed Mode:</strong>{' '}
                Fathah (ـَ) • Kasrah (ـِ) • Dammah (ـُ) • Sukoon (ـْ) • Shaddah (ـّ) • Alif Khanjariyyah (ـٰ) • Makharij & Roots
              </span>
            )}
          </div>
          <span className="text-[10px] uppercase tracking-wider text-[#D4AF37]/80">
            Real Human Qari Audio • Verified Uthmani Text
          </span>
        </div>
      </div>
    </header>
  );
};
