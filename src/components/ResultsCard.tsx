"use client";

import { useApp } from "@/context/AppProviders";
import { createQuizEngine } from "@/lib/quiz-engine";
import { DIFFICULTY_META } from "@/lib/types";

export function ResultsCard() {
  const { session, startSession, clearSession, play } = useApp();

  if (!session) {
    return (
      <div className="card space-y-3 text-center">
        <p className="text-[var(--muted)]">No results yet.</p>
        <button
          type="button"
          className="btn-primary w-full"
          onClick={() => clearSession()}
        >
          Start practicing
        </button>
      </div>
    );
  }

  const total = session.questions.length;
  const correct = session.correctCount;
  const percent = total > 0 ? correct / total : 0;

  const resultTitle =
    percent >= 0.85
      ? "Show-ring sharp"
      : percent >= 0.6
        ? "Solid practice round"
        : "Keep building your goat brain";

  const nextStep =
    percent >= 0.85
      ? "Move up a level or repeat this one tomorrow to keep it fresh."
      : percent >= 0.6
        ? "Review the memory tips, then run the same level once more."
        : "Start with Easy, read every explanation, and let the memory tips do their job.";

  const symbol = percent >= 0.85 ? "🏆" : "✨";
  const accent = percent >= 0.85 ? "var(--gold)" : "var(--primary)";

  function tryAgain() {
    if (!session) return;
    const engine = createQuizEngine(session.questions);
    startSession({
      difficulty: session.difficulty,
      category: session.category,
      displayTitle: `${DIFFICULTY_META[session.difficulty].title} ${session.category}`,
      questions: engine.questions,
      currentIndex: engine.currentIndex,
      correctCount: engine.correctCount,
      answeredCount: engine.answeredCount,
      selectedAnswerIndex: engine.selectedAnswerIndex,
      feedback: engine.feedback,
      isComplete: engine.isComplete,
      recorded: false,
    });
    play("quizStart");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="space-y-4">
      <section className="card space-y-3 text-center">
        <div className="text-5xl" style={{ color: accent }} aria-hidden>
          {symbol}
        </div>
        <h1 className="text-2xl font-bold">{resultTitle}</h1>
        <p className="text-lg font-semibold text-[var(--muted)]">
          {correct} out of {total} correct
        </p>
      </section>

      <section className="card space-y-2">
        <h2 className="flex items-center gap-2 font-bold text-[var(--primary)]">
          📋 What to do next
        </h2>
        <p className="text-sm text-[var(--muted)]">{nextStep}</p>
      </section>

      <button type="button" onClick={tryAgain} className="btn-primary w-full">
        ↻ Try this level again
      </button>
      <button
        type="button"
        onClick={() => {
          clearSession();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        className="btn-secondary w-full"
      >
        ▦ Choose another level
      </button>
    </div>
  );
}
