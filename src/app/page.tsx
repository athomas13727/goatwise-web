import { PracticeSetup } from "@/components/PracticeSetup";
import { SoundToggleButton } from "@/components/SoundToggleButton";

export default function HomePage() {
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
