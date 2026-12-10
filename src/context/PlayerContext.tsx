import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { BADGE_BY_ID, earnedBadgeIds } from "../data/badges";
import type { QuestId } from "../data/quests";
import {
  completedQuests,
  defaultState,
  earnedXp,
  loadState,
  nextRankFor,
  progressPercent,
  rankFor,
  saveState,
  type PlayerState,
} from "../lib/player";
import type { IconName } from "../lib/icons";

export type Toast = {
  id: number;
  kind: "xp" | "badge" | "info" | "error";
  title: string;
  message: string;
  icon: IconName;
};

type SoundKind = "correct" | "wrong" | "complete" | "click";

type PlayerContextValue = {
  state: PlayerState;
  xp: number;
  percent: number;
  rank: ReturnType<typeof rankFor>;
  nextRank: ReturnType<typeof nextRankFor>;
  completed: number;
  badges: Set<string>;
  toasts: Toast[];
  setName: (name: string) => void;
  startGame: (name: string) => void;
  setSound: (on: boolean) => void;
  setQuestStage: (id: QuestId, stage: number) => void;
  setQuestField: (id: QuestId, field: "drillDone" | "checkPassed", value: boolean) => void;
  setReflection: (id: QuestId, value: string) => void;
  completeQuest: (id: QuestId) => void;
  toggleLoopStep: (moduleId: number, index: number) => void;
  setGrade: (categoryId: string, value: number) => void;
  resetProgress: () => void;
  pushToast: (toast: Omit<Toast, "id">) => void;
  dismissToast: (id: number) => void;
  playSound: (kind: SoundKind) => void;
};

const PlayerContext = createContext<PlayerContextValue | null>(null);

export function PlayerProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PlayerState>(() => loadState());
  const [toasts, setToasts] = useState<Toast[]>([]);
  const toastId = useRef(0);
  const audioRef = useRef<AudioContext | null>(null);
  const claimingRef = useRef<Set<QuestId>>(new Set());

  useEffect(() => {
    saveState(state);
  }, [state]);

  const dismissToast = useCallback((id: number) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const pushToast = useCallback(
    (toast: Omit<Toast, "id">) => {
      toastId.current += 1;
      const id = toastId.current;
      setToasts((current) => [...current.slice(-2), { ...toast, id }]);
      window.setTimeout(() => dismissToast(id), 4200);
    },
    [dismissToast],
  );

  const playSound = useCallback(
    (kind: SoundKind) => {
      if (!state.sound) return;
      try {
        const AudioCtor =
          window.AudioContext ??
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtor) return;
        audioRef.current = audioRef.current ?? new AudioCtor();
        const ctx = audioRef.current;
        const now = ctx.currentTime;
        const notes: Record<SoundKind, { f: number; t: number; d: number }[]> = {
          correct: [
            { f: 660, t: 0, d: 0.08 },
            { f: 990, t: 0.09, d: 0.12 },
          ],
          wrong: [
            { f: 180, t: 0, d: 0.12 },
            { f: 130, t: 0.1, d: 0.16 },
          ],
          complete: [
            { f: 523, t: 0, d: 0.1 },
            { f: 659, t: 0.1, d: 0.1 },
            { f: 784, t: 0.2, d: 0.1 },
            { f: 1046, t: 0.3, d: 0.22 },
          ],
          click: [{ f: 440, t: 0, d: 0.04 }],
        };
        for (const note of notes[kind]) {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "square";
          osc.frequency.setValueAtTime(note.f, now + note.t);
          gain.gain.setValueAtTime(0.035, now + note.t);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + note.t + note.d);
          osc.connect(gain).connect(ctx.destination);
          osc.start(now + note.t);
          osc.stop(now + note.t + note.d + 0.02);
        }
      } catch {
        // Audio is a bonus, never a blocker.
      }
    },
    [state.sound],
  );

  const setName = useCallback((name: string) => {
    setState((current) => ({ ...current, name }));
  }, []);

  const startGame = useCallback(
    (name: string) => {
      const clean = name.trim().slice(0, 40);
      const wasStarted = state.started;
      setState((current) => ({
        ...current,
        name: clean || current.name,
        started: true,
        startedAt: current.startedAt ?? new Date().toISOString(),
      }));
      if (!wasStarted) {
        const badge = BADGE_BY_ID["first-boot"];
        pushToast({
          kind: "badge",
          title: "BADGE UNLOCKED",
          message: `${badge.name} — ${badge.description}`,
          icon: badge.icon,
        });
      }
    },
    [pushToast, state.started],
  );

  const setSound = useCallback((on: boolean) => {
    setState((current) => ({ ...current, sound: on }));
  }, []);

  const setQuestStage = useCallback((id: QuestId, stage: number) => {
    setState((current) => ({
      ...current,
      quests: {
        ...current.quests,
        [id]: { ...current.quests[id], stage: Math.max(0, Math.min(4, stage)) },
      },
    }));
  }, []);

  const setQuestField = useCallback(
    (id: QuestId, field: "drillDone" | "checkPassed", value: boolean) => {
      setState((current) => {
        const quest = current.quests[id];
        if (quest[field] === value) return current;
        return {
          ...current,
          quests: { ...current.quests, [id]: { ...quest, [field]: value } },
        };
      });
    },
    [],
  );

  const setReflection = useCallback((id: QuestId, value: string) => {
    setState((current) => ({
      ...current,
      quests: {
        ...current.quests,
        [id]: { ...current.quests[id], reflection: value.slice(0, 1200) },
      },
    }));
  }, []);

  const completeQuest = useCallback(
    (id: QuestId) => {
      if (claimingRef.current.has(id)) return;
      if (!state.quests[id].checkPassed || state.quests[id].reflection.trim().length < 40) return;
      claimingRef.current.add(id);
      const before = earnedBadgeIds(state);
      const next: PlayerState = {
        ...state,
        quests: {
          ...state.quests,
          [id]: {
            ...state.quests[id],
            completed: true,
            completedAt: state.quests[id].completedAt ?? new Date().toISOString(),
            stage: 4,
          },
        },
      };
      setState(next);
      playSound("complete");
      const after = earnedBadgeIds(next);
      pushToast({
        kind: "xp",
        title: "+200 XP CLAIMED",
        message: "Quest cleared. The next sector is open.",
        icon: "bolt",
      });
      for (const badgeId of after) {
        if (before.has(badgeId)) continue;
        const badge = BADGE_BY_ID[badgeId];
        if (!badge) continue;
        pushToast({
          kind: "badge",
          title: "BADGE UNLOCKED",
          message: `${badge.name} — ${badge.description}`,
          icon: badge.icon,
        });
      }
      window.setTimeout(() => claimingRef.current.delete(id), 600);
    },
    [playSound, pushToast, state],
  );

  const toggleLoopStep = useCallback((moduleId: number, index: number) => {
    setState((current) => {
      const key = String(moduleId);
      const steps = [...(current.loop[key] ?? [false, false, false, false, false])];
      steps[index] = !steps[index];
      return { ...current, loop: { ...current.loop, [key]: steps } };
    });
  }, []);

  const setGrade = useCallback((categoryId: string, value: number) => {
    setState((current) => ({
      ...current,
      grades: { ...current.grades, [categoryId]: value },
    }));
  }, []);

  const resetProgress = useCallback(() => {
    const blank: PlayerState = {
      ...defaultState(),
      name: state.name,
      started: state.started,
      startedAt: state.startedAt,
      sound: state.sound,
    };
    setState(blank);
    pushToast({
      kind: "info",
      title: "SAVE CLEARED",
      message: "Quest progress reset. Your name and sound setting were kept.",
      icon: "bolt",
    });
  }, [pushToast, state]);

  const xp = earnedXp(state);
  const percent = progressPercent(state);
  const rank = rankFor(xp);
  const nextRank = nextRankFor(xp);
  const completed = completedQuests(state);
  const badges = useMemo(() => earnedBadgeIds(state), [state]);

  const value: PlayerContextValue = {
    state,
    xp,
    percent,
    rank,
    nextRank,
    completed,
    badges,
    toasts,
    setName,
    startGame,
    setSound,
    setQuestStage,
    setQuestField,
    setReflection,
    completeQuest,
    toggleLoopStep,
    setGrade,
    resetProgress,
    pushToast,
    dismissToast,
    playSound,
  };

  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>;
}

export function usePlayer(): PlayerContextValue {
  const context = useContext(PlayerContext);
  if (!context) throw new Error("usePlayer must be used inside PlayerProvider");
  return context;
}
