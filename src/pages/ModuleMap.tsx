import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ASSIGNMENT_TYPE_META, MODULES, SCHEDULE } from "../data/course";
import { Icon } from "../components/Icon";
import { SectionHead } from "../components/SectionHead";
import { MAP_ART } from "../lib/assets";

function pointSummary(moduleId: number): string[] {
  switch (moduleId) {
    case 1:
      return ["Course Objective · 5 pts", "Discussion · 25 pts"];
    case 2:
    case 3:
      return ["Discussion · 30 pts", "Knowledge checks · 60 pts total", "Activities · 70 pts total"];
    case 4:
      return ["Discussion · 30 pts", "Knowledge checks · 60 pts total", "AI Integration · 70 pts total"];
    case 5:
      return [
        "Discussion · 30 pts",
        "Knowledge checks · 60 pts total",
        "Activity · 35 pts",
        "AI Integration · 35 pts",
      ];
    case 6:
      return [
        "Discussion · 30 pts",
        "Knowledge checks · 60 pts total",
        "Activities · 70 pts total",
        "Post Assessment · 95 pts (due M8)",
      ];
    case 7:
      return ["Discussion · 30 pts", "Knowledge checks · 25 pts total", "Career Task · 20 pts"];
    default:
      return ["Post Assessment · 95 pts"];
  }
}

export function ModuleMap() {
  const [params, setParams] = useSearchParams();
  const fromUrl = Number(params.get("module"));
  const [open, setOpen] = useState<number | null>(
    MODULES.some((m) => m.id === fromUrl) ? fromUrl : 1,
  );

  useEffect(() => {
    const id = Number(params.get("module"));
    if (MODULES.some((m) => m.id === id)) setOpen(id);
  }, [params]);

  function toggle(id: number) {
    const next = open === id ? null : id;
    setOpen(next);
    if (next) setParams({ module: String(next) }, { replace: true });
  }

  return (
    <main className="map-page">
      <section className="map-hero">
        <img src={MAP_ART} alt="" aria-hidden="true" />
        <div className="map-hero-overlay">
          <span className="eyebrow">THE WORLD // 8 SECTORS</span>
          <h1>COURSE MAP</h1>
          <p>Every module, every assignment, every published due date — pulled from the TECH101 syllabus.</p>
          <div className="map-hero-meta">
            <span>M01 → M08</span>
            <span>JAN 10 → MAR 27, 2027</span>
            <span>1,000 POINTS</span>
          </div>
        </div>
      </section>

      <section className="map-intro">
        <div>
          <span className="eyebrow">TAP A SECTOR TO OPEN IT</span>
          <h2>Eight modules. One stack.</h2>
        </div>
        <p>
          Each module adds one layer and repeats the same weekly rhythm. The due dates below are the published
          schedule; the post assessment date is the one thing you must confirm in your course shell.
        </p>
        <Link to="/decode" className="btn btn-ghost">
          OPEN THE DECODER <Icon name="arrow" size={14} />
        </Link>
      </section>

      <section className="module-list" aria-label="Modules">
        {MODULES.map((module) => {
          const isOpen = open === module.id;
          return (
            <article key={module.id} className={`module-row accent-${module.accent} ${isOpen ? "is-open" : ""}`}>
              <button
                type="button"
                className="module-row-head"
                onClick={() => toggle(module.id)}
                aria-expanded={isOpen}
                aria-controls={`module-${module.id}`}
              >
                <span className="module-node">
                  <span className="module-node-num">{String(module.id).padStart(2, "0")}</span>
                  <span className="module-node-label">MODULE</span>
                </span>
                <span className="module-row-title">
                  <strong>{module.title}</strong>
                  <span>{module.tagline}</span>
                </span>
                <span className="module-row-due">
                  <Icon name="clock" size={13} /> {module.dueShort}
                </span>
                <span className="module-row-toggle" aria-hidden="true">
                  <Icon name={isOpen ? "close" : "arrow"} size={16} />
                </span>
              </button>

              {isOpen ? (
                <div className="module-detail" id={`module-${module.id}`}>
                  <div className="module-detail-grid">
                    <div>
                      <span className="eyebrow">FOCUS</span>
                      <p className="module-focus">{module.focus}</p>
                      <div className="tag-row">
                        {module.topics.map((topic) => (
                          <span key={topic} className="tag">
                            {topic}
                          </span>
                        ))}
                      </div>
                      <div className="points-row">
                        {pointSummary(module.id).map((point) => (
                          <span key={point} className="points-chip">
                            {point}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="module-due-card">
                      <span className="eyebrow">DUE</span>
                      <strong>{module.due}</strong>
                      {module.note ? <p>{module.note}</p> : null}
                    </div>
                  </div>

                  <div className="assignment-list">
                    <span className="eyebrow">ASSIGNMENTS IN THIS SECTOR</span>
                    <ul>
                      {module.assignments.map((assignment) => {
                        const meta = ASSIGNMENT_TYPE_META[assignment.type];
                        return (
                          <li key={assignment.name}>
                            <span className={`type-tag accent-${meta.accent}`}>{meta.short}</span>
                            <span>{assignment.name}</span>
                            {assignment.note ? <small>{assignment.note}</small> : null}
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  <div className="module-actions">
                    <Link to={`/toolkit?tab=loop&module=${module.id}`} className="text-link">
                      PLAN THIS WEEK <Icon name="arrow" size={13} />
                    </Link>
                    <Link to="/decode" className="text-link">
                      DECODE THE ASSIGNMENT TYPES <Icon name="arrow" size={13} />
                    </Link>
                  </div>
                </div>
              ) : null}
            </article>
          );
        })}
      </section>

      <section className="schedule-section">
        <SectionHead
          eyebrow="THE PUBLISHED RUNWAY"
          title="Due dates, in order."
          description="Every published deadline is 11:59 pm. The flashcard deadline is the one Saturday on the calendar."
        />
        <div className="schedule-table" role="table" aria-label="Assignment schedule">
          <div className="schedule-row schedule-head" role="row">
            <span role="columnheader">DATE</span>
            <span role="columnheader">SECTOR</span>
            <span role="columnheader">WHAT IS DUE</span>
          </div>
          {SCHEDULE.map((row) => (
            <div className="schedule-row" role="row" key={`${row.date}-${row.module}`}>
              <span role="cell" className="schedule-date">
                {row.date}
                {row.date.startsWith("Sun") || row.date.startsWith("Sat") ? <em>11:59 pm</em> : null}
              </span>
              <span role="cell" className="schedule-module">
                {row.module}
              </span>
              <span role="cell">{row.items}</span>
            </div>
          ))}
        </div>
        <p className="source-note">
          Source: TECH101 course syllabus assignment schedule. The Module 8 post assessment date is not listed; confirm
          it in your course before you plan around it.
        </p>
      </section>
    </main>
  );
}
