"use client";

import { useApp } from "@/context/AppProviders";

/** Matches the iOS SoundToggleButton — compact speaker control. */
export function SoundToggleButton({ className = "" }: { className?: string }) {
  const { soundEnabled, setSoundEnabled, play, hydrated } = useApp();

  return (
    <button
      type="button"
      onClick={() => {
        const next = !soundEnabled;
        setSoundEnabled(next);
        if (next) play("toggleOn");
      }}
      className={`inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-3 py-1.5 text-sm font-bold shadow-sm transition hover:bg-[var(--soft-green)] ${className}`}
      aria-pressed={soundEnabled}
      aria-label={soundEnabled ? "Sound effects on" : "Sound effects off"}
      title={soundEnabled ? "Sound on — tap to mute" : "Sound off — tap to enable"}
    >
      <span aria-hidden className="text-base leading-none">
        {hydrated ? (soundEnabled ? "🔊" : "🔇") : "🔊"}
      </span>
      <span className="text-xs text-[var(--muted)]">
        {hydrated ? (soundEnabled ? "Sound on" : "Sound off") : "Sound"}
      </span>
    </button>
  );
}
