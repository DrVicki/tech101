import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { MODULES } from "../data/course";
import { usePlayer } from "../context/PlayerContext";
import { Icon } from "./Icon";

type LoopStep = {
  title: string;
  kicker: string;
  detail: string;
  items: string[];
};

function buildSteps(moduleId: number): LoopStep[] {
  const module = MODULES.find((item) => item.id === moduleId) ?? MODULES[0];
  const readings = module.assignments.filter((a) => a.type === "reading");
  const checks = module.assignments.filter((a) => a.type === "knowledge");
  const work = module.assignments.filter((a) =>
    ["activity", "ai", "career", "objective"].includes(a.type),
  );
  const discussions = module.assignments.filter((a) => a.type === "discussion");
  const assessments = module.assignments.filter((a) => ["assessment", "flashcards"].includes(a.type));

  return [
    {
      title: "READ",
      kicker: "STEP 01",
      detail:
        readings.length > 0
          ? "Open the readings before anything else. Vocabulary first; the check assumes it."
          : moduleId === 8
            ? "No new reading is listed for Module 8. Review your returned checks and the flashcard decks."
            : "No reading is listed for this module. Start with the module overview.",
      items: readings.length > 0 ? readings.map((a) => a.name) : ["Module overview"],
    },
    {
      title: "CHECK",
      kicker: "STEP 02",
      detail:
        checks.length > 0
          ? "Take the knowledge checks while the reading is fresh. Every miss has an explanation."
          : "No knowledge check is listed for this module.",
      items: checks.length > 0 ? checks.map((a) => a.name) : ["No check listed"],
    },
    {
      title: "DO",
      kicker: "STEP 03",
      detail:
        work.length > 0
          ? "Produce the evidence, then explain what you did and why. The explanation is where the points live."
          : "No hands-on task is listed. Use the time to review the previous module.",
      items: work.length > 0 ? work.map((a) => a.name) : ["No activity listed"],
    },
    {
      title: "DISCUSS",
      kicker: "STEP 04",
      detail:
        discussions.length > 0
          ? "Post the initial answer early, then reply with something a classmate can use."
          : "No discussion is listed for this module.",
      items: discussions.length > 0 ? discussions.map((a) => a.name) : ["No discussion listed"],
    },
    {
      title: "VERIFY",
      kicker: "STEP 05",
      detail: "Confirm every item is submitted — not drafted — before the deadline.",
      items: [
        module.due,
        ...assessments.map((a) => `${a.name}${a.note ? ` (${a.note})` : ""}`),
        "Open the gradebook and confirm the submission registered",
      ],
    },
  ];
}

export function WeeklyLoop() {
  const [params] = useSearchParams();
  const { state, toggleLoopStep, pushToast } = usePlayer();
  const fromUrl = Number(params.get("module"));
  const [selected, setSelected] = useState(MODULES.some((m) => m.id === fromUrl) ? fromUrl : 1);

  useEffect(() => {
    const id = Number(params.get("module"));
    if (MODULES.some((m) => m.id === id)) setSelected(id);
  }, [params]);

  const module = MODULES.find((item) => item.id === selected) ?? MODULES[0];
  const steps = buildSteps(module.id);
  const checked = state.loop[String(module.id)] ?? [false, false, false, false, false];
  const done = checked.filter(Boolean).length;
  const complete = done === 5;

  function toggle(index: number) {
    toggleLoopStep(module.id, index);
    if (!complete && done === 4) {
      pushToast({
        kind: "badge",
        title: "LOOP RUNNER",
        message: `Module ${module.id} is fully checked. That is the habit that earns the grade.`,
        icon: "check",
      });
    }
  }

  return (
    <div className="weekly-loop">
      <div className="loop-side">
        <span className="eyebrow">PICK A MODULE</span>
        <div className="loop-modules">
          {MODULES.map((item) => {
            const itemChecked = (state.loop[String(item.id)] ?? []).filter(Boolean).length;
            return (
              <button
                key={item.id}
                type="button"
                className={`loop-module ${selected === item.id ? "is-active" : ""} ${itemChecked === 5 ? "is-complete" : ""}`}
                onClick={() => setSelected(item.id)}
              >
                <span className="loop-module-num">M{String(item.id).padStart(2, "0")}</span>
                <span className="loop-module-title">{item.title}</span>
                <span className="loop-module-count">
                  {itemChecked}/5 {itemChecked === 5 ? <Icon name="check" size={12} /> : null}
                </span>
              </button>
            );
          })}
        </div>
        <div className="loop-note">
          <Icon name="flag" size={16} />
          <p>
            The loop is a planning aid. The course shell and syllabus are the source of truth for due dates and
            submissions.
          </p>
          <Link to={`/map?module=${module.id}`} className="text-link">
            SEE THIS MODULE <Icon name="arrow" size={12} />
          </Link>
        </div>
      </div>

      <div className="loop-main">
        <div className="loop-head">
          <div>
            <span className="eyebrow">MODULE {String(module.id).padStart(2, "0")} // WEEKLY LOOP</span>
            <h2>{module.title}</h2>
            <p>
              <Icon name="clock" size={14} /> {module.due}
            </p>
          </div>
          <div className={`loop-progress ${complete ? "is-complete" : ""}`}>
            <strong>{done}/5</strong>
            <span>{complete ? "COMPLETE" : "STEPS"}</span>
          </div>
        </div>
        <div className="loop-bar" aria-hidden="true">
          <span style={{ width: `${(done / 5) * 100}%` }} />
        </div>

        <div className="loop-steps">
          {steps.map((step, index) => (
            <label key={step.title} className={`loop-step ${checked[index] ? "is-checked" : ""}`}>
              <input type="checkbox" checked={checked[index]} onChange={() => toggle(index)} />
              <span className="loop-check" aria-hidden="true">
                {checked[index] ? <Icon name="check" size={14} /> : null}
              </span>
              <span className="loop-step-body">
                <span className="loop-step-top">
                  <span className="loop-kicker">{step.kicker}</span>
                  <strong>{step.title}</strong>
                </span>
                <span className="loop-detail">{step.detail}</span>
                <span className="loop-items">
                  {step.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </span>
              </span>
            </label>
          ))}
        </div>

        {complete ? (
          <div className="loop-complete">
            <Icon name="check" size={18} />
            <span>Module {module.id} loop complete. That is the weekly habit that earns the grade.</span>
          </div>
        ) : null}
      </div>
    </div>
  );
}
