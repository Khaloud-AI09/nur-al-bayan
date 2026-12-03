import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Compass, Search, X } from 'lucide-react';
import { QURANIC_ROOTS } from '../data/rootsAndQuizzes';

interface RootExplorerDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onJumpToSurah: (surahNumber: number) => void;
}

export const RootExplorerDrawer: React.FC<RootExplorerDrawerProps> = ({
  isOpen,
  onClose,
  onJumpToSurah,
}) => {
  const [query, setQuery] = useState('');

  const filteredRoots = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return QURANIC_ROOTS;
    return QURANIC_ROOTS.filter(
      (r) =>
        r.root.includes(q) ||
        r.translit.toLowerCase().includes(q) ||
        r.coreMeaning.toLowerCase().includes(q) ||
        r.urduGloss.includes(q)
    );
  }, [query]);

  if (!isOpen) return null;

  return (
    <aside
      className="fixed inset-y-0 left-0 z-50 flex w-full max-w-md flex-col border-r border-[#D4AF37]/35 bg-[#08121E]/95 shadow-2xl backdrop-blur-xl"
      aria-label="Quranic Arabic Root Explorer"
    >
      <div className="flex items-center justify-between border-b border-[#D4AF37]/25 bg-[#0B1F1A]/85 px-5 py-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#2DD4BF]/40 bg-[#2DD4BF]/15">
            <Compass className="h-4 w-4 text-[#2DD4BF]" />
          </div>
          <div>
            <h3 className="font-editorial text-xl font-bold text-[#F7F3E9]">
              Arabic Root Explorer
            </h3>
            <p className="text-[11px] text-[#F7F3E9]/65">
              3-letter Trilateral Roots & Quranic Occurrences
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg border border-[#D4AF37]/30 p-1.5 text-[#F7F3E9]/70 hover:text-[#F7F3E9]"
          aria-label="Close Root Explorer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="border-b border-[#D4AF37]/15 p-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#D4AF37]/70" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search root (e.g. R-H-M, mercy, علم)..."
            className="w-full rounded-xl border border-[#D4AF37]/30 bg-[#101E2C] py-2 pl-8 pr-3 text-xs text-[#F7F3E9] placeholder:text-[#F7F3E9]/45 focus:border-[#D4AF37] focus:outline-none"
          />
        </div>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto p-4">
        {filteredRoots.map((entry) => (
          <div
            key={entry.root}
            className="rounded-2xl border border-[#D4AF37]/25 bg-[#101E2C]/80 p-4"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span
                  className="rounded-lg border border-[#D4AF37]/40 bg-[#0B1F1A] px-2.5 py-1 font-arabic-uthmani text-xl text-[#FBBF24]"
                  dir="rtl"
                  lang="ar"
                >
                  {entry.root}
                </span>
                <div>
                  <p className="text-xs font-bold text-[#2DD4BF]">{entry.translit}</p>
                  <p className="text-[10px] text-[#F7F3E9]/60">{entry.occurrencesApprox}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  onJumpToSurah(entry.surahRef);
                  onClose();
                }}
                className="flex items-center gap-1 rounded-lg border border-[#D4AF37]/30 px-2 py-1 text-[10px] font-semibold text-[#FBBF24] hover:border-[#D4AF37]"
              >
                <span>Surah {entry.surahRef}</span>
                <ArrowUpRight className="h-3 w-3" />
              </button>
            </div>

            <p className="mt-2 text-xs text-[#F7F3E9]/90">{entry.coreMeaning}</p>
            <p className="mt-0.5 text-right font-arabic text-sm text-[#2DD4BF]" dir="rtl" lang="ur">
              {entry.urduGloss}
            </p>

            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {entry.derivatives.map((d) => (
                <span
                  key={d.arabic}
                  className="rounded-lg border border-[#D4AF37]/20 bg-[#08121E]/75 px-2 py-1 text-[11px]"
                >
                  <span className="font-arabic-uthmani text-base text-[#F7F3E9]" dir="rtl" lang="ar">
                    {d.arabic}
                  </span>{' '}
                  <span className="text-[#F7F3E9]/65">— {d.meaning}</span>
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
};
