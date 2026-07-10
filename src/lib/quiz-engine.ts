import type { AnswerFeedback, QuizQuestion } from "./types";
import { correctAnswer } from "./types";

export interface QuizEngineState {
  questions: QuizQuestion[];
  currentIndex: number;
  correctCount: number;
  answeredCount: number;
  selectedAnswerIndex: number | null;
  feedback: AnswerFeedback | null;
  isComplete: boolean;
}

export function createQuizEngine(questions: QuizQuestion[]): QuizEngineState {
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

export function currentQuestion(engine: QuizEngineState): QuizQuestion | null {
  if (engine.isComplete || !engine.questions[engine.currentIndex]) return null;
  return engine.questions[engine.currentIndex];
}

export function progressText(engine: QuizEngineState): string {
  if (engine.questions.length === 0) return "0 of 0";
  return `${Math.min(engine.currentIndex + 1, engine.questions.length)} of ${engine.questions.length}`;
}

export function progress(engine: QuizEngineState): number {
  if (engine.questions.length === 0) return 0;
  return engine.answeredCount / engine.questions.length;
}

export function submitAnswer(
  engine: QuizEngineState,
  index: number,
): { engine: QuizEngineState; feedback: AnswerFeedback } {
  const question = currentQuestion(engine);
  if (!question) {
    const fallback: AnswerFeedback = {
      isCorrect: false,
      selectedAnswer: "",
      correctAnswer: "",
      explanation: "This quiz is already complete.",
      memoryTip: "Start a new round to keep practicing.",
    };
    return {
      engine: { ...engine, feedback: fallback },
      feedback: fallback,
    };
  }

  const boundedIndex =
    index >= 0 && index < question.choices.length ? index : -1;
  const selectedAnswer =
    boundedIndex >= 0 ? question.choices[boundedIndex] : "";
  const isCorrect = boundedIndex === question.correctAnswerIndex;

  let answeredCount = engine.answeredCount;
  let correctCount = engine.correctCount;
  if (engine.selectedAnswerIndex === null) {
    answeredCount += 1;
    if (isCorrect) correctCount += 1;
  }

  const feedback: AnswerFeedback = {
    isCorrect,
    selectedAnswer,
    correctAnswer: correctAnswer(question),
    explanation: question.explanation,
    memoryTip: question.memoryTip,
  };

  return {
    engine: {
      ...engine,
      answeredCount,
      correctCount,
      selectedAnswerIndex: boundedIndex,
      feedback,
    },
    feedback,
  };
}

export function moveToNextQuestion(engine: QuizEngineState): QuizEngineState {
  if (engine.feedback === null) return engine;

  const nextIndex = engine.currentIndex + 1;
  if (nextIndex >= engine.questions.length) {
    return {
      ...engine,
      isComplete: true,
      currentIndex: engine.questions.length,
      selectedAnswerIndex: null,
      feedback: null,
    };
  }

  return {
    ...engine,
    currentIndex: nextIndex,
    selectedAnswerIndex: null,
    feedback: null,
  };
}
