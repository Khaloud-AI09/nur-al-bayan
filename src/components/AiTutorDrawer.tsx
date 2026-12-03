import React, { useEffect, useRef, useState } from 'react';
import { Bot, KeyRound, Send, Sparkles, User, X } from 'lucide-react';
import { askAiTutor } from '../services/aiTutor';
import { AyahData, ChatMessage, PedagogyMode, SurahSummary } from '../types/quran';

interface AiTutorDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  mode: PedagogyMode;
  surah: SurahSummary;
  ayah: AyahData;
  apiKey: string;
  onOpenApiKeyModal: () => void;
  initialQuestion?: string | null;
  onClearInitialQuestion: () => void;
}

export const AiTutorDrawer: React.FC<AiTutorDrawerProps> = ({
  isOpen,
  onClose,
  mode,
  surah,
  ayah,
  apiKey,
  onOpenApiKeyModal,
  initialQuestion,
  onClearInitialQuestion,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const endRef = useRef<HTMLDivElement | null>(null);

  const promptChips = [
    mode === 'indian'
      ? 'Break down the Zabar, Zer & Pesh in this Ayah'
      : 'Break down the Fathah, Kasrah & Dammah in this Ayah',
    'Which letters need throat pronunciation (Makhraj) here?',
    'Tell me the story / context (Asbab al-Nuzul) of this verse',
    'Test my memory on this Ayah',
  ];

  const handleAsk = async (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed || isSending) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: trimmed,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      modeUsed: mode,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsSending(true);

    const { reply, source } = await askAiTutor({
      question: trimmed,
      mode,
      surah,
      ayah,
      apiKey,
    });

    const botMsg: ChatMessage = {
      id: `a-${Date.now()}`,
      role: 'assistant',
      content: reply,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      modeUsed: mode,
      source,
    };

    setMessages((prev) => [...prev, botMsg]);
    setIsSending(false);
  };

  useEffect(() => {
    if (isOpen && initialQuestion) {
      handleAsk(initialQuestion);
      onClearInitialQuestion();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, initialQuestion]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isSending]);

  if (!isOpen) return null;

  return (
    <aside
      className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-[#D4AF37]/35 bg-[#08121E]/95 shadow-2xl backdrop-blur-xl"
      aria-label="Contextual AI Quran Tutor"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#D4AF37]/25 bg-[#0B1F1A]/80 px-5 py-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#D4AF37]/50 bg-[#D4AF37]/15">
            <Sparkles className="h-4 w-4 text-[#FBBF24]" />
          </div>
          <div>
            <h3 className="font-editorial text-xl font-bold text-[#F7F3E9]">
              {mode === 'indian' ? 'AI Ustadh (Noorani)' : 'AI Qari (Classical Tajweed)'}
            </h3>
            <p className="text-[11px] text-[#2DD4BF]">
              Studying {surah.englishName} ({surah.number}:{ayah.numberInSurah})
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onOpenApiKeyModal}
            className="rounded-lg border border-[#D4AF37]/30 px-2 py-1 text-[11px] text-[#FBBF24] hover:border-[#D4AF37]"
            title="Set Gemini API Key"
          >
            <KeyRound className="inline h-3 w-3 mr-1" />
            {apiKey ? 'Key Set' : 'Add Key'}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-[#D4AF37]/30 p-1.5 text-[#F7F3E9]/70 hover:text-[#F7F3E9]"
            aria-label="Close AI Tutor"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Active Verse Context Strip */}
      <div className="border-b border-[#D4AF37]/15 bg-[#101E2C]/70 px-4 py-2.5">
        <p className="font-arabic-uthmani truncate text-right text-lg text-[#FBBF24]" dir="rtl" lang="ar">
          {ayah.arabic}
        </p>
        <p className="mt-0.5 truncate text-[11px] text-[#F7F3E9]/70">{ayah.english}</p>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 space-y-3 overflow-y-auto p-4">
        {messages.length === 0 && (
          <div className="rounded-2xl border border-[#D4AF37]/25 bg-[#101E2C]/70 p-4 text-xs leading-relaxed text-[#F7F3E9]/85">
            <p className="font-semibold text-[#FBBF24]">
              Assalamu Alaikum! I am your {mode === 'indian' ? 'South Asian Ustadh' : 'Classical Arab Qari'}.
            </p>
            <p className="mt-1.5">
              Ask me anything about Ayah {surah.number}:{ayah.numberInSurah}, or tap one of the quick
              study prompts below. {apiKey ? 'Connected to Gemini 2.5 Flash.' : 'Running with instant built-in pedagogy engine (add a Gemini key anytime for live AI chat).'}
            </p>
          </div>
        )}

        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex gap-2.5 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {m.role === 'assistant' && (
              <div className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#2DD4BF]/40 bg-[#0B1F1A]">
                <Bot className="h-3.5 w-3.5 text-[#2DD4BF]" />
              </div>
            )}
            <div
              className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                m.role === 'user'
                  ? 'border border-[#D4AF37]/40 bg-[#D4AF37]/20 text-[#F7F3E9]'
                  : 'border border-[#D4AF37]/20 bg-[#101E2C]/90 text-[#F7F3E9]/90'
              }`}
            >
              <div className="whitespace-pre-wrap">{m.content}</div>
              <div className="mt-1.5 flex items-center justify-between gap-2 text-[10px] opacity-55">
                <span>{m.timestamp}</span>
                {m.source && (
                  <span>{m.source === 'gemini' ? 'Gemini 2.5 Flash' : 'Nur Al-Bayan Ustadh Engine'}</span>
                )}
              </div>
            </div>
            {m.role === 'user' && (
              <div className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#D4AF37]/40 bg-[#D4AF37]/15">
                <User className="h-3.5 w-3.5 text-[#FBBF24]" />
              </div>
            )}
          </div>
        ))}

        {isSending && (
          <div className="flex items-center gap-2 text-xs text-[#2DD4BF]">
            <Sparkles className="h-3.5 w-3.5 animate-spin" />
            <span>Preparing {mode === 'indian' ? 'Ustadh' : 'Qari'} guidance...</span>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* One-Click Contextual Prompt Chips */}
      <div className="border-t border-[#D4AF37]/20 bg-[#0B1F1A]/70 px-4 py-2.5">
        <div className="flex flex-wrap gap-1.5">
          {promptChips.map((chip) => (
            <button
              key={chip}
              type="button"
              disabled={isSending}
              onClick={() => handleAsk(chip)}
              className="rounded-full border border-[#D4AF37]/30 bg-[#08121E]/85 px-2.5 py-1 text-[11px] text-[#F7F3E9]/85 transition hover:border-[#2DD4BF] hover:text-[#2DD4BF]"
            >
              {chip}
            </button>
          ))}
        </div>

        {/* Input Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleAsk(input);
          }}
          className="mt-2.5 flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`Ask your ${mode === 'indian' ? 'Ustadh' : 'Qari'} about this Ayah...`}
            className="flex-1 rounded-xl border border-[#D4AF37]/35 bg-[#08121E] px-3 py-2 text-xs text-[#F7F3E9] placeholder:text-[#F7F3E9]/45 focus:border-[#D4AF37] focus:outline-none"
          />
          <button
            type="submit"
            disabled={!input.trim() || isSending}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#FBBF24] text-[#08121E] transition hover:brightness-110 disabled:opacity-40"
            aria-label="Send message"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </aside>
  );
};
