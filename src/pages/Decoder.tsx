import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ASSIGNMENT_TYPE_META, CATEGORIES, MODULES, type AssignmentType } from "../data/course";
import { Icon } from "../components/Icon";
import { SectionHead } from "../components/SectionHead";

const TYPE_FILTERS: { id: AssignmentType | "all"; label: string }[] = [
  { id: "all", label: "ALL TYPES" },
  { id: "discussion", label: "DISCUSSION" },
  { id: "knowledge", label: "KNOWLEDGE CHECK" },
  { id: "activity", label: "ACTIVITY" },
  { id: "ai", label: "AI INTEGRATION" },
  { id: "reading", label: "READING" },
  { id: "career", label: "CAREER" },
  { id: "assessment", label: "ASSESSMENT" },
  { id: "flashcards", label: "FLASHCARDS" },
];

export function Decoder() {
  const [category, setCategory] = useState<string>("all");
  const [type, setType] = useState<AssignmentType | "all">("all");

  const visibleCategories = CATEGORIES.filter((item) => category === "all" || item.id === category);
  const maxWeight = Math.max(...CATEGORIES.map((item) => item.weight));

  const assignmentIndex = useMemo(
    () =>
      MODULES.flatMap((module) =>
        module.assignments.map((assignment) => ({
          ...assignment,
          moduleId: module.id,
          moduleTitle: module.title,
          due: module.dueShort,
        })),
      ),
    [],
  );

  const visibleAssignments = assignmentIndex.filter((item) => type === "all" || item.type === type);

  return (
    <main className="decoder-page">
      <header className="page-head">
        <span className="eyebrow">THE DECODER // 1,000 POINTS</span>
        <h1>Every assignment, translated.</h1>
        <p>
          Seven graded categories, nine assignment types, one gradebook. Pick a category to see what it is, how to win
          it, and the trap that eats points.
        </p>
        <div className="page-head-stats">
          <span>
            <strong>1,000</strong> TOTAL POINTS
          </span>
          <span>
            <strong>32.5%</strong> LARGEST CATEGORY
          </span>
          <span>
            <strong>0</strong> ROUNDING
          </span>
        </div>
      </header>

      <section className="filter-section">
        <div className="filter-label">
          <span className="eyebrow">FILTER THE GRADEBOOK</span>
          <Link to="/toolkit" className="text-link">
            OPEN THE GRADE LAB <Icon name="arrow" size={13} />
          </Link>
        </div>
        <div className="filter-row" role="group" aria-label="Filter by graded category">
          <button
            type="button"
            className={`filter-chip ${category === "all" ? "is-active" : ""}`}
            onClick={() => setCategory("all")}
          >
            ALL CATEGORIES
          </button>
          {CATEGORIES.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`filter-chip accent-${item.accent} ${category === item.id ? "is-active" : ""}`}
              onClick={() => setCategory(item.id)}
            >
              {item.short.toUpperCase()}
            </button>
          ))}
        </div>
      </section>

      <section className="category-grid" aria-label="Graded categories">
        {visibleCategories.map((item) => (
          <article key={item.id} className={`category-card accent-${item.accent}`}>
            <div className="category-top">
              <div>
                <span className="eyebrow">{item.breakdown}</span>
                <h2>{item.label}</h2>
              </div>
              <div className="category-score">
                <strong>{item.points}</strong>
                <span>PTS</span>
              </div>
            </div>
            <div className="weight-row">
              <div className="weight-track">
                <span style={{ width: `${(item.weight / maxWeight) * 100}%` }} />
              </div>
              <strong>{item.weight}%</strong>
            </div>
            <dl className="category-details">
              <div>
                <dt>WHAT IT IS</dt>
                <dd>{item.what}</dd>
              </div>
              <div>
                <dt>HOW TO WIN</dt>
                <dd>{item.win}</dd>
              </div>
              <div className="trap">
                <dt>THE TRAP</dt>
                <dd>{item.trap}</dd>
              </div>
            </dl>
            <div className="category-foot">
              <span>{item.modules}</span>
              <Link to="/toolkit" className="text-link">
                BUDGET IT <Icon name="arrow" size={12} />
              </Link>
            </div>
          </article>
        ))}
      </section>

      <section className="type-section">
        <SectionHead
          eyebrow="BY ASSIGNMENT TYPE"
          title="Find it in the wild."
          description="The same category can show up under different names in the course shell. Filter by type to see every instance in the eight modules."
          aside={<span className="result-count">{visibleAssignments.length} ITEMS</span>}
        />
        <div className="filter-row" role="group" aria-label="Filter by assignment type">
          {TYPE_FILTERS.map((filter) => (
            <button
              key={filter.id}
              type="button"
              className={`filter-chip ${type === filter.id ? "is-active" : ""}`}
              onClick={() => setType(filter.id)}
            >
              {filter.label}
            </button>
          ))}
        </div>
        <div className="type-list">
          {visibleAssignments.map((assignment) => {
            const meta = ASSIGNMENT_TYPE_META[assignment.type];
            return (
              <div key={`${assignment.moduleId}-${assignment.name}`} className="type-item">
                <span className={`type-tag accent-${meta.accent}`}>{meta.short}</span>
                <span className="type-name">{assignment.name}</span>
                {assignment.note ? <span className="type-note">{assignment.note}</span> : null}
                <Link to={`/map?module=${assignment.moduleId}`} className="type-module">
                  M{String(assignment.moduleId).padStart(2, "0")} · {assignment.due}
                </Link>
              </div>
            );
          })}
          {visibleAssignments.length === 0 ? (
            <p className="empty-state">No assignments of that type are listed in the published schedule.</p>
          ) : null}
        </div>
        <p className="source-note">
          Readings have no separate points listed in the syllabus. They are shown here because they are required
          preparation for the knowledge checks.
        </p>
      </section>

      <section className="points-table-section">
        <SectionHead
          eyebrow="THE OFFICIAL BOARD"
          title="The 1,000-point table."
          description="Straight from the syllabus, with the weights that produce your final letter grade."
        />
        <div className="points-table" role="table" aria-label="Grade categories">
          <div className="points-row points-head" role="row">
            <span role="columnheader">CATEGORY</span>
            <span role="columnheader">POINTS</span>
            <span role="columnheader">WEIGHT</span>
            <span role="columnheader">WHERE</span>
          </div>
          {CATEGORIES.map((item) => (
            <div className="points-row" role="row" key={item.id}>
              <span role="cell">{item.label}</span>
              <span role="cell" className="points-num">
                {item.points}
              </span>
              <span role="cell">{item.weight}%</span>
              <span role="cell">{item.breakdown}</span>
            </div>
          ))}
          <div className="points-row points-total" role="row">
            <span role="cell">TOTAL</span>
            <span role="cell" className="points-num">
              1,000
            </span>
            <span role="cell">100%</span>
            <span role="cell">7 graded categories</span>
          </div>
        </div>
      </section>
    </main>
  );
}
