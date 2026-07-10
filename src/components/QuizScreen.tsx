"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppProviders";
import {
  currentQuestion,
  moveToNextQuestion,
  progress,
  progressText,
  submitAnswer,
  type QuizEngineState,
} from "@/lib/quiz-engine";
import { GoatPartDiagram } from "./GoatPartDiagram";
import { SoundToggleButton } from "./SoundToggleButton";
import { imageKindEmoji } from "@/lib/theme";

function sessionToEngine(session: NonNullable<ReturnType<typeof useApp>["session"]>): QuizEngineState {
  return {
    questions: session.questions,
    currentIndex: session.currentIndex,
    correctCount: session.correctCount,
    answeredCount: session.answeredCount,
    selectedAnswerIndex: session.selectedAnswerIndex,
    feedback: session.feedback,
    isComplete: session.isComplete,
  };
}

export function QuizScreen() {
  const router = useRouter();
  const { session, updateSession, recordAttempt, play } = useApp();

  useEffect(() => {
    if (!session) router.replace("/");
  }, [session, router]);

  if (!session) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center text-[var(--muted)]">
        Loading quiz…
      </div>
    );
  }

  const engine = sessionToEngine(session);
  const question = currentQuestion(engine);
  const pct = Math.round(progress(engine) * 100);

  function onSelect(index: number) {
    if (!session || session.feedback) return;
    const result = submitAnswer(sessionToEngine(session), index);
    play(result.feedback.isCorrect ? "correct" : "incorrect");
    updateSession({
      ...session,
      ...result.engine,
      feedback: result.feedback,
    });
  }

  function onNext() {
    if (!session || !session.feedback) return;
    play("next");
    const next = moveToNextQuestion(sessionToEngine(session));
    if (next.isComplete) {
      let recorded = session.recorded;
      if (!recorded) {
        recordAttempt(
          session.difficulty,
          next.correctCount,
          next.questions.length,
        );
        recorded = true;
      }
      updateSession({ ...session, ...next, recorded });
      router.push("/results");
      return;
    }
    updateSession({ ...session, ...next });
  }

  if (!question) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <button
          type="button"
          className="btn-primary"
          onClick={() => router.push("/results")}
        >
          View results
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <header className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => router.push("/")}
          className="text-sm font-semibold text-[var(--primary)]"
        >
          ← Exit
        </button>
        <div className="flex flex-col items-end gap-1.5">
          <SoundToggleButton />
          <div className="text-right">
            <p className="text-xs font-bold text-[var(--muted)]">
              {session.displayTitle}
            </p>
            <p className="text-sm font-bold">
              {progressText(engine)} · {session.correctCount} correct
            </p>
          </div>
        </div>
      </header>

      <div className="h-2 overflow-hidden rounded-full bg-black/5">
        <div
          className="h-full rounded-full bg-[var(--primary)] transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>

      {question.visualPrompt ? (
        <GoatPartDiagram targetPart={question.visualPrompt.targetPart} />
      ) : (
        <div className="card flex items-center gap-3">
          <span className="text-3xl" aria-hidden>
            {imageKindEmoji[question.imageKind] ?? "🐐"}
          </span>
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-[var(--muted)]">
              {question.category}
            </p>
            <p className="text-sm text-[var(--muted)]">
              Skill-a-thon practice
            </p>
          </div>
        </div>
      )}

      <section className="card space-y-4">
        <h1 className="text-lg font-bold leading-snug text-[var(--text)]">
          {question.prompt}
        </h1>

        <div className="space-y-2">
          {question.choices.map((choice, index) => {
            const selected = session.selectedAnswerIndex === index;
            const showResult = !!session.feedback;
            const isCorrectChoice = index === question.correctAnswerIndex;
            let styles =
              "border border-black/10 bg-white hover:border-[var(--primary)]";
            if (showResult && isCorrectChoice) {
              styles =
                "border-[var(--primary)] bg-[var(--soft-green)] text-[var(--primary)]";
            } else if (showResult && selected && !isCorrectChoice) {
              styles = "border-[var(--coral)] bg-red-50 text-[var(--coral)]";
            } else if (selected) {
              styles =
                "border-[var(--primary)] bg-[var(--soft-green)]/50 text-[var(--text)]";
            }

            return (
              <button
                key={`${question.id}-${index}`}
                type="button"
                disabled={!!session.feedback}
                onClick={() => onSelect(index)}
                className={`w-full rounded-xl px-4 py-3 text-left text-sm font-semibold transition ${styles} disabled:cursor-default`}
              >
                <span className="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-black/5 text-xs">
                  {String.fromCharCode(65 + index)}
                </span>
                {choice}
              </button>
            );
          })}
        </div>

        {session.feedback && (
          <div
            className={`space-y-2 rounded-xl p-4 ${
              session.feedback.isCorrect
                ? "bg-[var(--soft-green)]"
                : "bg-[var(--soft-gold)]"
            }`}
          >
            <p className="font-bold">
              {session.feedback.isCorrect
                ? "Nice work!"
                : "Not quite — keep learning"}
            </p>
            {!session.feedback.isCorrect && (
              <p className="text-sm">
                Correct answer:{" "}
                <strong>{session.feedback.correctAnswer}</strong>
              </p>
            )}
            <p className="text-sm text-[var(--text)]/90">
              {session.feedback.explanation}
            </p>
            <p className="text-sm font-medium text-[var(--primary)]">
              💡 {session.feedback.memoryTip}
            </p>
            <button
              type="button"
              onClick={onNext}
              className="btn-primary mt-2 w-full"
            >
              {session.currentIndex + 1 >= session.questions.length
                ? "See results"
                : "Next question"}
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
