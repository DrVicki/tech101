import { CATEGORIES, GRADE_SCALE, type GradeCategory } from "../data/course";

export type Letter = "A" | "B" | "C" | "D" | "F";

export const TOTAL_POINTS = CATEGORIES.reduce((sum, category) => sum + category.points, 0);

export function clampScore(value: number, max: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(max, Math.round(value)));
}

export function earnedPoints(grades: Record<string, number>, categories: GradeCategory[] = CATEGORIES): number {
  return categories.reduce(
    (sum, category) => sum + clampScore(grades[category.id] ?? 0, category.points),
    0,
  );
}

export function percentage(points: number, total = TOTAL_POINTS): number {
  if (total <= 0) return 0;
  return (points / total) * 100;
}

export function letterFor(points: number): Letter {
  const band = GRADE_SCALE.find((row) => points >= row.min);
  return (band?.letter ?? "F") as Letter;
}

export function pointsNeededFor(letter: Letter, points: number): number {
  const band = GRADE_SCALE.find((row) => row.letter === letter);
  if (!band) return 0;
  return Math.max(0, band.min - points);
}

export function categoryPercent(grades: Record<string, number>, category: GradeCategory): number {
  const score = clampScore(grades[category.id] ?? 0, category.points);
  return category.points === 0 ? 0 : (score / category.points) * 100;
}
