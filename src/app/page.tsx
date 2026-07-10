import { PracticeSetup } from "@/components/PracticeSetup";

export default function HomePage() {
  return (
    <main className="space-y-4">
      <header className="px-1 pt-1">
        <p className="text-xs font-bold uppercase tracking-wide text-[var(--primary)]">
          GoatWise
        </p>
        <h1 className="text-2xl font-bold tracking-tight">Practice</h1>
      </header>
      <PracticeSetup />
    </main>
  );
}
