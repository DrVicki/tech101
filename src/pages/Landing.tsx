import { Link, useNavigate } from "react-router-dom";
import { MODULES } from "../data/course";
import { QUESTS, type QuestId } from "../data/quests";
import { usePlayer } from "../context/PlayerContext";
import { QuestRail } from "../components/QuestRail";
import { SectionHead } from "../components/SectionHead";
import { Icon } from "../components/Icon";
import { HERO_ART } from "../lib/assets";

const WALK_AWAY = [
  "The eight-module map in your head",
  "Every graded category decoded",
  "A 1,000-point grade plan",
  "A five-step weekly loop you can run on autopilot",
  "A launch date on your calendar",
];

const HOW_TO_PLAY = [
  { num: "01", title: "PICK A QUEST", copy: "Five short quests. Start anywhere, but the order is built for a reason." },
  { num: "02", title: "RUN THE DRILL", copy: "A mini-game to practice the idea before it counts." },
  { num: "03", title: "PASS THE CHECK", copy: "Every answer must land. Explanations and retries are free." },
  { num: "04", title: "CLAIM 200 XP", copy: "Write the reflection. Clear the quest. Watch the rank climb." },
];

export function Landing() {
  const navigate = useNavigate();
  const { state, startGame, xp } = usePlayer();

  function begin() {
    startGame(state.name);
    navigate("/boot");
  }

  function openQuest(id: QuestId) {
    startGame(state.name);
    navigate(`/boot?quest=${id}`);
  }

  return (
    <main className="landing">
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">
            <span className="blink-dot" aria-hidden="true" /> A START-HERE ARCADE · 8 MODULES · 1,000 POINTS
          </span>
          <h1 className="hero-title">
            LEVEL <span className="title-accent">UP.</span>
          </h1>
          <p className="hero-sub">TECH101: TECHNOLOGY FUNDAMENTALS</p>
          <p className="hero-byline">
            A COURSE INTRO &amp; WEEKLY WORKFLOW BY <strong>DR. VICKI BEALMAN</strong>
          </p>
          <p className="hero-desc">
            You are new to computing. Good — that is the point. This is your spawn point for TECH101: five short
            quests that turn the syllabus into a map, a weekly loop, a points plan, and a launch date. No textbook.
            No guesswork.
          </p>
          <div className="hero-chips">
            <span>
              <Icon name="clock" size={14} /> ~25 MIN
            </span>
            <span>
              <Icon name="flag" size={14} /> 5 QUESTS
            </span>
            <span>
              <Icon name="chip" size={14} /> 8 MODULES
            </span>
          </div>
          <div className="hero-actions">
            <button type="button" className="btn btn-primary btn-lg" onClick={begin}>
              <span className="play-tri" aria-hidden="true" /> {state.started ? "CONTINUE RUN" : "START GAME"}
            </button>
            <Link to="/map" className="btn btn-ghost btn-lg">
              VIEW THE MAP
            </Link>
          </div>
          <p className="hero-save">
            <Icon name="bolt" size={13} /> Autosaves to this browser. No account. Current XP: {xp}/1000.
          </p>
        </div>

        <div className="hero-art">
          <div className="art-frame">
            <img
              src={HERO_ART}
              alt="Pixel art of three first-year students in a neon-lit campus computer lab, working on a PC tower, a laptop, and a network diagram."
            />
            <span className="art-corner art-corner-tl" aria-hidden="true" />
            <span className="art-corner art-corner-tr" aria-hidden="true" />
            <span className="art-corner art-corner-bl" aria-hidden="true" />
            <span className="art-corner art-corner-br" aria-hidden="true" />
          </div>
          <div className="art-caption">
            <span>TECH101 // BOOT SEQUENCE — BUILD 1.0</span>
            <span className="art-live">
              <span className="blink-dot" aria-hidden="true" /> INSERT COIN
            </span>
          </div>
        </div>
      </section>

      <section className="rail-section" aria-label="Quest preview">
        <div className="rail-label">
          <span className="eyebrow">THE BOOT SEQUENCE</span>
          <span className="rail-hint">5 QUESTS · 1,000 XP · 1 CERTIFICATE</span>
        </div>
        <QuestRail variant="landing" onSelect={openQuest} activeId={undefined} />
      </section>

      <section className="module-strip-section">
        <SectionHead
          eyebrow="THE COURSE, IN ONE LINE"
          title="Eight modules. One stack."
          description="Hardware first. Then devices, operating systems, code and data, networks, security, and the career move. Tap a sector to see its assignments."
          aside={
            <Link to="/map" className="text-link">
              OPEN THE FULL MAP <Icon name="arrow" size={14} />
            </Link>
          }
        />
        <div className="module-strip">
          {MODULES.map((module) => (
            <button
              key={module.id}
              type="button"
              className={`module-chip accent-${module.accent}`}
              onClick={() => navigate(`/map?module=${module.id}`)}
            >
              <span className="module-chip-num">M{String(module.id).padStart(2, "0")}</span>
              <span className="module-chip-title">{module.title}</span>
              <span className="module-chip-due">{module.dueShort}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="two-panel">
        <div className="panel panel-practice">
          <div className="panel-title">
            <span className="panel-icon accent-lime">
              <Icon name="target" size={18} />
            </span>
            <h3>YOU’LL WALK AWAY WITH</h3>
          </div>
          <ul className="check-list">
            {WALK_AWAY.map((item) => (
              <li key={item}>
                <span className="check-box">
                  <Icon name="check" size={11} />
                </span>
                {item}
              </li>
            ))}
          </ul>
          <Link to="/boot" className="panel-link">
            OPEN BOOT CAMP <Icon name="arrow" size={14} />
          </Link>
        </div>

        <div className="panel panel-rule">
          <div className="panel-title">
            <span className="panel-icon accent-magenta">
              <Icon name="shield" size={18} />
            </span>
            <h3>THE RULE</h3>
          </div>
          <p>
            Every quest ends in a knowledge check. Wrong answers cost <strong>zero XP</strong>: you get the
            explanation and another attempt. But you cannot claim the quest until the check is passed. The gate does
            not move.
          </p>
          <div className="rule-compare">
            <div className="rule-box">
              <span className="rule-kicker">WRONG ANSWER</span>
              <strong>0 XP LOST</strong>
              <span>Read the explanation.</span>
            </div>
            <div className="rule-vs">VS</div>
            <div className="rule-box rule-box-hot">
              <span className="rule-kicker">RETRIES</span>
              <strong>UNLIMITED</strong>
              <span>Until it clicks.</span>
            </div>
          </div>
          <div className="rule-foot">
            <span className="rule-tag">RETRY ≠ FAIL</span>
            <span>YOUR JUDGMENT IS THE GATE</span>
          </div>
        </div>
      </section>

      <section className="how-section">
        <SectionHead
          eyebrow="HOW TO PLAY"
          title="Four moves per quest."
          description="No timer. No lives. The only way to lose progress is to close the browser without finishing a reflection."
        />
        <div className="how-grid">
          {HOW_TO_PLAY.map((step) => (
            <div key={step.num} className="how-card">
              <span className="how-num">{step.num}</span>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="guide-band">
        <div className="guide-avatar">VB</div>
        <div className="guide-copy">
          <span className="eyebrow">YOUR GUIDE</span>
          <h2>Dr. Vicki Bealman</h2>
          <p className="guide-role">Full Stack Instructor &amp; Curriculum Developer · Course Director</p>
          <p>
            Two decades across government, business, and financial services, plus curricula for the University of
            Florida, Johns Hopkins, the University of Virginia, and more. This arcade is built from her TECH101
            syllabus — not from a generic template.
          </p>
        </div>
        <Link to="/course" className="btn btn-ghost">
          MEET THE FULL CREW <Icon name="arrow" size={14} />
        </Link>
      </section>

      <section className="final-cta">
        <div>
          <span className="eyebrow">SAVE FILE: {state.started ? "LOADED" : "EMPTY"}</span>
          <h2>{state.started ? "Your run is still here." : "Press start on Module 1."}</h2>
          <p>
            {state.started
              ? `You are ${xp}/1000 XP in. Pick up the next quest and keep the streak.`
              : "Five quests stand between you and the first deadline. About 25 minutes, start to certificate."}
          </p>
        </div>
        <button type="button" className="btn btn-primary btn-lg" onClick={begin}>
          <span className="play-tri" aria-hidden="true" /> {state.started ? "CONTINUE RUN" : "START GAME"}
        </button>
      </section>

      <div className="landing-fine">
        {QUESTS.map((quest) => (
          <span key={quest.id}>
            {quest.num} {quest.short}
          </span>
        ))}
      </div>
    </main>
  );
}
