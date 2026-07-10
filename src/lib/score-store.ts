import type { Difficulty, QuizAttempt } from "./types";
import { buildScoreSummary } from "./score-summary";

export const ATTEMPTS_KEY = "goatwise.quizAttempts";
export const SOUND_KEY = "goatwise.soundEffectsEnabled";

function canUseStorage(): boolean {
  return typeof window !== "undefined" && typeof localStorage !== "undefined";
}

export function loadAttempts(): QuizAttempt[] {
  if (!canUseStorage()) return [];
  try {
    const raw = localStorage.getItem(ATTEMPTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as QuizAttempt[];
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch {
    localStorage.removeItem(ATTEMPTS_KEY);
    return [];
  }
}

export function saveAttempts(attempts: QuizAttempt[]): void {
  if (!canUseStorage()) return;
  localStorage.setItem(ATTEMPTS_KEY, JSON.stringify(attempts));
}

export function createAttempt(
  difficulty: Difficulty,
  correctCount: number,
  totalCount: number,
): QuizAttempt {
  return {
    id: crypto.randomUUID(),
    date: new Date().toISOString(),
    difficulty,
    correctCount,
    totalCount,
  };
}

export function loadSoundEnabled(): boolean {
  if (!canUseStorage()) return true;
  const raw = localStorage.getItem(SOUND_KEY);
  if (raw === null) return true;
  return raw === "true";
}

export function saveSoundEnabled(enabled: boolean): void {
  if (!canUseStorage()) return;
  localStorage.setItem(SOUND_KEY, String(enabled));
}

export { buildScoreSummary };
