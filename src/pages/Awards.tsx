import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { BADGES } from "../data/badges";
import { QUESTS } from "../data/quests";
import { usePlayer } from "../context/PlayerContext";
import { BadgeMedal } from "../components/BadgeMedal";
import { Certificate } from "../components/Certificate";
import { Icon } from "../components/Icon";
import { SectionHead } from "../components/SectionHead";
import { TROPHY_ART } from "../lib/assets";
import { downloadCertificatePng } from "../lib/certificate";
import { buildLaunchLog, downloadText, slugifyName } from "../lib/download";

export function Awards() {
  const { state, xp, percent, rank, completed, badges, setName, resetProgress, pushToast } = usePlayer();
  const [nameDraft, setNameDraft] = useState(state.name);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    setNameDraft(state.name);
  }, [state.name]);

  const unlocked = completed === 5 && xp >= 1000;
  const completedDates = QUESTS.map((quest) => state.quests[quest.id].completedAt).filter(
    (date): date is string => Boolean(date),
  );
  const completionDate =
    completedDates.length > 0
      ? completedDates.sort((a, b) => new Date(b).getTime() - new Date(a).getTime())[0]
      : new Date().toISOString();
  const remaining = QUESTS.filter((quest) => !state.quests[quest.id].completed);
  const displayName = nameDraft.trim() || state.name.trim();

  function saveName() {
    setName(nameDraft.trim());
    pushToast({
      kind: "info",
      title: "CERTIFICATE NAME SAVED",
      message: nameDraft.trim() ? `The certificate will read ${nameDraft.trim()}.` : "Name cleared.",
      icon: "user",
    });
  }

  async function downloadPng() {
    if (!displayName) return;
    setBusy(true);
    try {
      await downloadCertificatePng(displayName, completionDate);
      pushToast({
        kind: "info",
        title: "CERTIFICATE DOWNLOADED",
        message: "PNG saved. Print it, frame it, or drop it in your portfolio.",
        icon: "download",
      });
    } catch {
      pushToast({
        kind: "error",
        title: "DOWNLOAD FAILED",
        message: "The browser blocked the image. Try the print option instead.",
        icon: "print",
      });
    } finally {
      setBusy(false);
    }
  }

  function downloadLog() {
    downloadText(buildLaunchLog(state, xp), `TECH101-Launch-Log-${slugifyName(displayName)}.txt`);
    pushToast({
      kind: "info",
      title: "LAUNCH LOG DOWNLOADED",
      message: "A plain-text record of your quests, reflections, and loop progress.",
      icon: "download",
    });
  }

  function reset() {
    if (window.confirm("Reset all quest progress, reflections, grade inputs, and weekly checklists? Your name and sound setting stay.")) {
      resetProgress();
    }
  }

  return (
    <main className="awards-page">
      <section className="awards-hero">
        <img src={TROPHY_ART} alt="" aria-hidden="true" />
        <div className="awards-hero-copy">
          <span className="eyebrow">THE TROPHY ROOM // 1,000 XP</span>
          <h1>Proof of the run.</h1>
          <p>
            Nine badges. One certificate. Quest badges come from the boot sequence; the milestones come from the work
            you put in.
          </p>
          <div className="awards-stats">
            <span>
              <strong>{xp}</strong> / 1000 XP
            </span>
            <span>
              <strong>{completed}</strong> / 5 QUESTS
            </span>
            <span>
              <strong>{rank.title}</strong> RANK
            </span>
            <span>
              <strong>{badges.size}</strong> / 9 BADGES
            </span>
          </div>
        </div>
      </section>

      <section className="badge-wall-section">
        <SectionHead
          eyebrow="BADGE COLLECTION"
          title="The wall."
          description="Quest badges unlock when you clear the quest. Milestones unlock for XP, a full weekly loop, and the first boot."
          aside={<span className="result-count">{badges.size} / {BADGES.length} EARNED</span>}
        />
        <div className="badge-grid">
          {BADGES.map((badge) => {
            const earned = badges.has(badge.id);
            return (
              <article key={badge.id} className={`badge-card accent-${badge.accent} ${earned ? "is-earned" : "is-locked"}`}>
                <BadgeMedal badge={badge} earned={earned} size="lg" />
                <div className="badge-copy">
                  <span className="eyebrow">{badge.kind === "quest" ? "QUEST BADGE" : "MILESTONE"}</span>
                  <h3>{badge.name}</h3>
                  <p>{badge.description}</p>
                </div>
                <span className="badge-status">{earned ? "EARNED" : "LOCKED"}</span>
              </article>
            );
          })}
        </div>
      </section>

      <section className="certificate-section">
        <SectionHead
          eyebrow="THE FINAL REWARD"
          title="Launch certificate."
          description="Unlocks at 1,000 XP. Your name, the course, the rank, and the date — printable or downloadable as a PNG."
          aside={
            <span className={`status-pill ${unlocked ? "is-open" : ""}`}>
              {unlocked ? "UNLOCKED" : `${percent}% COMPLETE`}
            </span>
          }
        />

        {!unlocked ? (
          <div className="cert-locked">
            <div className="cert-lock-icon">
              <Icon name="lock" size={34} />
            </div>
            <div className="cert-lock-copy">
              <span className="eyebrow">CERTIFICATE LOCKED</span>
              <h3>Finish the five. Then claim the paper.</h3>
              <p>
                The certificate opens at 1,000 XP. You are at {xp}. The remaining quests are below — each one is 200 XP.
              </p>
              <div className="remaining-list">
                {remaining.map((quest) => (
                  <Link key={quest.id} to={`/boot?quest=${quest.id}`} className="remaining-item">
                    <span className="remaining-num">{quest.num}</span>
                    <span>{quest.title}</span>
                    <span className="remaining-xp">+200 XP</span>
                    <Icon name="arrow" size={14} />
                  </Link>
                ))}
              </div>
              <div className="cert-progress">
                <div>
                  <span style={{ width: `${percent}%` }} />
                </div>
                <strong>
                  {xp} / 1000 XP
                </strong>
              </div>
            </div>
            <img className="cert-lock-art" src={TROPHY_ART} alt="" aria-hidden="true" />
          </div>
        ) : (
          <div className="cert-unlocked">
            <div className="cert-controls">
              <span className="eyebrow">NAME ON THE CERTIFICATE</span>
              <div className="cert-name-row">
                <label className="sr-only" htmlFor="cert-name">
                  Name on the certificate
                </label>
                <input
                  id="cert-name"
                  className="text-input"
                  value={nameDraft}
                  onChange={(event) => setNameDraft(event.target.value.slice(0, 40))}
                  placeholder="Your full name"
                  maxLength={40}
                />
                <button type="button" className="btn btn-ghost btn-sm" onClick={saveName}>
                  SAVE
                </button>
              </div>
              <div className="cert-actions">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => window.print()}
                  disabled={!displayName}
                >
                  <Icon name="print" size={16} /> PRINT CERTIFICATE
                </button>
                <button type="button" className="btn btn-ghost" onClick={downloadPng} disabled={!displayName || busy}>
                  <Icon name="download" size={16} /> {busy ? "RENDERING…" : "DOWNLOAD PNG"}
                </button>
              </div>
              <p className="cert-tip">
                Printing: choose “Save as PDF” and enable background graphics for the full cabinet color. The
                certificate is an orientation record, not a course grade.
              </p>
            </div>
            <Certificate name={displayName || "PLAYER NAME"} date={completionDate} />
          </div>
        )}
      </section>

      <section className="log-section">
        <div className="log-copy">
          <span className="eyebrow">SAVE FILE</span>
          <h2>Take the run with you.</h2>
          <p>
            Download a plain-text launch log with every quest status, your reflections, and your weekly loop progress.
            It is built for a portfolio or an instructor check-in — never for private data.
          </p>
          <div className="log-actions">
            <button type="button" className="btn btn-primary" onClick={downloadLog}>
              <Icon name="download" size={16} /> DOWNLOAD LAUNCH LOG
            </button>
            <button type="button" className="btn btn-danger btn-ghost" onClick={reset}>
              RESET PROGRESS
            </button>
          </div>
          <p className="privacy-note">
            The log is generated in your browser from local data. Nothing is uploaded. Do not put confidential
            employer, customer, patient, student, financial, or personally sensitive information in a reflection.
          </p>
        </div>
        <div className="log-card">
          <span className="eyebrow">LAUNCH LOG PREVIEW</span>
          <pre>{`TECH101 // BOOT SEQUENCE
PLAYER: ${displayName || "(no name)"}
RANK: ${rank.title}
XP: ${xp} / 1000
QUESTS: ${completed} / 5

QUEST 01 ... ${state.quests.brief.completed ? "CLEARED" : "OPEN"}
QUEST 02 ... ${state.quests.map.completed ? "CLEARED" : "OPEN"}
QUEST 03 ... ${state.quests.loop.completed ? "CLEARED" : "OPEN"}
QUEST 04 ... ${state.quests.score.completed ? "CLEARED" : "OPEN"}
QUEST 05 ... ${state.quests.launch.completed ? "CLEARED" : "OPEN"}

> READY FOR MODULE 1`}</pre>
        </div>
      </section>
    </main>
  );
}
