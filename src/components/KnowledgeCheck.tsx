import { useState } from "react";
import type { QuizQuestion } from "../data/quests";
import { usePlayer } from "../context/PlayerContext";
import { Icon } from "./Icon";

type KnowledgeCheckProps = {
  questions: QuizQuestion[];
  alreadyPassed: boolean;
  onPass: () => void;
  onContinue: () => void;
};

export function KnowledgeCheck({ questions, alreadyPassed, onPass, onContinue }: KnowledgeCheckProps) {
  const { playSound } = usePlayer();
  const [reviewing, setReviewing] = useState(!alreadyPassed);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [locked, setLocked] = useState(false);
  const [finished, setFinished] = useState(false);
  const [wrongTries, setWrongTries] = useState(0);
  const question = questions[index];
  const correct = selected === question.answer;

  function lock() {
    if (selected === null || locked) return;
    setLocked(true);
    if (selected === question.answer) {
      playSound("correct");
    } else {
      setWrongTries((n) => n + 1);
      playSound("wrong");
    }
  }

  function next() {
    if (index === questions.length - 1) {
      setFinished(true);
      onPass();
      playSound("complete");
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
    setLocked(false);
  }

  function retry() {
    setSelected(null);
    setLocked(false);
  }

  if (alreadyPassed && !reviewing) {
    return (
      <div className="check-cleared">
        <div className="check-cleared-head">
          <span className="check-stamp">PASSED</span>
          <span className="eyebrow">KNOWLEDGE CHECK</span>
        </div>
        <h3>Check cleared.</h3>
        <p>
          You already passed this check. The explanations are still here if you want a refresher before you write
          your reflection.
        </p>
        <div className="check-cleared-actions">
          <button type="button" className="btn btn-ghost" onClick={() => setReviewing(true)}>
            REVIEW QUESTIONS
          </button>
          <button type="button" className="btn btn-primary" onClick={onContinue}>
            GO TO LOG <Icon name="arrow" size={16} />
          </button>
        </div>
      </div>
    );
  }

  if (finished) {
    return (
      <div className="check-cleared">
        <div className="check-cleared-head">
          <span className="check-stamp">PASSED</span>
          <span className="eyebrow">KNOWLEDGE CHECK</span>
        </div>
        <h3>All {questions.length} checks cleared.</h3>
        <p>
          {wrongTries === 0
            ? "First-try clean run. You know this material."
            : `${wrongTries} retr${wrongTries === 1 ? "y" : "ies"} along the way. That is what the explanations are for.`}{" "}
          Next stop: write the reflection and claim your XP.
        </p>
        <div className="check-cleared-actions">
          <button type="button" className="btn btn-primary" onClick={onContinue}>
            LOG THE RUN <Icon name="arrow" size={16} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="check">
      <div className="check-head">
        <div>
          <span className="eyebrow">KNOWLEDGE CHECK // GATE</span>
          <h3>Pass to claim the quest.</h3>
        </div>
        <div className="check-dots" aria-label={`Question ${index + 1} of ${questions.length}`}>
          {questions.map((q, i) => (
            <span key={q.id} className={i < index ? "is-done" : i === index ? "is-current" : ""} />
          ))}
        </div>
      </div>
      <p className="check-instructions">
        Every answer must be correct before you can log the run. Wrong answers cost zero XP — read the explanation and
        try the same question again.
      </p>

      <div className="check-question">
        <span className="question-index">
          Q{String(index + 1).padStart(2, "0")} / {String(questions.length).padStart(2, "0")}
        </span>
        <p>{question.prompt}</p>
      </div>

      <div className="quiz-options">
        {question.options.map((option, optionIndex) => {
          const state = locked
            ? optionIndex === question.answer
              ? "correct"
              : optionIndex === selected
                ? "wrong"
                : "dim"
            : optionIndex === selected
              ? "selected"
              : "";
          return (
            <button
              key={option}
              type="button"
              className={`quiz-option ${state}`}
              onClick={() => setSelected(optionIndex)}
              disabled={locked}
            >
              <span className="option-letter">{String.fromCharCode(65 + optionIndex)}</span>
              <span>{option}</span>
            </button>
          );
        })}
      </div>

      {!locked ? (
        <button type="button" className="btn btn-primary" onClick={lock} disabled={selected === null}>
          CHECK ANSWER
        </button>
      ) : (
        <div className={`feedback ${correct ? "is-ok" : "is-bad"}`} role="status">
          <span className="feedback-stamp">{correct ? "PASS" : "RETRY"}</span>
          <p>{question.explain}</p>
          <div className="feedback-actions">
            {correct ? (
              <button type="button" className="btn btn-primary btn-sm" onClick={next}>
                {index === questions.length - 1 ? "FINISH CHECK" : "NEXT QUESTION"} <Icon name="arrow" size={14} />
              </button>
            ) : (
              <button type="button" className="btn btn-primary btn-sm" onClick={retry}>
                TRY AGAIN
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
