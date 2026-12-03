import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Mic,
  MicOff,
  Pause,
  Play,
  Repeat,
  RotateCcw,
  SkipForward,
  Volume2,
} from 'lucide-react';
import { QARI_SCHOLARS } from '../data/fallbackSurahs';
import { AyahData, PedagogyMode, QariScholar } from '../types/quran';
import { buildQariAudioUrls } from '../services/quranApi';
import { normalizeArabicForComparison, tokenizeArabicWords } from '../utils/arabicAnalysis';

interface ScholarAudioStudioProps {
  surahNumber: number;
  ayah: AyahData;
  hasNextAyah: boolean;
  mode: PedagogyMode;
  onAdvanceAyah: () => void;
  onRecitationScored: (accuracy: number, missedWords: string[]) => void;
}

type LoopCount = 1 | 3 | 5 | 999;

interface SpeechRecognitionAlternative {
  transcript: string;
}
interface SpeechRecognitionResult {
  isFinal: boolean;
  0: SpeechRecognitionAlternative;
}
interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResult>;
}
interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((ev: SpeechRecognitionEventLike) => void) | null;
  onerror: ((ev: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

export const ScholarAudioStudio: React.FC<ScholarAudioStudioProps> = ({
  surahNumber,
  ayah,
  hasNextAyah,
  mode,
  onAdvanceAyah,
  onRecitationScored,
}) => {
  const [selectedQari, setSelectedQari] = useState<QariScholar>(QARI_SCHOLARS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackRate, setPlaybackRate] = useState<0.75 | 1 | 1.25>(1);
  const [loopTarget, setLoopTarget] = useState<LoopCount>(1);
  const [loopsCompleted, setLoopsCompleted] = useState(0);
  const [autoAdvance, setAutoAdvance] = useState(true);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [urlAttemptIndex, setUrlAttemptIndex] = useState(0);
  const [audioStatus, setAudioStatus] = useState<string>('Ready — Real Human Qari MP3');
  const [vizTick, setVizTick] = useState(0);

  // Speech recognition state
  const [isRecording, setIsRecording] = useState(false);
  const [liveTranscript, setLiveTranscript] = useState('');
  const [accuracyResult, setAccuracyResult] = useState<{
    score: number;
    matchedCount: number;
    totalCount: number;
    missedWords: string[];
  } | null>(null);
  const [speechError, setSpeechError] = useState<string | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);

  const audioUrls = useMemo(
    () => buildQariAudioUrls(selectedQari, surahNumber, ayah.numberInSurah),
    [selectedQari, surahNumber, ayah.numberInSurah]
  );

  const activeUrl = audioUrls[urlAttemptIndex] || audioUrls[0];

  const speechSupported = useMemo(() => {
    const win = window as unknown as Record<string, unknown>;
    return Boolean(win.SpeechRecognition || win.webkitSpeechRecognition);
  }, []);

  // Reset per Ayah / Qari change
  useEffect(() => {
    setUrlAttemptIndex(0);
    setLoopsCompleted(0);
    setProgress(0);
    setCurrentTime(0);
    setAudioStatus(`Loaded ${selectedQari.name.split(' ').slice(-1)[0]} • Ayah ${surahNumber}:${ayah.numberInSurah}`);

    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.load();
      audio.playbackRate = playbackRate;
      if (isPlaying) {
        audio.play().catch(() => setIsPlaying(false));
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [surahNumber, ayah.numberInSurah, selectedQari]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = playbackRate;
    }
  }, [playbackRate]);

  // Visualizer animation synced to active playback state
  useEffect(() => {
    if (!isPlaying) return;
    const id = window.setInterval(() => {
      setVizTick((t) => t + 1);
    }, 110);
    return () => window.clearInterval(id);
  }, [isPlaying]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.playbackRate = playbackRate;
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          setAudioStatus(`Streaming ${selectedQari.name} (${playbackRate}x)`);
        })
        .catch(() => {
          setAudioStatus('Tap Play again or switch Qari mirror if stream is blocked');
          setIsPlaying(false);
        });
    }
  };

  const handleAudioEnded = () => {
    const nextCompleted = loopsCompleted + 1;
    if (nextCompleted < loopTarget) {
      setLoopsCompleted(nextCompleted);
      if (audioRef.current) {
        audioRef.current.currentTime = 0;
        audioRef.current.play().catch(() => setIsPlaying(false));
      }
      return;
    }

    setLoopsCompleted(0);
    if (autoAdvance && hasNextAyah) {
      onAdvanceAyah();
    } else {
      setIsPlaying(false);
      setProgress(100);
    }
  };

  const handleAudioError = () => {
    if (urlAttemptIndex < audioUrls.length - 1) {
      setUrlAttemptIndex((i) => i + 1);
      setAudioStatus('Switching to backup human Qari CDN mirror...');
    } else {
      setIsPlaying(false);
      setAudioStatus('Audio stream unavailable offline — check internet or switch Qari.');
    }
  };

  const evaluateRecitation = (spokenText: string) => {
    const targetWords = tokenizeArabicWords(ayah.arabic);
    const spokenNormalized = normalizeArabicForComparison(spokenText);
    const spokenTokens = spokenNormalized ? spokenNormalized.split(' ') : [];

    const missed: string[] = [];
    let matched = 0;

    targetWords.forEach((origWord) => {
      const normWord = normalizeArabicForComparison(origWord);
      if (!normWord) return;
      const found = spokenTokens.some(
        (st) => st === normWord || st.includes(normWord) || normWord.includes(st)
      );
      if (found) matched += 1;
      else missed.push(origWord);
    });

    const total = Math.max(1, targetWords.length);
    const score = Math.round((matched / total) * 100);

    setAccuracyResult({
      score,
      matchedCount: matched,
      totalCount: targetWords.length,
      missedWords: missed,
    });
    onRecitationScored(score, missed);
  };

  const toggleMicPractice = () => {
    setSpeechError(null);

    if (isRecording && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsRecording(false);
      return;
    }

    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionLike;
      webkitSpeechRecognition?: new () => SpeechRecognitionLike;
    };
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!SpeechRec) {
      setSpeechError('Speech Recognition requires Chrome, Edge, or Safari with microphone access.');
      return;
    }

    try {
      const rec = new SpeechRec();
      rec.lang = 'ar-SA';
      rec.interimResults = true;
      rec.continuous = true;

      let finalTranscript = '';

      rec.onresult = (event) => {
        let combined = '';
        for (let i = 0; i < event.results.length; i++) {
          combined += event.results[i][0].transcript + ' ';
        }
        finalTranscript = combined.trim();
        setLiveTranscript(finalTranscript);
        evaluateRecitation(finalTranscript);
      };

      rec.onerror = (ev) => {
        setSpeechError(
          ev.error === 'not-allowed'
            ? 'Microphone permission denied. Please allow mic access in your browser.'
            : `Mic notice: ${ev.error}`
        );
        setIsRecording(false);
      };

      rec.onend = () => {
        setIsRecording(false);
        if (finalTranscript) {
          evaluateRecitation(finalTranscript);
        }
      };

      recognitionRef.current = rec;
      setLiveTranscript('');
      setAccuracyResult(null);
      rec.start();
      setIsRecording(true);
    } catch {
      setSpeechError('Unable to initialize Arabic SpeechRecognition on this device.');
      setIsRecording(false);
    }
  };

  const formatSec = (sec: number) => {
    if (!Number.isFinite(sec) || sec <= 0) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  };

  return (
    <section className="grid gap-4 lg:grid-cols-12">
      {/* Left: Human Qari Audio Player */}
      <div className="tazhib-card rounded-2xl p-5 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Volume2 className="h-4 w-4 text-[#D4AF37]" />
            <h3 className="font-editorial text-xl font-bold text-[#F7F3E9]">
              Human Qari Audio Studio
            </h3>
          </div>
          <span className="rounded-full border border-[#2DD4BF]/40 bg-[#2DD4BF]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#2DD4BF]">
            {audioStatus}
          </span>
        </div>

        {/* Scholar Selector */}
        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          {QARI_SCHOLARS.map((qari) => {
            const active = selectedQari.id === qari.id;
            return (
              <button
                key={qari.id}
                type="button"
                onClick={() => setSelectedQari(qari)}
                className={`rounded-xl border p-2.5 text-left transition ${
                  active
                    ? 'border-[#D4AF37] bg-[#D4AF37]/15 shadow-md shadow-[#D4AF37]/10'
                    : 'border-[#D4AF37]/20 bg-[#08121E]/75 hover:border-[#D4AF37]/50'
                }`}
              >
                <span className="inline-block rounded bg-[#0B1F1A] px-1.5 py-0.5 text-[10px] font-semibold text-[#2DD4BF]">
                  {qari.badge}
                </span>
                <p className="mt-1 text-xs font-bold text-[#F7F3E9]">{qari.name}</p>
                <p className="mt-0.5 text-[10px] text-[#F7F3E9]/65">{qari.subtitle}</p>
              </button>
            );
          })}
        </div>

        {/* Hidden HTML5 Audio Stream */}
        <audio
          ref={audioRef}
          src={activeUrl}
          preload="metadata"
          onTimeUpdate={() => {
            const a = audioRef.current;
            if (!a || !a.duration) return;
            setCurrentTime(a.currentTime);
            setDuration(a.duration);
            setProgress((a.currentTime / a.duration) * 100);
          }}
          onLoadedMetadata={() => {
            if (audioRef.current) setDuration(audioRef.current.duration);
          }}
          onEnded={handleAudioEnded}
          onError={handleAudioError}
        />

        {/* Animated Equalizer Visualizer */}
        <div className="mt-4 rounded-xl border border-[#D4AF37]/25 bg-[#08121E]/85 p-3">
          <div className="flex h-10 items-end justify-center gap-1" aria-hidden="true">
            {Array.from({ length: 28 }).map((_, i) => {
              const wave = isPlaying
                ? 22 + Math.abs(Math.sin((vizTick + i * 1.4) * 0.55)) * 75
                : 14 + (i % 4) * 5;
              return (
                <span
                  key={i}
                  style={{ height: `${Math.round(wave)}%` }}
                  className={`w-1.5 rounded-full transition-all duration-150 ${
                    isPlaying
                      ? i % 3 === 0
                        ? 'bg-[#2DD4BF]'
                        : 'bg-gradient-to-t from-[#D4AF37] to-[#FBBF24]'
                      : 'bg-[#D4AF37]/30'
                  }`}
                />
              );
            })}
          </div>

          {/* Seek Bar */}
          <div className="mt-2.5 flex items-center gap-2 text-[11px] text-[#F7F3E9]/70">
            <span>{formatSec(currentTime)}</span>
            <input
              type="range"
              min={0}
              max={100}
              value={progress}
              aria-label="Audio Seek"
              onChange={(e) => {
                const val = Number(e.target.value);
                if (audioRef.current && audioRef.current.duration) {
                  audioRef.current.currentTime = (val / 100) * audioRef.current.duration;
                  setProgress(val);
                }
              }}
              className="h-1.5 flex-1 cursor-pointer accent-[#D4AF37]"
            />
            <span>{formatSec(duration)}</span>
          </div>
        </div>

        {/* Transport & Memorization Loop Controls */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={togglePlay}
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#FBBF24] px-4 py-2 text-xs font-bold text-[#08121E] shadow-md transition hover:brightness-110"
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              <span>{isPlaying ? 'Pause' : 'Play Qari'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                if (audioRef.current) {
                  audioRef.current.currentTime = 0;
                  setLoopsCompleted(0);
                }
              }}
              className="rounded-xl border border-[#D4AF37]/30 bg-[#08121E]/80 p-2 text-[#F7F3E9]/80 hover:border-[#D4AF37]"
              title="Restart Ayah"
            >
              <RotateCcw className="h-4 w-4" />
            </button>

            {hasNextAyah && (
              <button
                type="button"
                onClick={onAdvanceAyah}
                className="rounded-xl border border-[#D4AF37]/30 bg-[#08121E]/80 p-2 text-[#F7F3E9]/80 hover:border-[#D4AF37]"
                title="Next Ayah"
              >
                <SkipForward className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Loop & Speed Controls */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <div className="flex items-center gap-1 rounded-xl border border-[#D4AF37]/25 bg-[#08121E]/80 p-1">
              <Repeat className="ml-1 h-3.5 w-3.5 text-[#2DD4BF]" />
              {([1, 3, 5, 999] as LoopCount[]).map((count) => (
                <button
                  key={count}
                  type="button"
                  onClick={() => {
                    setLoopTarget(count);
                    setLoopsCompleted(0);
                  }}
                  className={`rounded-lg px-2 py-1 text-[11px] font-semibold ${
                    loopTarget === count
                      ? 'bg-[#2DD4BF]/25 text-[#2DD4BF]'
                      : 'text-[#F7F3E9]/70 hover:text-[#F7F3E9]'
                  }`}
                >
                  {count === 999 ? '∞' : `${count}x`}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1 rounded-xl border border-[#D4AF37]/25 bg-[#08121E]/80 p-1">
              {([0.75, 1, 1.25] as const).map((spd) => (
                <button
                  key={spd}
                  type="button"
                  onClick={() => setPlaybackRate(spd)}
                  className={`rounded-lg px-2 py-1 text-[11px] font-semibold ${
                    playbackRate === spd
                      ? 'bg-[#D4AF37]/25 text-[#FBBF24]'
                      : 'text-[#F7F3E9]/70 hover:text-[#F7F3E9]'
                  }`}
                >
                  {spd}x
                </button>
              ))}
            </div>

            <label className="flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#D4AF37]/25 bg-[#08121E]/80 px-2.5 py-1.5 text-[11px] text-[#F7F3E9]/85">
              <input
                type="checkbox"
                checked={autoAdvance}
                onChange={(e) => setAutoAdvance(e.target.checked)}
                className="accent-[#2DD4BF]"
              />
              <span>Auto-Next</span>
            </label>
          </div>
        </div>
      </div>

      {/* Right: Real-Time Microphone Pronunciation Practice */}
      <div className="tazhib-card rounded-2xl p-5 lg:col-span-5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Mic className="h-4 w-4 text-[#2DD4BF]" />
            <h3 className="font-editorial text-xl font-bold text-[#F7F3E9]">
              Recitation Practice
            </h3>
          </div>
          <span className="text-[11px] text-[#F7F3E9]/65">Arabic ASR (`ar-SA`)</span>
        </div>

        <p className="mt-1.5 text-xs text-[#F7F3E9]/75">
          Recite Ayah {surahNumber}:{ayah.numberInSurah} aloud. Your speech is matched word-by-word
          against the Uthmani text to highlight missed words in amber.
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={!speechSupported}
            onClick={toggleMicPractice}
            className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition disabled:cursor-not-allowed disabled:opacity-45 ${
              isRecording
                ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/30 animate-pulse'
                : 'border border-[#2DD4BF]/50 bg-[#2DD4BF]/15 text-[#2DD4BF] hover:bg-[#2DD4BF]/25'
            }`}
          >
            {isRecording ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
            <span>{isRecording ? 'Stop Recitation Check' : 'Start Mic Check'}</span>
          </button>

          {!speechSupported && (
            <span className="text-[11px] text-amber-300">
              SpeechRecognition not supported in this browser; try Chrome or Edge.
            </span>
          )}
        </div>

        {speechError && (
          <div className="mt-3 rounded-xl border border-amber-400/40 bg-amber-500/10 p-2.5 text-xs text-amber-200">
            {speechError}
          </div>
        )}

        {/* Live Transcript Box */}
        <div className="mt-3 rounded-xl border border-[#D4AF37]/25 bg-[#08121E]/85 p-3">
          <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-[#D4AF37]">
            <span>Live Arabic Hearing</span>
            {accuracyResult && (
              <span className="font-bold text-[#2DD4BF]">
                {accuracyResult.score}% Match ({accuracyResult.matchedCount}/{accuracyResult.totalCount})
              </span>
            )}
          </div>
          <p
            className="mt-1.5 min-h-[2.4rem] font-arabic-uthmani text-xl text-[#F7F3E9]"
            dir="rtl"
            lang="ar"
          >
            {liveTranscript || (
              <span className="font-sans text-xs italic text-[#F7F3E9]/45">
                {isRecording ? 'Listening to your recitation...' : 'Press Start Mic Check and recite clearly...'}
              </span>
            )}
          </p>
        </div>

        {/* Pedagogy-specific feedback */}
        {accuracyResult && (
          <div className="mt-3 rounded-xl border border-[#2DD4BF]/35 bg-[#0B1F1A]/85 p-3 text-xs">
            <div className="flex items-center gap-1.5 font-semibold text-[#2DD4BF]">
              <CheckCircle2 className="h-4 w-4" />
              <span>
                {accuracyResult.score >= 85
                  ? 'Mashallah! Strong clarity and verse flow.'
                  : 'Good effort! Review the highlighted amber words above.'}
              </span>
            </div>
            <p className="mt-1 text-[#F7F3E9]/85">
              {accuracyResult.missedWords.length > 0
                ? mode === 'indian'
                  ? `Ustadh Tip: Listen to Al-Husary once on ${accuracyResult.missedWords.join(' ، ')} and check Zabar/Zer clarity.`
                  : `Qari Tip: Slow down on ${accuracyResult.missedWords.join(' ، ')} and verify Makharij al-Huruf with Al-Husary Muallim.`
                : mode === 'indian'
                  ? 'All words matched! Now double-check Ghunnah, Madd, and Qalqalah durations.'
                  : 'Complete lexical match! Next focus on exact 2/4/6-harakat Madd and Tajweed precision.'}
            </p>
          </div>
        )}
      </div>
    </section>
  );
};
