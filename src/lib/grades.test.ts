import { describe, expect, it } from "vitest";
import { CATEGORIES } from "../data/course";
import {
  TOTAL_POINTS,
  clampScore,
  earnedPoints,
  letterFor,
  percentage,
  pointsNeededFor,
} from "./grades";

describe("TECH101 grade math", () => {
  it("keeps the seven categories at exactly 1,000 points", () => {
    expect(TOTAL_POINTS).toBe(1000);
    expect(CATEGORIES.reduce((sum, category) => sum + category.points, 0)).toBe(1000);
  });

  it("clamps scores to a whole number inside each category", () => {
    expect(clampScore(-20, 205)).toBe(0);
    expect(clampScore(999, 205)).toBe(205);
    expect(clampScore(Number.NaN, 325)).toBe(0);
    expect(clampScore(12.6, 20)).toBe(13);
  });

  it("sums earned points without exceeding category maxima", () => {
    const full = Object.fromEntries(CATEGORIES.map((category) => [category.id, category.points]));
    expect(earnedPoints(full)).toBe(1000);
    expect(earnedPoints({ ...full, discussions: 500 })).toBe(1000);
    expect(earnedPoints({ objective: 5, discussions: 205 })).toBe(210);
  });

  it("applies letter bands at the exact thresholds with no rounding", () => {
    expect(letterFor(1000)).toBe("A");
    expect(letterFor(900)).toBe("A");
    expect(letterFor(899)).toBe("B");
    expect(letterFor(800)).toBe("B");
    expect(letterFor(799)).toBe("C");
    expect(letterFor(700)).toBe("C");
    expect(letterFor(699)).toBe("D");
    expect(letterFor(600)).toBe("D");
    expect(letterFor(599)).toBe("F");
    expect(letterFor(0)).toBe("F");
  });

  it("reports percentage and the points still needed for a band", () => {
    expect(percentage(450)).toBe(45);
    expect(percentage(0)).toBe(0);
    expect(pointsNeededFor("A", 850)).toBe(50);
    expect(pointsNeededFor("A", 950)).toBe(0);
    expect(pointsNeededFor("C", 640)).toBe(60);
  });
});
