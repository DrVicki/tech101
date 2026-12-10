import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import { usePlayer } from "../context/PlayerContext";
import { Icon } from "./Icon";
import { Logo } from "./Logo";

const NAV = [
  { to: "/boot", label: "BOOT CAMP" },
  { to: "/map", label: "COURSE MAP" },
  { to: "/decode", label: "DECODER" },
  { to: "/toolkit", label: "TOOLKIT" },
  { to: "/awards", label: "AWARDS" },
  { to: "/course", label: "COURSE INTEL" },
];

export function Hud() {
  const { state, xp, percent, rank, setName, setSound, pushToast } = usePlayer();
  const [nameOpen, setNameOpen] = useState(false);
  const [draft, setDraft] = useState(state.name);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (nameOpen) {
      setDraft(state.name);
      window.setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [nameOpen, state.name]);

  useEffect(() => {
    if (!nameOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setNameOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [nameOpen]);

  function saveName(event: React.FormEvent) {
    event.preventDefault();
    setName(draft.trim().slice(0, 40));
    setNameOpen(false);
    pushToast({
      kind: "info",
      title: "PLAYER NAME SAVED",
      message: draft.trim() ? `Welcome, ${draft.trim()}. Your certificate will use this name.` : "Name cleared.",
      icon: "user",
    });
  }

  return (
    <>
      <header className="hud">
        <div className="hud-top">
          <Logo />
          <div className="hud-meters" aria-label="Course and player stats">
            <div className="meter meter-modules">
              <span className="meter-label">MODULES</span>
              <strong>08</strong>
            </div>
            <div className="meter meter-xp">
              <div className="meter-xp-line">
                <span className="meter-label">XP</span>
                <strong>
                  {String(xp).padStart(4, "0")}
                  <em>/1000</em>
                </strong>
              </div>
              <div
                className="xp-track"
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={1000}
                aria-valuenow={xp}
                aria-label="Boot sequence XP"
              >
                <span style={{ width: `${percent}%` }} />
              </div>
            </div>
            <div className="meter meter-rank">
              <span className="meter-label">RANK</span>
              <strong>{rank.title}</strong>
            </div>
          </div>
          <div className="hud-actions">
            <button
              type="button"
              className={`sound-toggle ${state.sound ? "is-on" : ""}`}
              onClick={() => setSound(!state.sound)}
              aria-pressed={state.sound}
              aria-label={state.sound ? "Turn sound off" : "Turn sound on"}
            >
              <Icon name={state.sound ? "sound" : "mute"} size={17} />
              <span>SOUND</span>
            </button>
            <button type="button" className="player-chip" onClick={() => setNameOpen(true)}>
              <span className="player-avatar">
                <Icon name="user" size={15} />
              </span>
              <span className="player-name">{state.name || "SET PLAYER"}</span>
            </button>
          </div>
        </div>
        <nav className="hud-nav" aria-label="Primary navigation">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `hud-link ${isActive ? "is-active" : ""}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="hud-progress" aria-hidden="true">
          <span style={{ width: `${percent}%` }} />
        </div>
      </header>

      {nameOpen ? (
        <div className="modal-scrim" onMouseDown={() => setNameOpen(false)}>
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="player-modal-title"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="modal-head">
              <span className="eyebrow">PLAYER SETUP</span>
              <button type="button" className="icon-btn" onClick={() => setNameOpen(false)} aria-label="Close player setup">
                <Icon name="close" size={16} />
              </button>
            </div>
            <h2 id="player-modal-title">Name your save file.</h2>
            <p>
              This name appears on your launch certificate and your downloaded log. It never leaves this browser.
            </p>
            <form onSubmit={saveName}>
              <label className="field-label" htmlFor="player-name-input">
                PLAYER NAME
              </label>
              <input
                id="player-name-input"
                ref={inputRef}
                className="text-input"
                value={draft}
                onChange={(event) => setDraft(event.target.value.slice(0, 40))}
                placeholder="e.g. Jordan Reyes"
                maxLength={40}
                autoComplete="name"
              />
              <div className="modal-actions">
                <button type="button" className="btn btn-ghost" onClick={() => setNameOpen(false)}>
                  CANCEL
                </button>
                <button type="submit" className="btn btn-primary">
                  SAVE NAME
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </>
  );
}
