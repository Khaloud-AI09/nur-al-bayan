import React, { useMemo, useState } from 'react';
import { BookHeart, Download, Printer, Search, Sparkles, Trash2 } from 'lucide-react';
import { AyahData, SurahSummary, TadabburEntry } from '../types/quran';

interface TadabburJournalProps {
  surah: SurahSummary;
  ayah: AyahData;
  entries: TadabburEntry[];
  onAddEntry: (entry: TadabburEntry) => void;
  onDeleteEntry: (id: string) => void;
}

const REFLECTION_TAGS = ['Gratitude', 'Patience', 'Tawakkul', 'Guidance'] as const;

export const TadabburJournal: React.FC<TadabburJournalProps> = ({
  surah,
  ayah,
  entries,
  onAddEntry,
  onDeleteEntry,
}) => {
  const [reflection, setReflection] = useState('');
  const [actionHabit, setActionHabit] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>(['Guidance']);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterSurah, setFilterSurah] = useState<number | 'all'>('all');

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reflection.trim()) return;

    const newEntry: TadabburEntry = {
      id: `tad-${Date.now()}`,
      surahNumber: surah.number,
      surahName: surah.englishName,
      ayahNumber: ayah.numberInSurah,
      ayahArabic: ayah.arabic,
      reflection: reflection.trim(),
      actionHabit: actionHabit.trim(),
      tags: selectedTags.length ? selectedTags : ['Guidance'],
      createdAt: new Date().toISOString(),
    };

    onAddEntry(newEntry);
    setReflection('');
    setActionHabit('');
  };

  const filteredEntries = useMemo(() => {
    return entries.filter((item) => {
      if (filterSurah !== 'all' && item.surahNumber !== filterSurah) return false;
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return (
        item.surahName.toLowerCase().includes(q) ||
        item.reflection.toLowerCase().includes(q) ||
        item.actionHabit.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [entries, filterSurah, searchQuery]);

  const handleExportMarkdown = () => {
    const lines = [
      '# Nur Al-Bayan — Tadabbur & Gratitude Journal',
      `Exported: ${new Date().toLocaleDateString()}`,
      '',
      ...filteredEntries.map(
        (entry) => `## ${entry.surahName} (${entry.surahNumber}:${entry.ayahNumber})
> ${entry.ayahArabic}

- **Tags:** ${entry.tags.join(', ')}
- **Reflection:** ${entry.reflection}
- **Actionable Habit / Dua:** ${entry.actionHabit || '—'}
- **Recorded:** ${new Date(entry.createdAt).toLocaleString()}
`
      ),
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nur-al-bayan-tadabbur-${new Date().toISOString().slice(0, 10)}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Left: Compose Reflection */}
      <form onSubmit={handleSave} className="tazhib-card-emerald no-print rounded-2xl p-5 sm:p-6 lg:col-span-5">
        <div className="flex items-center gap-2 border-b border-[#D4AF37]/25 pb-3">
          <BookHeart className="h-5 w-5 text-[#D4AF37]" />
          <div>
            <h3 className="font-editorial text-2xl font-bold text-[#F7F3E9]">
              Tadabbur & Gratitude Journal
            </h3>
            <p className="text-xs text-[#2DD4BF]">
              Linked to {surah.englishName} ({surah.number}:{ayah.numberInSurah})
            </p>
          </div>
        </div>

        <div className="mt-3 rounded-xl border border-[#D4AF37]/25 bg-[#08121E]/75 p-3 text-right">
          <p className="font-arabic-uthmani text-xl text-[#FBBF24]" dir="rtl" lang="ar">
            {ayah.arabic}
          </p>
        </div>

        <div className="mt-4 space-y-3">
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#D4AF37]">
              What message from this Ayah speaks to your life today?
            </label>
            <textarea
              required
              rows={4}
              value={reflection}
              onChange={(e) => setReflection(e.target.value)}
              placeholder="Write your personal reflection or gratitude note..."
              className="w-full rounded-xl border border-[#D4AF37]/30 bg-[#08121E]/85 p-3 text-xs text-[#F7F3E9] placeholder:text-[#F7F3E9]/45 focus:border-[#D4AF37] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#2DD4BF]">
              Actionable Habit or Dua
            </label>
            <input
              type="text"
              value={actionHabit}
              onChange={(e) => setActionHabit(e.target.value)}
              placeholder="e.g., Say Alhamdulillah consciously 3 times after Fajr..."
              className="w-full rounded-xl border border-[#D4AF37]/30 bg-[#08121E]/85 px-3 py-2 text-xs text-[#F7F3E9] placeholder:text-[#F7F3E9]/45 focus:border-[#D4AF37] focus:outline-none"
            />
          </div>

          <div>
            <span className="mb-1.5 block text-xs font-semibold text-[#F7F3E9]/80">
              Reflection Tags
            </span>
            <div className="flex flex-wrap gap-1.5">
              {REFLECTION_TAGS.map((tag) => {
                const active = selectedTags.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleTag(tag)}
                    className={`rounded-full border px-3 py-1 text-[11px] font-medium transition ${
                      active
                        ? 'border-[#D4AF37] bg-[#D4AF37]/25 text-[#FBBF24]'
                        : 'border-[#D4AF37]/25 bg-[#08121E]/75 text-[#F7F3E9]/70'
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#FBBF24] py-2.5 text-xs font-bold text-[#08121E] transition hover:brightness-110"
          >
            <Sparkles className="h-4 w-4" />
            <span>Save Reflection to Journal</span>
          </button>
        </div>
      </form>

      {/* Right: Saved Journal Entries & Export */}
      <div className="tazhib-card rounded-2xl p-5 sm:p-6 lg:col-span-7">
        <div className="no-print flex flex-wrap items-center justify-between gap-2 border-b border-[#D4AF37]/20 pb-3">
          <h4 className="font-editorial text-xl font-bold text-[#F7F3E9]">
            Saved Reflections ({filteredEntries.length})
          </h4>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={filteredEntries.length === 0}
              onClick={handleExportMarkdown}
              className="flex items-center gap-1.5 rounded-xl border border-[#2DD4BF]/40 bg-[#2DD4BF]/15 px-3 py-1.5 text-xs font-semibold text-[#2DD4BF] hover:bg-[#2DD4BF]/25 disabled:opacity-40"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Export Markdown</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="flex items-center gap-1.5 rounded-xl border border-[#D4AF37]/35 bg-[#D4AF37]/15 px-3 py-1.5 text-xs font-semibold text-[#FBBF24] hover:bg-[#D4AF37]/25"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print Card</span>
            </button>
          </div>
        </div>

        {/* Search & Filter */}
        <div className="no-print mt-3 flex flex-wrap gap-2">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#D4AF37]/70" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search reflections, tags, habits..."
              className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#08121E]/85 py-1.5 pl-8 pr-3 text-xs text-[#F7F3E9] focus:border-[#D4AF37] focus:outline-none"
            />
          </div>
          <select
            aria-label="Filter journal by Surah"
            value={filterSurah}
            onChange={(e) =>
              setFilterSurah(e.target.value === 'all' ? 'all' : Number(e.target.value))
            }
            className="rounded-xl border border-[#D4AF37]/25 bg-[#08121E]/85 px-3 py-1.5 text-xs text-[#F7F3E9]"
          >
            <option value="all">All Surahs</option>
            <option value={surah.number}>Current: {surah.englishName}</option>
          </select>
        </div>

        {/* Entries List */}
        <div className="mt-4 max-h-[460px] space-y-3 overflow-y-auto pr-1">
          {filteredEntries.length === 0 ? (
            <div className="rounded-xl border border-[#D4AF37]/20 bg-[#08121E]/60 p-6 text-center text-xs text-[#F7F3E9]/65">
              No reflections recorded yet for this filter. Write your first Tadabbur reflection on
              the left!
            </div>
          ) : (
            filteredEntries.map((entry) => (
              <article
                key={entry.id}
                className="rounded-xl border border-[#D4AF37]/30 bg-[#08121E]/80 p-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-xs font-bold text-[#FBBF24]">
                      {entry.surahName} ({entry.surahNumber}:{entry.ayahNumber})
                    </span>
                    <span className="ml-2 text-[10px] text-[#F7F3E9]/50">
                      {new Date(entry.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDeleteEntry(entry.id)}
                    className="no-print rounded-lg p-1 text-[#F7F3E9]/45 hover:bg-rose-500/15 hover:text-rose-300"
                    title="Delete entry"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>

                <p className="mt-1.5 font-arabic-uthmani text-right text-lg text-[#D4AF37]" dir="rtl" lang="ar">
                  {entry.ayahArabic}
                </p>

                <p className="mt-2 text-xs leading-relaxed text-[#F7F3E9]/90">{entry.reflection}</p>

                {entry.actionHabit && (
                  <p className="mt-2 rounded-lg border border-[#2DD4BF]/25 bg-[#0B1F1A]/75 px-3 py-1.5 text-[11px] text-[#2DD4BF]">
                    <strong>Action / Dua:</strong> {entry.actionHabit}
                  </p>
                )}

                <div className="mt-2 flex flex-wrap gap-1.5">
                  {entry.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-[#D4AF37]/15 px-2 py-0.5 text-[10px] font-medium text-[#FBBF24]"
                    >
                      #{t}
                    </span>
                  ))}
                </div>
              </article>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
