export type Difficulty = "easy" | "medium" | "hard";

export const DIFFICULTIES: Difficulty[] = ["easy", "medium", "hard"];

export const DIFFICULTY_META: Record<
  Difficulty,
  { title: string; subtitle: string }
> = {
  easy: { title: "Easy", subtitle: "Good warm-up questions" },
  medium: { title: "Medium", subtitle: "Practice show-day details" },
  hard: { title: "Hard", subtitle: "Challenge round" },
};

export type QuestionImageKind =
  | "anatomy"
  | "goatParts"
  | "feed"
  | "health"
  | "showmanship"
  | "equipment"
  | "water"
  | "breeds";

export type GoatPartId =
  | "poll"
  | "withers"
  | "chine"
  | "loin"
  | "rump"
  | "heartGirth"
  | "barrel"
  | "flank"
  | "foreUdderAttachment"
  | "rearUdderAttachment"
  | "medialSuspensoryLigament"
  | "pastern"
  | "hock"
  | "stifle"
  | "brisket";

export interface GoatPartVisualPrompt {
  targetPart: GoatPartId;
  pointerStyle?: "arrow";
}

export interface QuizQuestion {
  id: string;
  difficulty: Difficulty;
  category: string;
  prompt: string;
  choices: string[];
  correctAnswerIndex: number;
  explanation: string;
  memoryTip: string;
  imageKind: QuestionImageKind;
  visualPrompt?: GoatPartVisualPrompt;
}

export interface AnswerFeedback {
  isCorrect: boolean;
  selectedAnswer: string;
  correctAnswer: string;
  explanation: string;
  memoryTip: string;
}

export interface QuizAttempt {
  id: string;
  date: string; // ISO
  difficulty: Difficulty;
  correctCount: number;
  totalCount: number;
}

export interface ScoreSummary {
  correctToday: number;
  questionsToday: number;
  correctThisWeek: number;
  questionsThisWeek: number;
  attemptsToday: number;
  attemptsThisWeek: number;
  bestDifficultyToday: Difficulty | null;
  todayPercent: number;
  weekPercent: number;
}

export interface QuestionSeed {
  prompt: string;
  answer: string;
  distractors: string[];
  explanation: string;
  memoryTip: string;
  visualPrompt?: GoatPartVisualPrompt;
}

export function correctAnswer(question: QuizQuestion): string {
  return question.choices[question.correctAnswerIndex] ?? "";
}
