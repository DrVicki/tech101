import { useState } from "react";
import { CATEGORIES, GRADE_SCALE } from "../data/course";
import { usePlayer } from "../context/PlayerContext";
import { clampScore, earnedPoints, letterFor, percentage, pointsNeededFor, TOTAL_POINTS } from "../lib/grades";
import { Icon } from "./Icon";

type Target = "A" | "B" | "C" | "D";

export function GradeLab() {
  const { state, setGrade } = usePlayer();
  const [target, setTarget] = useState<Target>("A");
  const points = earnedPoints(state.grades);
  const percent = percentage(points);
  const letter = letterFor(points);
  const needed = pointsNeededFor(target, points);
  const targetMin = GRADE_SCALE.find((row) => row.letter === target)?.min ?? 900;

  function reset() {
    for (const category of CATEGORIES) setGrade(category.id, 0);
  }

  function maxOut() {
    for (const category of CATEGORIES) setGrade(category.id, category.points);
  }

  return (
    <div className="grade-lab">
      <div className="grade-inputs">
        <div className="grade-inputs-head">
          <div>
            <span className="eyebrow">YOUR SCORES</span>
            <h2>Drop in what you have earned.</h2>
          </div>
          <div className="grade-actions">
            <button type="button" className="btn btn-ghost btn-sm" onClick={maxOut}>
              MAX OUT
            </button>
            <button type="button" className="btn btn-ghost btn-sm" onClick={reset}>
              RESET
            </button>
          </div>
        </div>

        <div className="grade-rows">
          {CATEGORIES.map((category) => {
            const score = clampScore(state.grades[category.id] ?? 0, category.points);
            const fill = (score / category.points) * 100;
            return (
              <div key={category.id} className={`grade-row accent-${category.accent}`}>
                <div className="grade-row-label">
                  <label htmlFor={`grade-${category.id}`}>{category.label}</label>
                  <span>{category.breakdown}</span>
                </div>
                <div className="grade-row-input">
                  <input
                    id={`grade-${category.id}`}
                    type="number"
                    inputMode="numeric"
                    min={0}
                    max={category.points}
                    step={1}
                    value={score}
                    onChange={(event) => setGrade(category.id, clampScore(Number(event.target.value), category.points))}
                  />
                  <span>/ {category.points}</span>
                </div>
                <div className="grade-row-bar" aria-hidden="true">
                  <span style={{ width: `${fill}%` }} />
                </div>
              </div>
            );
          })}
        </div>
        <p className="source-note">
          This is a planning tool, not the official gradebook. The syllabus is the source of truth for points and
          weights.
        </p>
      </div>

      <aside className="grade-summary" aria-live="polite">
        <span className="eyebrow">PROJECTED GRADE</span>
        <div className={`grade-letter grade-${letter}`}>{letter}</div>
        <div className="grade-percent">{percent.toFixed(1)}%</div>
        <div className="grade-points">
          {points} <span>/ {TOTAL_POINTS} POINTS</span>
        </div>
        <div className="grade-bar" aria-hidden="true">
          <span style={{ width: `${percent}%` }} />
          {[90, 80, 70, 60].map((tick) => (
            <i key={tick} style={{ left: `${tick}%` }} />
          ))}
        </div>

        <div className="grade-target">
          <span className="eyebrow">TARGET GRADE</span>
          <div className="target-buttons">
            {(["A", "B", "C", "D"] as Target[]).map((option) => (
              <button
                key={option}
                type="button"
                className={target === option ? "is-active" : ""}
                onClick={() => setTarget(option)}
                aria-pressed={target === option}
              >
                {option}
              </button>
            ))}
          </div>
          {points >= targetMin ? (
            <p className="target-message is-hit">
              <Icon name="check" size={16} /> {target} target hit. {TOTAL_POINTS - points} points still on the table.
            </p>
          ) : (
            <p className="target-message">
              <Icon name="target" size={16} /> {needed} points to a {target}. You can still earn {TOTAL_POINTS - points}.
            </p>
          )}
        </div>

        <div className="grade-scale">
          <span className="eyebrow">NO ROUNDING</span>
          {GRADE_SCALE.map((row) => (
            <div key={row.letter} className={letter === row.letter ? "is-current" : ""}>
              <strong>{row.letter}</strong>
              <span>{row.range}</span>
              <em>{row.percent}</em>
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
}
