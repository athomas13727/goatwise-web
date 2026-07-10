"use client";

import { useMemo, useState } from "react";
import { categoriesFor, questionsFor } from "@/lib/question-bank";
import {
  DIFFICULTIES,
  DIFFICULTY_META,
  type Difficulty,
} from "@/lib/types";
import { difficultyEmoji, topicEmoji } from "@/lib/theme";
import { useApp } from "@/context/AppProviders";
import { createQuizEngine } from "@/lib/quiz-engine";

export function PracticeSetup() {
  const { startSession, play } = useApp();
  const [difficulty, setDifficulty] = useState<Difficulty>("easy");
  const topics = useMemo(() => categoriesFor(difficulty), [difficulty]);
  const [topic, setTopic] = useState("Anatomy");

  const availableTopic = topics.includes(topic) ? topic : topics[0] ?? "Health";
  const selection = `${DIFFICULTY_META[difficulty].title} • ${availableTopic}`;

  function start() {
    const questions = questionsFor(difficulty, availableTopic, 6);
    if (questions.length === 0) {
      console.error("No questions for", difficulty, availableTopic);
      return;
    }
    const engine = createQuizEngine(questions);
    // Stay on the Practice page — no route change (static GitHub Pages safe)
    startSession({
      difficulty,
      category: availableTopic,
      displayTitle: `${DIFFICULTY_META[difficulty].title} ${availableTopic}`,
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
      <section className="card space-y-3">
        <div className="flex items-start gap-3">
          <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-xl bg-[var(--cream)] text-2xl">
            🎓
          </div>
          <div>
            <h2 className="text-lg font-bold text-[var(--text)]">
              Build your goat smarts
            </h2>
            <p className="text-sm text-[var(--muted)]">
              Pick a level and topic before the quiz starts.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
          <span className="text-[var(--muted)]">Current selection</span>
          <span className="rounded-full bg-[var(--soft-green)] px-2.5 py-1 text-[var(--primary)]">
            {selection}
          </span>
        </div>

        <button type="button" onClick={start} className="btn-primary w-full">
          ▶ Start {DIFFICULTY_META[difficulty].title} {availableTopic}
        </button>
      </section>

      <section className="card space-y-3">
        <h3 className="flex items-center gap-2 text-base font-bold">
          <span aria-hidden>🎚️</span> Difficulty Level
        </h3>
        <div className="grid grid-cols-3 gap-2">
          {DIFFICULTIES.map((d) => {
            const selected = d === difficulty;
            const color =
              d === "easy"
                ? "var(--primary)"
                : d === "medium"
                  ? "var(--sky)"
                  : "var(--gold)";
            return (
              <button
                key={d}
                type="button"
                onClick={() => {
                  setDifficulty(d);
                  const nextTopics = categoriesFor(d);
                  if (!nextTopics.includes(topic) && nextTopics[0]) {
                    setTopic(nextTopics[0]);
                  }
                }}
                className="rounded-xl px-2 py-3 text-center text-sm font-bold transition"
                style={{
                  background: selected
                    ? color
                    : `color-mix(in srgb, ${color} 14%, white)`,
                  color: selected ? "white" : "var(--text)",
                  outline: selected
                    ? "none"
                    : `1px solid color-mix(in srgb, ${color} 18%, transparent)`,
                }}
                aria-pressed={selected}
              >
                <div className="text-lg" aria-hidden>
                  {difficultyEmoji[d]}
                </div>
                {DIFFICULTY_META[d].title}
              </button>
            );
          })}
        </div>
      </section>

      <section className="card space-y-3">
        <h3 className="flex items-center gap-2 text-base font-bold">
          <span aria-hidden>🧩</span> Practice Topic
        </h3>
        <div className="grid grid-cols-3 gap-2">
          {topics.map((t) => {
            const selected = t === availableTopic;
            return (
              <button
                key={t}
                type="button"
                onClick={() => setTopic(t)}
                className={`flex h-14 flex-col items-center justify-center rounded-xl px-1 text-[11px] font-bold leading-tight transition ${
                  selected
                    ? "bg-[var(--primary)] text-white"
                    : "bg-[var(--soft-sky)]/70 text-[var(--text)]"
                }`}
                aria-pressed={selected}
              >
                <span className="text-base" aria-hidden>
                  {topicEmoji[t] ?? "❓"}
                </span>
                {t}
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
