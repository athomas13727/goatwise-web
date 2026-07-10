"use client";

import { useApp } from "@/context/AppProviders";
import { DIFFICULTY_META } from "@/lib/types";

export function Scoreboard() {
  const { attempts, summary, hydrated } = useApp();

  if (!hydrated) {
    return <p className="text-[var(--muted)]">Loading scores…</p>;
  }

  return (
    <div className="space-y-4">
      <section className="card space-y-4">
        <h2 className="flex items-center gap-2 text-lg font-bold text-[var(--primary)]">
          📈 Scoreboard
        </h2>
        <div className="grid grid-cols-2 gap-3">
          <Metric
            title="Today"
            value={`${summary.correctToday}/${summary.questionsToday}`}
          />
          <Metric
            title="This week"
            value={`${summary.correctThisWeek}/${summary.questionsThisWeek}`}
          />
        </div>
      </section>

      <section className="card space-y-3">
        <h3 className="font-bold">Recent rounds</h3>
        {attempts.length === 0 ? (
          <div className="rounded-xl bg-[var(--background)] px-4 py-8 text-center">
            <p className="text-2xl" aria-hidden>
              📄
            </p>
            <p className="mt-2 font-semibold">No rounds yet</p>
            <p className="text-sm text-[var(--muted)]">
              Complete a practice round to fill your scoreboard.
            </p>
          </div>
        ) : (
          <ul className="space-y-2">
            {attempts.slice(0, 10).map((attempt) => (
              <li
                key={attempt.id}
                className="flex items-center gap-3 rounded-xl bg-[var(--background)] p-3"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--soft-green)] text-base font-bold text-[var(--primary)]">
                  {attempt.correctCount}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold">
                    {DIFFICULTY_META[attempt.difficulty].title} round
                  </p>
                  <p className="text-xs text-[var(--muted)]">
                    {new Date(attempt.date).toLocaleDateString(undefined, {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                </div>
                <p className="font-bold text-[var(--muted)]">
                  {attempt.correctCount}/{attempt.totalCount}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

function Metric({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-xl bg-[var(--background)] p-3">
      <p className="text-lg font-bold">{value}</p>
      <p className="text-xs text-[var(--muted)]">{title}</p>
    </div>
  );
}
