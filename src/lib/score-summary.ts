import type { Difficulty, QuizAttempt, ScoreSummary } from "./types";

function startOfLocalDay(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

/** ISO week-of-year style match used by Calendar weekOfYear + yearForWeekOfYear */
function weekKey(d: Date): string {
  const date = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  // Thursday in current week decides the year
  const dayNum = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil(
    ((date.getTime() - yearStart.getTime()) / 86400000 + 1) / 7,
  );
  return `${date.getUTCFullYear()}-W${weekNo}`;
}

export function buildScoreSummary(
  attempts: QuizAttempt[],
  now: Date = new Date(),
): ScoreSummary {
  const todayStart = startOfLocalDay(now).getTime();
  const tomorrowStart = todayStart + 86400000;
  const thisWeek = weekKey(now);

  const todayAttempts = attempts.filter((a) => {
    const t = new Date(a.date).getTime();
    return t >= todayStart && t < tomorrowStart;
  });

  const weekAttempts = attempts.filter((a) => weekKey(new Date(a.date)) === thisWeek);

  const correctToday = todayAttempts.reduce((s, a) => s + a.correctCount, 0);
  const questionsToday = todayAttempts.reduce((s, a) => s + a.totalCount, 0);
  const correctThisWeek = weekAttempts.reduce((s, a) => s + a.correctCount, 0);
  const questionsThisWeek = weekAttempts.reduce((s, a) => s + a.totalCount, 0);

  let bestDifficultyToday: Difficulty | null = null;
  if (todayAttempts.length > 0) {
    const best = todayAttempts.reduce((prev, curr) => {
      if (curr.correctCount === prev.correctCount) {
        return curr.difficulty < prev.difficulty ? curr : prev;
      }
      return curr.correctCount > prev.correctCount ? curr : prev;
    });
    bestDifficultyToday = best.difficulty;
  }

  return {
    correctToday,
    questionsToday,
    correctThisWeek,
    questionsThisWeek,
    attemptsToday: todayAttempts.length,
    attemptsThisWeek: weekAttempts.length,
    bestDifficultyToday,
    todayPercent: questionsToday > 0 ? correctToday / questionsToday : 0,
    weekPercent: questionsThisWeek > 0 ? correctThisWeek / questionsThisWeek : 0,
  };
}
