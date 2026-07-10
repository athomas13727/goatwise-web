"use client";

import { useState } from "react";
import { useApp } from "@/context/AppProviders";

export function SettingsPanel() {
  const { soundEnabled, setSoundEnabled, resetScores, play } = useApp();
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <div className="space-y-4">
      <section className="card space-y-3">
        <h2 className="font-bold">About GoatWise</h2>
        <ul className="space-y-2 text-sm text-[var(--muted)]">
          <li>📴 Offline-friendly practice after first load</li>
          <li>🛡️ No accounts or tracking</li>
          <li>🎓 Built for goat skill-a-thon study</li>
        </ul>
      </section>

      <section className="card space-y-3">
        <h2 className="font-bold">Sound effects</h2>
        <p className="text-sm text-[var(--muted)]">
          Soft tones when you start a quiz or answer. You can also toggle sound
          from the Practice and Quiz screens.
        </p>
        <label className="flex items-center justify-between gap-3">
          <span className="text-sm font-semibold">
            {soundEnabled ? "🔊 Sound on" : "🔇 Sound off"}
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={soundEnabled}
            onClick={() => {
              const next = !soundEnabled;
              setSoundEnabled(next);
              if (next) play("toggleOn");
            }}
            className={`relative h-8 w-14 rounded-full transition ${
              soundEnabled ? "bg-[var(--primary)]" : "bg-black/15"
            }`}
          >
            <span
              className={`absolute top-1 h-6 w-6 rounded-full bg-white shadow transition ${
                soundEnabled ? "left-7" : "left-1"
              }`}
            />
          </button>
        </label>
      </section>

      <section className="card space-y-2">
        <h2 className="font-bold">Study tip</h2>
        <p className="text-sm text-[var(--muted)]">
          When you miss a question, say the memory tip out loud before tapping
          Next. It makes the next round stick better.
        </p>
      </section>

      <section className="card space-y-3">
        {!confirmReset ? (
          <button
            type="button"
            className="w-full rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-bold text-red-700"
            onClick={() => setConfirmReset(true)}
          >
            🗑️ Reset scoreboard
          </button>
        ) : (
          <div className="space-y-2">
            <p className="text-sm text-[var(--muted)]">
              Reset all saved scores on this device?
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                className="rounded-xl bg-red-600 px-4 py-3 text-sm font-bold text-white"
                onClick={() => {
                  resetScores();
                  setConfirmReset(false);
                }}
              >
                Reset scores
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setConfirmReset(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </section>

      <p className="px-1 text-center text-xs text-[var(--muted)]">
        Scores stay on this device only. Clearing browser data resets them.
      </p>
    </div>
  );
}
