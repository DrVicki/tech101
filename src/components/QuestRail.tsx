import { QUESTS, type QuestId } from "../data/quests";
import { usePlayer } from "../context/PlayerContext";
import { Icon } from "./Icon";

type QuestRailProps = {
  activeId?: QuestId;
  onSelect?: (id: QuestId) => void;
  variant?: "landing" | "boot";
};

export function QuestRail({ activeId, onSelect, variant = "boot" }: QuestRailProps) {
  const { state } = usePlayer();

  return (
    <div className={`quest-rail quest-rail-${variant}`} role="list" aria-label="Boot sequence quests">
      {QUESTS.map((quest) => {
        const progress = state.quests[quest.id];
        const status = progress.completed ? "complete" : quest.id === activeId ? "active" : progress.checkPassed ? "checked" : "open";
        const content = (
          <>
            <span className="quest-node">
              <Icon name={quest.icon} size={variant === "landing" ? 20 : 22} />
              <span className="quest-node-num">{quest.num}</span>
              {progress.completed ? (
                <span className="quest-node-done" aria-hidden="true">
                  <Icon name="check" size={10} />
                </span>
              ) : null}
            </span>
            <span className="quest-copy">
              <span className="quest-short">{quest.short}</span>
              <span className="quest-title">{quest.title}</span>
              <span className="quest-meta">
                {progress.completed ? "CLEARED" : `${quest.duration} · ${quest.xp} XP`}
              </span>
            </span>
          </>
        );

        return (
          <div key={quest.id} className={`quest-step is-${status}`} role="listitem">
            {onSelect ? (
              <button
                type="button"
                className="quest-step-btn"
                onClick={() => onSelect(quest.id)}
                aria-current={quest.id === activeId ? "step" : undefined}
              >
                {content}
              </button>
            ) : (
              content
            )}
          </div>
        );
      })}
    </div>
  );
}
