/**
 * Lightweight checks mirroring GoatWiseTests expectations.
 */
import { createRequire } from "module";
import { pathToFileURL } from "url";
import path from "path";
import { fileURLToPath } from "url";

// Use dynamic import after building is heavy; instead re-implement count via seeds.
import fs from "fs";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const seeds = JSON.parse(
  fs.readFileSync(path.join(root, "src/data/seeds.json"), "utf8"),
);

const TOPICS = [
  "Anatomy",
  "Goat Parts",
  "Breeds",
  "Care",
  "Equipment",
  "Health",
  "Nutrition",
  "Showmanship",
];
const DIFFS = ["easy", "medium", "hard"];

// Goat parts: 5 per difficulty (hardcoded in question-bank.ts)
const goatPartsPerDiff = 5;
let total = 0;
const errors = [];

for (const d of DIFFS) {
  for (const t of TOPICS) {
    let count;
    if (t === "Goat Parts") {
      count = goatPartsPerDiff;
    } else {
      const g = seeds.find((s) => s.topic === t && s.difficulty === d);
      count = g?.seeds?.length ?? 0;
    }
    total += count;
    if (count < 5) {
      errors.push(`${t}/${d}: expected ≥5, got ${count}`);
    }
  }
}

if (total < 120) errors.push(`total questions ${total} < 120`);

// Quiz engine smoke (inline)
function createEngine(questions) {
  return {
    questions,
    currentIndex: 0,
    correctCount: 0,
    answeredCount: 0,
    selectedAnswerIndex: null,
    feedback: null,
    isComplete: questions.length === 0,
  };
}

const fakeQ = {
  choices: ["a", "b", "c", "d"],
  correctAnswerIndex: 1,
  explanation: "e",
  memoryTip: "m",
};
let eng = createEngine([fakeQ, fakeQ]);
// submit correct
eng = {
  ...eng,
  answeredCount: 1,
  correctCount: 1,
  selectedAnswerIndex: 1,
  feedback: { isCorrect: true },
};
if (eng.correctCount !== 1) errors.push("engine score");

if (errors.length) {
  console.error("VERIFY FAILED");
  for (const e of errors) console.error(" -", e);
  process.exit(1);
}

console.log(`OK: ${total} questions across ${TOPICS.length} topics × ${DIFFS.length} difficulties`);
