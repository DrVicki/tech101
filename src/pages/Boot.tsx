import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { QUESTS, QUEST_BY_ID, type QuestId } from "../data/quests";
import { BADGE_BY_ID } from "../data/badges";
import { usePlayer } from "../context/PlayerContext";
import { QuestRail } from "../components/QuestRail";
import { DrillBox } from "../components/DrillBox";
import { KnowledgeCheck } from "../components/KnowledgeCheck";
import { BadgeMedal, BadgeStrip } from "../components/BadgeMedal";
import { Icon } from "../components/Icon";

const STAGES = [
  { n: 0, label: "BRIEF", icon: "flag" as const },
  { n: 1, label: "INTEL", icon: "book" as const },
  { n: 2, label: "DRILL", icon: "target" as const },
  { n: 3, label: "CHECK", icon: "shield" as const },
  { n: 4, label: "LOG", icon: "terminal" as const },
];

const CONFETTI = Array.from({ length: 22 }, (_, i) => ({
  left: (i * 47) % 100,
  delay: (i % 7) * 90,
  color: ["#b8ff3d", "#45e0ff", "#ff4d9d", "#ffcc4d"][i % 4],
}));

function PixelBurst() {
  return (
    <div className="pixel-burst" aria-hidden="true">
      {CONFETTI.map((piece, i) => (
        <span
          key={i}
          style={{
            left: `${piece.left}%`,
            animationDelay: `${piece.delay}ms`,
            background: piece.color,
          }}
        />
      ))}
    </div>
  );
}

function LockedStage({ title, copy, action }: { title: string; copy: string; action?: React.ReactNode }) {
  return (
    <div className="locked-stage">
      <div className="locked-icon">
        <Icon name="lock" size={28} />
      </div>
      <span className="eyebrow">ACCESS LOCKED</span>
      <h3>{title}</h3>
      <p>{copy}</p>
      {action}
    </div>
  );
}

export function Boot() {
  const [params, setParams] = useSearchParams();
  const { state, completed, xp, badges, setQuestStage, setQuestField, setReflection, completeQuest, pushToast } =
    usePlayer();

  const requested = params.get("quest");
  const firstOpen = QUESTS.find((q) => !state.quests[q.id].completed)?.id ?? "brief";
  const activeId: QuestId = QUESTS.some((q) => q.id === requested) ? (requested as QuestId) : firstOpen;
  const quest = QUEST_BY_ID[activeId];
  const progress = state.quests[activeId];
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const saved = state.quests[activeId];
    let next = saved.stage;
    if (next >= 3 && !saved.drillDone) next = 2;
    if (next >= 4 && !saved.checkPassed) next = 3;
    setStage(next);
    // Only rehydrate when the player switches quests; in-quest progress is local.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeId]);

  const drillDone = progress.drillDone;
  const checkPassed = progress.checkPassed;
  const canAccess = (n: number) => {
    if (n <= 2) return true;
    if (n === 3) return drillDone;
    return checkPassed;
  };

  function goStage(n: number) {
    if (!canAccess(n)) {
      pushToast({
        kind: "error",
        title: "STAGE LOCKED",
        message: n === 3 ? "Clear the drill first. The check opens after that." : "Pass the knowledge check before you log the run.",
        icon: "lock",
      });
      return;
    }
    setStage(n);
    setQuestStage(activeId, n);
    window.scrollTo({ top: 120, behavior: "smooth" });
  }

  function selectQuest(id: QuestId) {
    setParams({ quest: id });
  }

  const questIndex = QUESTS.findIndex((q) => q.id === activeId);
  const nextQuest = QUESTS[questIndex + 1];
  const badge = BADGE_BY_ID[quest.badgeId];
  const reflectionOk = progress.reflection.trim().length >= 40;

  return (
    <main className="boot-page">
      <header className="boot-head">
        <div>
          <span className="eyebrow">
            <span className="blink-dot" aria-hidden="true" /> BOOT CAMP · LEVEL 1
          </span>
          <h1>Five quests to Module 1.</h1>
          <p>Read the intel, clear the drill, pass the check, write the reflection. Each quest banks 200 XP.</p>
        </div>
        <div className="boot-progress">
          <div className="boot-progress-top">
            <span className="eyebrow">RUN PROGRESS</span>
            <strong>
              {completed}/5 QUESTS · {xp}/1000 XP
            </strong>
          </div>
          <div className="quest-pips" aria-hidden="true">
            {QUESTS.map((q) => (
              <span key={q.id} className={state.quests[q.id].completed ? "is-done" : q.id === activeId ? "is-active" : ""} />
            ))}
          </div>
          <Link to="/awards" className="text-link">
            CERTIFICATE AT 1,000 XP <Icon name="arrow" size={13} />
          </Link>
        </div>
      </header>

      {completed === 5 ? (
        <div className="run-complete-banner">
          <Icon name="trophy" size={22} />
          <div>
            <strong>RUN COMPLETE.</strong> All five quests cleared. Your launch certificate is unlocked.
          </div>
          <Link to="/awards" className="btn btn-primary btn-sm">
            CLAIM CERTIFICATE
          </Link>
        </div>
      ) : null}

      <div className="boot-layout">
        <aside className="boot-rail">
          <div className="rail-head">
            <span className="eyebrow">SELECT QUEST</span>
            <span className="rail-count">{completed}/5</span>
          </div>
          <QuestRail variant="boot" activeId={activeId} onSelect={selectQuest} />
          <div className="rail-divider" />
          <div className="rail-badges">
            <span className="eyebrow">QUEST BADGES</span>
            <BadgeStrip earned={badges} />
          </div>
          <div className="rail-tip">
            <Icon name="bolt" size={14} />
            <p>Progress saves after every click. Close the tab and resume whenever.</p>
          </div>
        </aside>

        <section className="quest-workspace" aria-label={`Quest ${quest.num}: ${quest.title}`}>
          <div className="stage-tabs" role="tablist" aria-label="Quest stages">
            {STAGES.map((s) => {
              const locked = !canAccess(s.n);
              const done = s.n === 2 ? drillDone : s.n === 3 ? checkPassed : s.n === 4 ? progress.completed : false;
              return (
                <button
                  key={s.n}
                  type="button"
                  role="tab"
                  aria-selected={stage === s.n}
                  className={`stage-tab ${stage === s.n ? "is-active" : ""} ${done ? "is-done" : ""} ${locked ? "is-locked" : ""}`}
                  onClick={() => goStage(s.n)}
                >
                  <span className="stage-icon">
                    <Icon name={locked ? "lock" : done ? "check" : s.icon} size={14} />
                  </span>
                  <span className="stage-label">{s.label}</span>
                  <span className="stage-num">0{s.n + 1}</span>
                </button>
              );
            })}
          </div>

          <div className="quest-panel">
            {stage === 0 ? (
              <div className="quest-brief">
                <div className="quest-brief-top">
                  <span className="quest-big-num">{quest.num}</span>
                  <div>
                    <span className="eyebrow">{quest.eyebrow}</span>
                    <h2>{quest.title}</h2>
                    <p className="quest-duration">
                      <Icon name="clock" size={14} /> {quest.duration} · 200 XP · BADGE: {badge?.name.toUpperCase()}
                    </p>
                  </div>
                  {progress.completed ? <span className="cleared-stamp">CLEARED</span> : null}
                </div>

                <div className="brief-grid">
                  <div className="brief-card">
                    <span className="eyebrow">OBJECTIVE</span>
                    <p>{quest.objective}</p>
                  </div>
                  <div className="brief-card brief-card-hot">
                    <span className="eyebrow">WHY IT MATTERS</span>
                    <p>{quest.why}</p>
                  </div>
                </div>

                <div className="brief-meta">
                  <div className="brief-badge">
                    <BadgeMedal badge={badge} earned={badges.has(badge.id)} size="lg" />
                    <div>
                      <span className="eyebrow">QUEST REWARD</span>
                      <strong>{badge.name}</strong>
                      <span>{badge.description}</span>
                    </div>
                  </div>
                  <button type="button" className="btn btn-primary" onClick={() => goStage(1)}>
                    ENTER INTEL <Icon name="arrow" size={16} />
                  </button>
                </div>

                {progress.completed ? (
                  <div className="cleared-banner">
                    <Icon name="check" size={18} />
                    <span>Quest cleared. 200 XP banked.</span>
                    {nextQuest ? (
                      <button type="button" className="btn btn-ghost btn-sm" onClick={() => selectQuest(nextQuest.id)}>
                        NEXT QUEST: {nextQuest.title.toUpperCase()}
                      </button>
                    ) : (
                      <Link to="/awards" className="btn btn-ghost btn-sm">
                        GO TO CERTIFICATE
                      </Link>
                    )}
                  </div>
                ) : null}
              </div>
            ) : null}

            {stage === 1 ? (
              <div className="quest-intel">
                <div className="stage-head">
                  <span className="eyebrow">INTEL // FIELD NOTES</span>
                  <h2>Read the room.</h2>
                  <p>Three notes. No essay. Everything here comes from the TECH101 syllabus.</p>
                </div>
                <div className="intel-grid">
                  {quest.intel.map((card) => (
                    <article key={card.title} className="intel-card">
                      <span className="intel-tag">{card.tag}</span>
                      <h3>{card.title}</h3>
                      <p>{card.body}</p>
                      {card.points ? (
                        <ul>
                          {card.points.map((point) => (
                            <li key={point}>
                              <span className="bullet-pixel" aria-hidden="true" />
                              {point}
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </article>
                  ))}
                </div>
                <div className="stage-actions">
                  <button type="button" className="btn btn-ghost" onClick={() => goStage(0)}>
                    BACK TO BRIEF
                  </button>
                  <button type="button" className="btn btn-primary" onClick={() => goStage(2)}>
                    START DRILL <Icon name="target" size={16} />
                  </button>
                </div>
              </div>
            ) : null}

            {stage === 2 ? (
              <div className="quest-drill">
                <div className="stage-head">
                  <span className="eyebrow">DRILL // MINI-GAME</span>
                  <h2>Practice before it counts.</h2>
                  <p>This drill does not affect XP. It exists to make the knowledge check boringly easy.</p>
                </div>
                <DrillBox
                  key={quest.id}
                  drill={quest.drill}
                  cleared={drillDone}
                  onClear={() => setQuestField(activeId, "drillDone", true)}
                />
                {drillDone ? (
                  <div className="stage-actions">
                    <button type="button" className="btn btn-primary" onClick={() => goStage(3)}>
                      OPEN KNOWLEDGE CHECK <Icon name="arrow" size={16} />
                    </button>
                  </div>
                ) : null}
              </div>
            ) : null}

            {stage === 3 ? (
              <div className="quest-check">
                {!drillDone ? (
                  <LockedStage
                    title="Clear the drill first."
                    copy="The drill is the practice run. Finish it to unlock the knowledge check."
                    action={
                      <button type="button" className="btn btn-primary" onClick={() => goStage(2)}>
                        GO TO DRILL
                      </button>
                    }
                  />
                ) : (
                  <KnowledgeCheck
                    key={quest.id}
                    questions={quest.check}
                    alreadyPassed={checkPassed}
                    onPass={() => setQuestField(activeId, "checkPassed", true)}
                    onContinue={() => goStage(4)}
                  />
                )}
              </div>
            ) : null}

            {stage === 4 ? (
              <div className="quest-log">
                {!checkPassed ? (
                  <LockedStage
                    title="Pass the check first."
                    copy="The reflection unlocks after the knowledge check. Go back and clear it — retries are free."
                    action={
                      <button type="button" className="btn btn-primary" onClick={() => goStage(3)}>
                        GO TO CHECK
                      </button>
                    }
                  />
                ) : (
                  <>
                    {progress.completed ? <PixelBurst /> : null}
                    <div className="stage-head">
                      <span className="eyebrow">LOG // REFLECTION</span>
                      <h2>{progress.completed ? "Run logged." : "Write it down."}</h2>
                      <p>One applied question. This is the part the certificate cannot do for you.</p>
                    </div>

                    {progress.completed ? (
                      <div className="quest-cleared-panel">
                        <span className="cleared-stamp big">QUEST CLEARED</span>
                        <div>
                          <strong>+200 XP</strong>
                          <span>
                            {badge.name} unlocked ·{" "}
                            {progress.completedAt
                              ? new Date(progress.completedAt).toLocaleDateString("en-US", {
                                  month: "short",
                                  day: "numeric",
                                  year: "numeric",
                                })
                              : "today"}
                          </span>
                        </div>
                        <Icon name="trophy" size={30} />
                      </div>
                    ) : null}

                    <div className="reflection-card">
                      <label className="field-label" htmlFor="reflection">
                        {quest.reflection}
                      </label>
                      <textarea
                        id="reflection"
                        className="reflection-input"
                        value={progress.reflection}
                        onChange={(event) => setReflection(activeId, event.target.value)}
                        placeholder="Start with the honest answer, not the polished one…"
                        rows={6}
                        maxLength={1200}
                      />
                      <div className="reflection-meta">
                        <span className={reflectionOk ? "is-ok" : ""}>
                          {progress.reflection.trim().length} / 40 MINIMUM
                        </span>
                        <span>SAVED LOCALLY · NEVER UPLOADED</span>
                      </div>
                      <p className="privacy-note">
                        Do not paste confidential employer, customer, patient, student, financial, or personally
                        sensitive information. This field is stored in this browser only.
                      </p>
                    </div>

                    <div className="claim-row">
                      <ul className="claim-checks">
                        <li className={drillDone ? "is-ok" : ""}>
                          <Icon name={drillDone ? "check" : "lock"} size={13} /> Drill cleared
                        </li>
                        <li className={checkPassed ? "is-ok" : ""}>
                          <Icon name={checkPassed ? "check" : "lock"} size={13} /> Knowledge check passed
                        </li>
                        <li className={reflectionOk ? "is-ok" : ""}>
                          <Icon name={reflectionOk ? "check" : "lock"} size={13} /> Reflection at least 40 characters
                        </li>
                      </ul>
                      {progress.completed ? (
                        <div className="claim-actions">
                          {nextQuest ? (
                            <button type="button" className="btn btn-primary" onClick={() => selectQuest(nextQuest.id)}>
                              NEXT QUEST <Icon name="arrow" size={16} />
                            </button>
                          ) : (
                            <Link to="/awards" className="btn btn-primary">
                              CLAIM CERTIFICATE <Icon name="trophy" size={16} />
                            </Link>
                          )}
                        </div>
                      ) : (
                        <button
                          type="button"
                          className="btn btn-primary btn-lg"
                          disabled={!drillDone || !checkPassed || !reflectionOk}
                          onClick={() => completeQuest(activeId)}
                        >
                          CLAIM 200 XP <Icon name="bolt" size={18} />
                        </button>
                      )}
                    </div>

                    {!progress.completed && !reflectionOk ? (
                      <p className="claim-hint">
                        The claim button wakes up when the reflection hits 40 characters. No timer, no penalty.
                      </p>
                    ) : null}
                  </>
                )}
              </div>
            ) : null}
          </div>

          <div className="quest-footer">
            <span className="eyebrow">
              QUEST {quest.num} / 05 · {quest.short}
            </span>
            <span className="quest-footer-note">
              {progress.completed ? "CLEARED — XP BANKED" : "200 XP ON THE TABLE"}
            </span>
          </div>
        </section>
      </div>
    </main>
  );
}
