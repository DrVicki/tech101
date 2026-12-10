import { useMemo, useState } from "react";
import type { Drill, QuizQuestion, SequenceStep } from "../data/quests";
import { MODULES } from "../data/course";
import { usePlayer } from "../context/PlayerContext";
import { Icon } from "./Icon";

type DrillBoxProps = {
  drill: Drill;
  cleared: boolean;
  onClear: () => void;
};

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  let seed = 7;
  for (let i = copy.length - 1; i > 0; i -= 1) {
    seed = (seed * 9301 + 49297) % 233280;
    const j = Math.floor((seed / 233280) * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  if (copy.length > 1 && copy.every((item, index) => item === items[index])) {
    copy.push(copy.shift() as T);
  }
  return copy;
}

function DrillFrame({
  title,
  instructions,
  progress,
  children,
  footer,
}: {
  title: string;
  instructions: string;
  progress: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <div className="drill">
      <div className="drill-head">
        <div>
          <span className="eyebrow">MINI-GAME // DRILL</span>
          <h3>{title}</h3>
        </div>
        <span className="drill-progress">{progress}</span>
      </div>
      <p className="drill-instructions">{instructions}</p>
      <div className="drill-body">{children}</div>
      {footer ? <div className="drill-footer">{footer}</div> : null}
    </div>
  );
}

function Feedback({ ok, children }: { ok: boolean; children: React.ReactNode }) {
  return (
    <div className={`feedback ${ok ? "is-ok" : "is-bad"}`} role="status">
      <span className="feedback-stamp">{ok ? "HIT" : "MISS"}</span>
      <p>{children}</p>
    </div>
  );
}

function ClearedCard({ onReplay, label }: { onReplay: () => void; label: string }) {
  return (
    <div className="drill-cleared">
      <div className="drill-cleared-icon">
        <Icon name="check" size={26} />
      </div>
      <div>
        <span className="eyebrow">DRILL CLEARED</span>
        <h3>{label}</h3>
        <p>You already ran this drill. Replay it any time — no XP is lost.</p>
      </div>
      <button type="button" className="btn btn-ghost btn-sm" onClick={onReplay}>
        REPLAY DRILL
      </button>
    </div>
  );
}

function TrueFalseDrill({ drill, onClear }: { drill: Extract<Drill, { kind: "truefalse" }>; onClear: () => void }) {
  const { playSound } = usePlayer();
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const statement = drill.statements[index];

  function choose(value: boolean) {
    if (choice !== null) return;
    setChoice(value);
    if (value === statement.answer) {
      setScore((s) => s + 1);
      playSound("correct");
    } else {
      playSound("wrong");
    }
  }

  function next() {
    if (index === drill.statements.length - 1) {
      setDone(true);
      playSound("complete");
      return;
    }
    setIndex((i) => i + 1);
    setChoice(null);
  }

  if (done) {
    return (
      <DrillFrame title={drill.title} instructions={drill.instructions} progress="CLEARED">
        <div className="drill-summary">
          <span className="drill-score">
            {score}/{drill.statements.length}
          </span>
          <h4>Calls correct.</h4>
          <p>The score is for you, not the gradebook. What matters is the explanation on each call.</p>
          <button type="button" className="btn btn-primary" onClick={onClear}>
            DRILL CLEARED <Icon name="check" size={16} />
          </button>
        </div>
      </DrillFrame>
    );
  }

  return (
    <DrillFrame
      title={drill.title}
      instructions={drill.instructions}
      progress={`${index + 1} / ${drill.statements.length}`}
    >
      <div className="tf-statement">
        <span className="tf-quote">“</span>
        <p>{statement.text}</p>
      </div>
      <div className="tf-buttons">
        <button
          type="button"
          className={`tf-btn ${choice === true ? "is-picked" : ""}`}
          onClick={() => choose(true)}
          disabled={choice !== null}
        >
          TRUE
        </button>
        <button
          type="button"
          className={`tf-btn ${choice === false ? "is-picked" : ""}`}
          onClick={() => choose(false)}
          disabled={choice !== null}
        >
          FALSE
        </button>
      </div>
      {choice !== null ? (
        <>
          <Feedback ok={choice === statement.answer}>{statement.explain}</Feedback>
          <button type="button" className="btn btn-primary" onClick={next}>
            {index === drill.statements.length - 1 ? "FINISH DRILL" : "NEXT STATEMENT"} <Icon name="arrow" size={16} />
          </button>
        </>
      ) : null}
    </DrillFrame>
  );
}

function ChoiceDrill({ drill, onClear }: { drill: Extract<Drill, { kind: "choice" }>; onClear: () => void }) {
  const { playSound } = usePlayer();
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [locked, setLocked] = useState(false);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const question = drill.questions[index];
  const correct = selected === question.answer;

  function lock() {
    if (selected === null || locked) return;
    setLocked(true);
    if (selected === question.answer) {
      setScore((s) => s + 1);
      playSound("correct");
    } else {
      playSound("wrong");
    }
  }

  function next() {
    if (index === drill.questions.length - 1) {
      setDone(true);
      playSound("complete");
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
    setLocked(false);
  }

  if (done) {
    return (
      <DrillFrame title={drill.title} instructions={drill.instructions} progress="CLEARED">
        <div className="drill-summary">
          <span className="drill-score">
            {score}/{drill.questions.length}
          </span>
          <h4>Correct on the first lock.</h4>
          <p>If you missed one, reread that explanation before you enter the knowledge check.</p>
          <button type="button" className="btn btn-primary" onClick={onClear}>
            DRILL CLEARED <Icon name="check" size={16} />
          </button>
        </div>
      </DrillFrame>
    );
  }

  return (
    <DrillFrame
      title={drill.title}
      instructions={drill.instructions}
      progress={`${index + 1} / ${drill.questions.length}`}
    >
      <p className="quiz-question">{question.prompt}</p>
      <div className="quiz-options">
        {question.options.map((option, optionIndex) => {
          const isCorrect = optionIndex === question.answer;
          const state = locked ? (isCorrect ? "correct" : optionIndex === selected ? "wrong" : "dim") : optionIndex === selected ? "selected" : "";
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
          LOCK ANSWER
        </button>
      ) : (
        <>
          <Feedback ok={correct}>{question.explain}</Feedback>
          <button type="button" className="btn btn-primary" onClick={next}>
            {index === drill.questions.length - 1 ? "FINISH DRILL" : "NEXT QUESTION"} <Icon name="arrow" size={16} />
          </button>
        </>
      )}
    </DrillFrame>
  );
}

function SectorDrill({ drill, onClear }: { drill: Extract<Drill, { kind: "sector" }>; onClear: () => void }) {
  const { playSound } = usePlayer();
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const round = drill.rounds[index];
  const correct = selected === round.answer;

  function choose(moduleId: number) {
    if (selected !== null) return;
    setSelected(moduleId);
    if (moduleId === round.answer) {
      setScore((s) => s + 1);
      playSound("correct");
    } else {
      playSound("wrong");
    }
  }

  function next() {
    if (index === drill.rounds.length - 1) {
      setDone(true);
      playSound("complete");
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
  }

  if (done) {
    return (
      <DrillFrame title={drill.title} instructions={drill.instructions} progress="CLEARED">
        <div className="drill-summary">
          <span className="drill-score">
            {score}/{drill.rounds.length}
          </span>
          <h4>Sectors located.</h4>
          <p>Use the Course Map any time you need the full assignment list for a module.</p>
          <button type="button" className="btn btn-primary" onClick={onClear}>
            DRILL CLEARED <Icon name="check" size={16} />
          </button>
        </div>
      </DrillFrame>
    );
  }

  return (
    <DrillFrame
      title={drill.title}
      instructions={drill.instructions}
      progress={`${index + 1} / ${drill.rounds.length}`}
    >
      <div className="sector-prompt">
        <span className="eyebrow">TASK DETECTED</span>
        <p>{round.prompt}</p>
      </div>
      <div className="sector-grid">
        {MODULES.map((module) => {
          const state = selected === null ? "" : module.id === round.answer ? "correct" : module.id === selected ? "wrong" : "dim";
          return (
            <button
              key={module.id}
              type="button"
              className={`sector-btn ${state}`}
              onClick={() => choose(module.id)}
              disabled={selected !== null}
            >
              <span className="sector-num">M{String(module.id).padStart(2, "0")}</span>
              <span className="sector-name">{module.title}</span>
            </button>
          );
        })}
      </div>
      {selected !== null ? (
        <>
          <Feedback ok={correct}>
            {round.explain} {!correct ? `You picked Module ${selected}.` : null}
          </Feedback>
          <button type="button" className="btn btn-primary" onClick={next}>
            {index === drill.rounds.length - 1 ? "FINISH DRILL" : "NEXT TASK"} <Icon name="arrow" size={16} />
          </button>
        </>
      ) : null}
    </DrillFrame>
  );
}

function SequenceDrill({ drill, onClear }: { drill: Extract<Drill, { kind: "sequence" }>; onClear: () => void }) {
  const { playSound } = usePlayer();
  const pool = useMemo(() => shuffle(drill.steps), [drill.steps]);
  const [sequence, setSequence] = useState<SequenceStep[]>([]);
  const [result, setResult] = useState<"idle" | "wrong" | "right">("idle");
  const [missAt, setMissAt] = useState<number | null>(null);

  const available = pool.filter((step) => !sequence.some((picked) => picked.id === step.id));

  function add(step: SequenceStep) {
    if (result === "right") return;
    setResult("idle");
    setMissAt(null);
    setSequence((current) => [...current, step]);
  }

  function undo() {
    setResult("idle");
    setMissAt(null);
    setSequence((current) => current.slice(0, -1));
  }

  function check() {
    const wrongIndex = sequence.findIndex((step, i) => step.id !== drill.steps[i].id);
    if (wrongIndex === -1 && sequence.length === drill.steps.length) {
      setResult("right");
      playSound("complete");
    } else {
      setResult("wrong");
      setMissAt(wrongIndex);
      playSound("wrong");
    }
  }

  return (
    <DrillFrame
      title={drill.title}
      instructions={drill.instructions}
      progress={`${sequence.length} / ${drill.steps.length} PLACED`}
    >
      <div className="sequence-slots">
        {drill.steps.map((step, i) => {
          const picked = sequence[i];
          const bad = result === "wrong" && missAt === i;
          return (
            <div key={step.id} className={`sequence-slot ${picked ? "is-filled" : ""} ${bad ? "is-bad" : ""}`}>
              <span className="slot-index">{i + 1}</span>
              <span className="slot-label">{picked ? picked.label : "EMPTY"}</span>
              <span className="slot-detail">{picked ? picked.detail : "Place the next move here."}</span>
            </div>
          );
        })}
      </div>
      <div className="sequence-pool">
        {available.map((step) => (
          <button key={step.id} type="button" className="chip-btn" onClick={() => add(step)} disabled={result === "right"}>
            <span>{step.label}</span>
            <small>{step.detail}</small>
          </button>
        ))}
        {available.length === 0 ? <p className="pool-empty">All five moves placed. Lock the order when you are ready.</p> : null}
      </div>
      {result === "right" ? (
        <Feedback ok>
          That is the loop: READ → CHECK → DO → DISCUSS → VERIFY. Run it every module week and the deadline stops
          being a surprise.
        </Feedback>
      ) : null}
      {result === "wrong" ? (
        <Feedback ok={false}>
          {missAt === -1
            ? "Place all five moves before locking the order."
            : `Position ${(missAt ?? 0) + 1} is not the next move. Undo back to there and think about what has to happen before the check.`}
        </Feedback>
      ) : null}
      <div className="drill-actions">
        <button type="button" className="btn btn-ghost btn-sm" onClick={undo} disabled={sequence.length === 0 || result === "right"}>
          UNDO LAST
        </button>
        {result === "right" ? (
          <button type="button" className="btn btn-primary" onClick={onClear}>
            DRILL CLEARED <Icon name="check" size={16} />
          </button>
        ) : (
          <button type="button" className="btn btn-primary" onClick={check} disabled={sequence.length !== drill.steps.length}>
            LOCK ORDER
          </button>
        )}
      </div>
    </DrillFrame>
  );
}

function MultiSelectDrill({ drill, onClear }: { drill: Extract<Drill, { kind: "multiselect" }>; onClear: () => void }) {
  const { playSound } = usePlayer();
  const [picked, setPicked] = useState<Set<string>>(new Set());
  const [checked, setChecked] = useState(false);
  const correct =
    picked.size === drill.options.filter((option) => option.correct).length &&
    drill.options.every((option) => option.correct === picked.has(option.id));

  function toggle(id: string) {
    setChecked(false);
    setPicked((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function runCheck() {
    setChecked(true);
    if (correct) {
      playSound("complete");
    } else {
      playSound("wrong");
    }
  }

  return (
    <DrillFrame
      title={drill.title}
      instructions={drill.instructions}
      progress={`${picked.size} SELECTED`}
    >
      <div className="multi-list">
        {drill.options.map((option) => {
          const isPicked = picked.has(option.id);
          const mark = checked ? (option.correct ? "correct" : isPicked ? "wrong" : "dim") : isPicked ? "selected" : "";
          return (
            <label key={option.id} className={`multi-item ${mark}`}>
              <input
                type="checkbox"
                checked={isPicked}
                onChange={() => toggle(option.id)}
                disabled={checked && correct}
              />
              <span className="multi-box" aria-hidden="true">
                {isPicked ? <Icon name="check" size={12} /> : null}
              </span>
              <span className="multi-copy">
                <span>{option.text}</span>
                {checked ? <small>{option.explain}</small> : null}
              </span>
            </label>
          );
        })}
      </div>
      {checked ? (
        <Feedback ok={correct}>
          {correct
            ? "Launch checklist confirmed. Calendar the Sundays, start Module 1, and protect the discussion points."
            : "Not yet. Select every move that belongs in a strong first week, and unselect the moves that waste it."}
        </Feedback>
      ) : null}
      <div className="drill-actions">
        {checked && correct ? (
          <button type="button" className="btn btn-primary" onClick={onClear}>
            DRILL CLEARED <Icon name="check" size={16} />
          </button>
        ) : (
          <button type="button" className="btn btn-primary" onClick={runCheck} disabled={picked.size === 0}>
            RUN PRE-FLIGHT CHECK
          </button>
        )}
      </div>
    </DrillFrame>
  );
}

export function DrillBox({ drill, cleared, onClear }: DrillBoxProps) {
  const [replay, setReplay] = useState(false);

  if (cleared && !replay) {
    return <ClearedCard label={drill.title} onReplay={() => setReplay(true)} />;
  }

  if (drill.kind === "truefalse") return <TrueFalseDrill drill={drill} onClear={onClear} />;
  if (drill.kind === "choice") return <ChoiceDrill drill={drill} onClear={onClear} />;
  if (drill.kind === "sector") return <SectorDrill drill={drill} onClear={onClear} />;
  if (drill.kind === "sequence") return <SequenceDrill drill={drill} onClear={onClear} />;
  return <MultiSelectDrill drill={drill} onClear={onClear} />;
}

export type { QuizQuestion };
