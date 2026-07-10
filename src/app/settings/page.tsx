import { SettingsPanel } from "@/components/SettingsPanel";

export default function SettingsPage() {
  return (
    <main className="space-y-4">
      <header className="px-1 pt-1">
        <p className="text-xs font-bold uppercase tracking-wide text-[var(--primary)]">
          GoatWise
        </p>
        <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
      </header>
      <SettingsPanel />
    </main>
  );
}
