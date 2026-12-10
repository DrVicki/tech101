import { QUESTS, TOTAL_XP, type QuestId } from "../data/quests";

export const STORAGE_KEY = "tech101-levelup-v1";

export type QuestProgress = {
  drillDone: boolean;
  checkPassed: boolean;
  reflection: string;
  completed: boolean;
  completedAt: string | null;
  stage: number;
};

export type PlayerState = {
  version: 1;
  name: string;
  started: boolean;
  startedAt: string | null;
  sound: boolean;
  quests: Record<QuestId, QuestProgress>;
  loop: Record<string, boolean[]>;
  grades: Record<string, number>;
};

export const emptyQuest = (): QuestProgress => ({
  drillDone: false,
  checkPassed: false,
  reflection: "",
  completed: false,
  completedAt: null,
  stage: 0,
});

export function defaultState(): PlayerState {
  const quests = {} as Record<QuestId, QuestProgress>;
  for (const quest of QUESTS) quests[quest.id] = emptyQuest();

  const loop: Record<string, boolean[]> = {};
  for (let i = 1; i <= 8; i += 1) loop[String(i)] = [false, false, false, false, false];

  return {
    version: 1,
    name: "",
    started: false,
    startedAt: null,
    sound: false,
    quests,
    loop,
    grades: {},
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export function loadState(storage?: Storage): PlayerState {
  const base = defaultState();
  const store = storage ?? (typeof window !== "undefined" ? window.localStorage : undefined);
  if (!store) return base;

  try {
    const raw = store.getItem(STORAGE_KEY);
    if (!raw) return base;
    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed) || parsed.version !== 1) return base;

    const state: PlayerState = {
      ...base,
      name: typeof parsed.name === "string" ? parsed.name : base.name,
      started: parsed.started === true,
      startedAt: typeof parsed.startedAt === "string" ? parsed.startedAt : null,
      sound: parsed.sound === true,
      grades: isRecord(parsed.grades) ? { ...base.grades, ...(parsed.grades as Record<string, number>) } : base.grades,
    };

    if (isRecord(parsed.quests)) {
      for (const quest of QUESTS) {
        const saved = parsed.quests[quest.id];
        if (!isRecord(saved)) continue;
        state.quests[quest.id] = {
          drillDone: saved.drillDone === true,
          checkPassed: saved.checkPassed === true,
          reflection: typeof saved.reflection === "string" ? saved.reflection : "",
          completed: saved.completed === true,
          completedAt: typeof saved.completedAt === "string" ? saved.completedAt : null,
          stage: typeof saved.stage === "number" ? Math.max(0, Math.min(4, saved.stage)) : 0,
        };
      }
    }

    if (isRecord(parsed.loop)) {
      for (let i = 1; i <= 8; i += 1) {
        const saved = parsed.loop[String(i)];
        if (Array.isArray(saved) && saved.length === 5) {
          state.loop[String(i)] = saved.map((v) => v === true);
        }
      }
    }

    return state;
  } catch {
    return base;
  }
}

export function saveState(state: PlayerState, storage?: Storage): void {
  const store = storage ?? (typeof window !== "undefined" ? window.localStorage : undefined);
  if (!store) return;
  try {
    store.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // A full or blocked storage quota should never break the session.
  }
}

export function earnedXp(state: PlayerState): number {
  return QUESTS.reduce((sum, quest) => sum + (state.quests[quest.id]?.completed ? quest.xp : 0), 0);
}

export function completedQuests(state: PlayerState): number {
  return QUESTS.filter((quest) => state.quests[quest.id]?.completed).length;
}

export function progressPercent(state: PlayerState): number {
  return Math.round((earnedXp(state) / TOTAL_XP) * 100);
}

export function isLoopComplete(state: PlayerState, moduleId: number): boolean {
  const steps = state.loop[String(moduleId)];
  return Array.isArray(steps) && steps.length === 5 && steps.every(Boolean);
}

export function completedLoops(state: PlayerState): number {
  return Object.keys(state.loop).filter((id) => isLoopComplete(state, Number(id))).length;
}

export type Rank = {
  level: number;
  title: string;
  min: number;
  nextAt: number | null;
};

const RANKS: Rank[] = [
  { level: 1, title: "NEW RECRUIT", min: 0, nextAt: 200 },
  { level: 2, title: "PIXEL CADET", min: 200, nextAt: 400 },
  { level: 3, title: "SYSTEM SCOUT", min: 400, nextAt: 600 },
  { level: 4, title: "NETWORK NAVIGATOR", min: 600, nextAt: 800 },
  { level: 5, title: "SECURITY RANGER", min: 800, nextAt: 1000 },
  { level: 6, title: "LAUNCH READY", min: 1000, nextAt: null },
];

export function rankFor(xp: number): Rank {
  let current = RANKS[0];
  for (const rank of RANKS) {
    if (xp >= rank.min) current = rank;
  }
  return current;
}

export function nextRankFor(xp: number): Rank | null {
  return RANKS.find((rank) => rank.min > xp) ?? null;
}
