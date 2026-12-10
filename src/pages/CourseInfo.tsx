import { Link } from "react-router-dom";
import {
  CATEGORIES,
  COURSE,
  GRADE_SCALE,
  INSTRUCTORS,
  OBJECTIVES,
  SCHEDULE,
} from "../data/course";
import { Icon } from "../components/Icon";
import { SectionHead } from "../components/SectionHead";

export function CourseInfo() {
  return (
    <main className="course-page">
      <header className="course-hero">
        <div>
          <span className="eyebrow">COURSE INTEL // SYLLABUS TRANSMISSION</span>
          <h1>TECH101</h1>
          <p className="course-hero-sub">TECHNOLOGY FUNDAMENTALS</p>
          <p className="course-hero-desc">{COURSE.description}</p>
          <div className="course-hero-actions">
            <Link to="/boot" className="btn btn-primary">
              START THE BOOT SEQUENCE <Icon name="arrow" size={16} />
            </Link>
            <Link to="/map" className="btn btn-ghost">
              OPEN THE COURSE MAP
            </Link>
          </div>
        </div>
        <div className="course-facts">
          <div>
            <span>COURSE CODE</span>
            <strong>{COURSE.code}</strong>
          </div>
          <div>
            <span>CREDENTIAL ALIGNMENT</span>
            <strong>{COURSE.credential}</strong>
          </div>
          <div>
            <span>TOTAL POINTS</span>
            <strong>1,000</strong>
          </div>
          <div>
            <span>PUBLISHED RUNWAY</span>
            <strong>{COURSE.scheduleWindow}</strong>
          </div>
        </div>
      </header>

      <section className="course-info-grid">
        <article className="info-card">
          <span className="eyebrow">WHO IT IS FOR</span>
          <h2>Description</h2>
          <p>{COURSE.description}</p>
        </article>
        <article className="info-card">
          <span className="eyebrow">BEFORE YOU START</span>
          <h2>Prerequisites</h2>
          <p>{COURSE.prerequisites}</p>
        </article>
        <article className="info-card">
          <span className="eyebrow">LOADOUT</span>
          <h2>Course materials</h2>
          <p>{COURSE.materials}</p>
        </article>
      </section>

      <section className="objectives-section">
        <SectionHead
          eyebrow="SEVEN COURSE OBJECTIVES"
          title="What you should be able to do."
          description="The syllabus maps each objective to a module. The eighth module is the cumulative post assessment."
        />
        <ol className="objective-list">
          {OBJECTIVES.map((objective, index) => (
            <li key={objective.text}>
              <span className="objective-num">{String(index + 1).padStart(2, "0")}</span>
              <span className="objective-text">{objective.text}</span>
              <span className="objective-module">M{String(objective.module).padStart(2, "0")}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="instructor-section">
        <SectionHead
          eyebrow="THE CREW"
          title="Three instructors. One course."
          description="Bios are reproduced from the supplied syllabus. No credentials have been added beyond what the syllabus states."
        />
        <div className="instructor-grid">
          {INSTRUCTORS.map((instructor) => (
            <article key={instructor.name} className={`instructor-card accent-${instructor.accent}`}>
              <div className="instructor-head">
                <div className="instructor-avatar">{instructor.initials}</div>
                <div>
                  <h3>{instructor.name}</h3>
                  <span>{instructor.role}</span>
                </div>
              </div>
              <div className="instructor-bio">
                {instructor.bio.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
        <p className="source-note">Contact information and office hours are posted in the course shell.</p>
      </section>

      <section className="course-schedule-section">
        <SectionHead
          eyebrow="THE PUBLISHED SCHEDULE"
          title="Dates on the wall."
          description="All published deadlines are 11:59 pm. The post assessment date is not printed in the supplied schedule; confirm it in your course."
        />
        <div className="schedule-table" role="table" aria-label="Course schedule">
          <div className="schedule-row schedule-head" role="row">
            <span role="columnheader">DATE</span>
            <span role="columnheader">MODULE</span>
            <span role="columnheader">ASSIGNMENTS</span>
          </div>
          {SCHEDULE.map((row) => (
            <div className="schedule-row" role="row" key={`${row.date}-${row.module}`}>
              <span role="cell" className="schedule-date">
                {row.date}
              </span>
              <span role="cell" className="schedule-module">
                {row.module}
              </span>
              <span role="cell">{row.items}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="grading-section">
        <SectionHead
          eyebrow="THE GRADEBOOK"
          title="1,000 points. Seven categories."
          description="Final grades are based on the percentage equivalent below and are not rounded to the next higher letter grade."
        />
        <div className="grading-grid">
          <div className="points-table" role="table" aria-label="Graded categories">
            <div className="points-row points-head" role="row">
              <span role="columnheader">CATEGORY</span>
              <span role="columnheader">POINTS</span>
              <span role="columnheader">WEIGHT</span>
            </div>
            {CATEGORIES.map((category) => (
              <div className="points-row" role="row" key={category.id}>
                <span role="cell">
                  {category.label}
                  <em>{category.breakdown}</em>
                </span>
                <span role="cell" className="points-num">
                  {category.points}
                </span>
                <span role="cell">{category.weight}%</span>
              </div>
            ))}
            <div className="points-row points-total" role="row">
              <span role="cell">TOTAL</span>
              <span role="cell" className="points-num">
                1,000
              </span>
              <span role="cell">100%</span>
            </div>
          </div>

          <div className="scale-card">
            <span className="eyebrow">LETTER SCALE</span>
            {GRADE_SCALE.map((row) => (
              <div key={row.letter} className="scale-row">
                <strong>{row.letter}</strong>
                <span>{row.range}</span>
                <em>{row.percent}</em>
              </div>
            ))}
            <p>
              The syllabus states that final grades are not rounded to the next higher letter grade. 899 points is a
              B, not an A.
            </p>
            <Link to="/toolkit" className="text-link">
              RUN YOUR OWN NUMBERS <Icon name="arrow" size={13} />
            </Link>
          </div>
        </div>
      </section>

      <section className="policy-section">
        <div>
          <span className="eyebrow">ASSIGNMENT &amp; EXAM DUE DATE POLICY</span>
          <h2>Deadlines are not suggestions.</h2>
          <p>{COURSE.duePolicy}</p>
          <p>
            The published schedule is the map. Your course shell is the source of truth. If the two ever disagree,
            follow the instructor and the course shell.
          </p>
        </div>
        <div className="policy-links">
          <a
            className="source-link"
            href="https://www.comptia.org/certifications/tech"
            target="_blank"
            rel="noreferrer"
          >
            <span>
              <strong>CompTIA Tech+</strong>
              <em>Official certification page</em>
            </span>
            <Icon name="arrow" size={16} />
          </a>
          <Link to="/map" className="source-link">
            <span>
              <strong>TECH101 Course Map</strong>
              <em>All eight modules and assignments</em>
            </span>
            <Icon name="arrow" size={16} />
          </Link>
        </div>
      </section>

      <p className="course-disclaimer">
        This site is a student orientation companion built from the TECH101 syllabus provided by Dr. Vicki Bealman. It
        does not replace the official course shell, gradebook, or instructor guidance. Course details may change;
        verify current dates and requirements in your course.
      </p>
    </main>
  );
}
