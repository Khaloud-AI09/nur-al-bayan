import React, { useState } from 'react';
import { KeyRound, ShieldCheck, X } from 'lucide-react';

interface ApiKeyModalProps {
  isOpen: boolean;
  currentKey: string;
  onSave: (key: string) => void;
  onClose: () => void;
}

export const ApiKeyModal: React.FC<ApiKeyModalProps> = ({
  isOpen,
  currentKey,
  onSave,
  onClose,
}) => {
  const [draft, setDraft] = useState(currentKey);

  React.useEffect(() => {
    setDraft(currentKey);
  }, [currentKey, isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
      <div className="tazhib-card w-full max-w-md rounded-2xl p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#D4AF37]/40 bg-[#D4AF37]/15">
              <KeyRound className="h-4 w-4 text-[#FBBF24]" />
            </div>
            <div>
              <h3 className="font-editorial text-xl font-bold text-[#F7F3E9]">
                Gemini 2.5 Flash Key (Optional)
              </h3>
              <p className="text-[11px] text-[#F7F3E9]/65">
                Stored only in your browser session / localStorage
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-[#F7F3E9]/65 hover:text-[#F7F3E9]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-[#F7F3E9]/80">
          Paste a Google Gemini API key to enable live generative AI Ustadh/Qari tutoring powered
          by <code className="text-[#2DD4BF]">gemini-2.5-flash</code>. Even without a key,
          Nur Al-Bayan works 100% reliably using its built-in pedagogy analysis engine.
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSave(draft.trim());
            onClose();
          }}
          className="mt-4 space-y-3"
        >
          <input
            type="password"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="AIza..."
            className="w-full rounded-xl border border-[#D4AF37]/35 bg-[#08121E] px-3 py-2.5 text-xs text-[#F7F3E9] placeholder:text-[#F7F3E9]/40 focus:border-[#D4AF37] focus:outline-none"
          />

          <div className="flex items-center gap-2 text-[11px] text-[#2DD4BF]">
            <ShieldCheck className="h-4 w-4 shrink-0" />
            <span>Never sent anywhere except directly to Google Gemini API from your browser.</span>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            {currentKey && (
              <button
                type="button"
                onClick={() => {
                  onSave('');
                  onClose();
                }}
                className="rounded-xl border border-rose-400/40 px-3 py-2 text-xs text-rose-300 hover:bg-rose-500/15"
              >
                Clear Key
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[#D4AF37]/30 px-3 py-2 text-xs text-[#F7F3E9]/80"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#FBBF24] px-4 py-2 text-xs font-bold text-[#08121E]"
            >
              Save Key
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
