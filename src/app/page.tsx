"use client";

import { PracticeSetup } from "@/components/PracticeSetup";
import { QuizScreen } from "@/components/QuizScreen";
import { ResultsCard } from "@/components/ResultsCard";
import { SoundToggleButton } from "@/components/SoundToggleButton";
import { useApp } from "@/context/AppProviders";

export default function HomePage() {
  const { session, hydrated } = useApp();

  if (!hydrated) {
    return (
      <main className="flex min-h-[40vh] items-center justify-center text-sm text-[var(--muted)]">
        Loading GoatWise…
      </main>
    );
  }

  // Practice → Quiz → Results all on one page (no client route hop).
  // This avoids losing in-memory state on static GitHub Pages navigations.
  if (session?.isComplete) {
    return (
      <main className="space-y-4">
        <header className="px-1 pt-1">
          <p className="text-xs font-bold uppercase tracking-wide text-[var(--primary)]">
            GoatWise
          </p>
          <h1 className="text-2xl font-bold tracking-tight">Results</h1>
        </header>
        <ResultsCard />
      </main>
    );
  }

  if (session) {
    return (
      <main>
        <QuizScreen />
      </main>
    );
  }

  return (
    <main className="space-y-4">
      <header className="flex items-start justify-between gap-3 px-1 pt-1">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-[var(--primary)]">
            GoatWise
          </p>
          <h1 className="text-2xl font-bold tracking-tight">Practice</h1>
        </div>
        <SoundToggleButton className="mt-1 shrink-0" />
      </header>
      <PracticeSetup />
    </main>
  );
}
