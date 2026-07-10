"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Difficulty, QuizAttempt, QuizQuestion } from "@/lib/types";
import {
  createAttempt,
  loadAttempts,
  loadSoundEnabled,
  saveAttempts,
  saveSoundEnabled,
} from "@/lib/score-store";
import { buildScoreSummary } from "@/lib/score-summary";
import { playSound, type SoundEffect } from "@/lib/sound";

const SESSION_KEY = "goatwise.activeSession";

interface AppContextValue {
  attempts: QuizAttempt[];
  soundEnabled: boolean;
  hydrated: boolean;
  recordAttempt: (
    difficulty: Difficulty,
    correctCount: number,
    totalCount: number,
  ) => QuizAttempt;
  resetScores: () => void;
  setSoundEnabled: (enabled: boolean) => void;
  play: (effect: SoundEffect) => void;
  summary: ReturnType<typeof buildScoreSummary>;
  session: QuizSession | null;
  startSession: (session: QuizSession) => void;
  clearSession: () => void;
  updateSession: (session: QuizSession) => void;
}

export interface QuizSession {
  difficulty: Difficulty;
  category: string;
  displayTitle: string;
  questions: QuizQuestion[];
  currentIndex: number;
  correctCount: number;
  answeredCount: number;
  selectedAnswerIndex: number | null;
  feedback: QuizSessionFeedback | null;
  isComplete: boolean;
  recorded: boolean;
}

export interface QuizSessionFeedback {
  isCorrect: boolean;
  selectedAnswer: string;
  correctAnswer: string;
  explanation: string;
  memoryTip: string;
}

const AppContext = createContext<AppContextValue | null>(null);

function loadSession(): QuizSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as QuizSession;
  } catch {
    sessionStorage.removeItem(SESSION_KEY);
    return null;
  }
}

function persistSession(session: QuizSession | null) {
  if (typeof window === "undefined") return;
  if (!session) {
    sessionStorage.removeItem(SESSION_KEY);
    return;
  }
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function AppProviders({ children }: { children: ReactNode }) {
  const [attempts, setAttempts] = useState<QuizAttempt[]>([]);
  const [soundEnabled, setSoundEnabledState] = useState(true);
  const [hydrated, setHydrated] = useState(false);
  const [session, setSessionState] = useState<QuizSession | null>(null);

  useEffect(() => {
    setAttempts(loadAttempts());
    setSoundEnabledState(loadSoundEnabled());
    setSessionState(loadSession());
    setHydrated(true);
  }, []);

  const startSession = useCallback((next: QuizSession) => {
    setSessionState(next);
    persistSession(next);
  }, []);

  const updateSession = useCallback((next: QuizSession) => {
    setSessionState(next);
    persistSession(next);
  }, []);

  const clearSession = useCallback(() => {
    setSessionState(null);
    persistSession(null);
  }, []);

  const recordAttempt = useCallback(
    (difficulty: Difficulty, correctCount: number, totalCount: number) => {
      const attempt = createAttempt(difficulty, correctCount, totalCount);
      setAttempts((prev) => {
        const next = [attempt, ...prev];
        saveAttempts(next);
        return next;
      });
      return attempt;
    },
    [],
  );

  const resetScores = useCallback(() => {
    setAttempts([]);
    saveAttempts([]);
  }, []);

  const setSoundEnabled = useCallback((enabled: boolean) => {
    setSoundEnabledState(enabled);
    saveSoundEnabled(enabled);
  }, []);

  const play = useCallback(
    (effect: SoundEffect) => {
      void playSound(effect, soundEnabled);
    },
    [soundEnabled],
  );

  const summary = useMemo(() => buildScoreSummary(attempts), [attempts]);

  const value = useMemo<AppContextValue>(
    () => ({
      attempts,
      soundEnabled,
      hydrated,
      recordAttempt,
      resetScores,
      setSoundEnabled,
      play,
      summary,
      session,
      startSession,
      clearSession,
      updateSession,
    }),
    [
      attempts,
      soundEnabled,
      hydrated,
      recordAttempt,
      resetScores,
      setSoundEnabled,
      play,
      summary,
      session,
      startSession,
      clearSession,
      updateSession,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProviders");
  return ctx;
}
