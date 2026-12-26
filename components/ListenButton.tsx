'use client';

import { useEffect, useRef, useState } from 'react';
import { Volume2 } from 'lucide-react';

/** Speaks the text already on the card. Hidden when the browser has no speech synthesis. */
export default function ListenButton({
  text,
  autoplay = false,
  onDone,
}: {
  text: string;
  /** Speak whenever `text` changes. `onDone` runs when that reading finishes, not when it is stopped. */
  autoplay?: boolean;
  onDone?: () => void;
}) {
  const [ready, setReady] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const skipDone = useRef(false);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    setReady(typeof window !== 'undefined' && 'speechSynthesis' in window && window.speechSynthesis != null);
  }, []);

  useEffect(() => {
    return () => {
      skipDone.current = true;
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) window.speechSynthesis.cancel();
    };
  }, []);

  useEffect(() => {
    if (!autoplay || !ready || !text.trim()) return;
    const synth = window.speechSynthesis;
    let cancelled = false;
    skipDone.current = false;
    synth.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'en-GB';
    utter.onend = () => {
      if (cancelled || skipDone.current) {
        skipDone.current = false;
        setSpeaking(false);
        return;
      }
      setSpeaking(false);
      onDoneRef.current?.();
    };
    utter.onerror = () => {
      if (!cancelled) setSpeaking(false);
    };
    setSpeaking(true);
    synth.speak(utter);
    return () => {
      cancelled = true;
      skipDone.current = true;
      synth.cancel();
    };
  }, [autoplay, ready, text]);

  if (!ready || !text.trim()) return null;

  function toggle() {
    const synth = window.speechSynthesis;
    if (synth.speaking) {
      skipDone.current = true;
      synth.cancel();
      setSpeaking(false);
      return;
    }
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'en-GB';
    utter.onend = () => setSpeaking(false);
    utter.onerror = () => setSpeaking(false);
    setSpeaking(true);
    synth.speak(utter);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={speaking}
      className="inline-flex min-h-11 items-center gap-1.5 rounded-lg bg-amber-100 px-3 text-base font-semibold text-stone-900 hover:bg-amber-200"
    >
      <Volume2 size={18} aria-hidden />
      {speaking ? 'Stop' : 'Listen'}
    </button>
  );
}
