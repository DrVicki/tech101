import { BADGES, type BadgeDef } from "../data/badges";
import { Icon } from "./Icon";

type BadgeMedalProps = {
  badge: BadgeDef;
  earned: boolean;
  size?: "sm" | "md" | "lg";
  showName?: boolean;
};

export function BadgeMedal({ badge, earned, size = "md", showName = false }: BadgeMedalProps) {
  return (
    <div
      className={`medal-wrap accent-${badge.accent} ${earned ? "is-earned" : "is-locked"} size-${size}`}
      title={earned ? `${badge.name} — ${badge.description}` : `Locked: ${badge.description}`}
    >
      <div className="medal">
        <div className="medal-inner">
          {earned ? <Icon name={badge.icon} size={size === "lg" ? 34 : size === "sm" ? 16 : 24} /> : <Icon name="lock" size={size === "lg" ? 28 : size === "sm" ? 14 : 20} />}
        </div>
      </div>
      {showName ? <span className="medal-name">{badge.name}</span> : null}
    </div>
  );
}

export function BadgeStrip({ earned }: { earned: Set<string> }) {
  const questBadges = BADGES.filter((badge) => badge.kind === "quest");
  return (
    <div className="badge-strip" aria-label="Quest badges">
      {questBadges.map((badge) => (
        <BadgeMedal key={badge.id} badge={badge} earned={earned.has(badge.id)} size="sm" />
      ))}
    </div>
  );
}
