import type { IconName } from "../lib/icons";
import type { PlayerState } from "../lib/player";
import { completedLoops, earnedXp, isLoopComplete } from "../lib/player";

export type BadgeDef = {
  id: string;
  name: string;
  description: string;
  icon: IconName;
  accent: "cyan" | "magenta" | "lime" | "amber";
  kind: "quest" | "milestone";
};

export const BADGES: BadgeDef[] = [
  {
    id: "first-boot",
    name: "First Boot",
    description: "Enter the boot sequence and start your run.",
    icon: "bolt",
    accent: "lime",
    kind: "milestone",
  },
  {
    id: "syllabus-signal",
    name: "Syllabus Signal",
    description: "Clear Quest 01: Know Your Crew.",
    icon: "chip",
    accent: "cyan",
    kind: "quest",
  },
  {
    id: "sector-cartographer",
    name: "Sector Cartographer",
    description: "Clear Quest 02: Map the Sectors.",
    icon: "map",
    accent: "magenta",
    kind: "quest",
  },
  {
    id: "loop-legend",
    name: "Loop Legend",
    description: "Clear Quest 03: Run the Loop.",
    icon: "loop",
    accent: "lime",
    kind: "quest",
  },
  {
    id: "point-prophet",
    name: "Point Prophet",
    description: "Clear Quest 04: Budget the Points.",
    icon: "calculator",
    accent: "amber",
    kind: "quest",
  },
  {
    id: "launch-clearance",
    name: "Launch Clearance",
    description: "Clear Quest 05: Launch Protocol.",
    icon: "rocket",
    accent: "magenta",
    kind: "quest",
  },
  {
    id: "halfway-hero",
    name: "Halfway Hero",
    description: "Bank 600 XP — three quests cleared.",
    icon: "star",
    accent: "cyan",
    kind: "milestone",
  },
  {
    id: "loop-runner",
    name: "Loop Runner",
    description: "Check off all five steps for any module in the Weekly Loop.",
    icon: "check",
    accent: "lime",
    kind: "milestone",
  },
  {
    id: "full-send",
    name: "Full Send",
    description: "Reach 1,000 XP and unlock the launch certificate.",
    icon: "trophy",
    accent: "amber",
    kind: "milestone",
  },
];

export const BADGE_BY_ID: Record<string, BadgeDef> = BADGES.reduce(
  (acc, badge) => {
    acc[badge.id] = badge;
    return acc;
  },
  {} as Record<string, BadgeDef>,
);

export function earnedBadgeIds(state: PlayerState): Set<string> {
  const earned = new Set<string>();
  if (state.started) earned.add("first-boot");

  if (state.quests.brief.completed) earned.add("syllabus-signal");
  if (state.quests.map.completed) earned.add("sector-cartographer");
  if (state.quests.loop.completed) earned.add("loop-legend");
  if (state.quests.score.completed) earned.add("point-prophet");
  if (state.quests.launch.completed) earned.add("launch-clearance");

  const xp = earnedXp(state);
  if (xp >= 600) earned.add("halfway-hero");
  if (xp >= 1000) earned.add("full-send");
  if (completedLoops(state) > 0) earned.add("loop-runner");

  return earned;
}

export function loopBadgeEarned(state: PlayerState, moduleId: number): boolean {
  return isLoopComplete(state, moduleId);
}
