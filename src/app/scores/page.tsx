import { Scoreboard } from "@/components/Scoreboard";

export default function ScoresPage() {
  return (
    <main className="space-y-4">
      <header className="px-1 pt-1">
        <p className="text-xs font-bold uppercase tracking-wide text-[var(--primary)]">
          GoatWise
        </p>
        <h1 className="text-2xl font-bold tracking-tight">Scores</h1>
      </header>
      <Scoreboard />
    </main>
  );
}
