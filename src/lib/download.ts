import { QUESTS } from "../data/quests";
import { isLoopComplete, rankFor, type PlayerState } from "./player";
import { MODULES } from "../data/course";

export function slugifyName(name: string): string {
  const slug = name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
  return slug || "player";
}

export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 2000);
}

export function downloadText(text: string, filename: string): void {
  downloadBlob(new Blob([text], { type: "text/plain;charset=utf-8" }), filename);
}

export function buildLaunchLog(state: PlayerState, xp: number): string {
  const lines: string[] = [];
  const rank = rankFor(xp);
  lines.push("TECH101 — TECHNOLOGY FUNDAMENTALS");
  lines.push("BOOT SEQUENCE LAUNCH LOG");
  lines.push("Instructor: Dr. Vicki Bealman, Course Director");
  lines.push("==============================================");
  lines.push(`Player: ${state.name || "(no name entered)"}`);
  lines.push(`Rank: ${rank.title} (Level ${rank.level})`);
  lines.push(`XP: ${xp} / 1000`);
  lines.push(`Quests complete: ${QUESTS.filter((q) => state.quests[q.id].completed).length} / 5`);
  lines.push(`Generated: ${new Date().toLocaleString("en-US")}`);
  lines.push("");
  lines.push("NOTE: This log is an orientation record, not a course grade or transcript.");
  lines.push("");

  for (const quest of QUESTS) {
    const progress = state.quests[quest.id];
    lines.push("----------------------------------------------");
    lines.push(`QUEST ${quest.num} — ${quest.title.toUpperCase()}`);
    lines.push(`Status: ${progress.completed ? "CLEARED" : "IN PROGRESS"}`);
    lines.push(`Knowledge check: ${progress.checkPassed ? "PASSED" : "NOT PASSED"}`);
    lines.push(`Reflection prompt: ${quest.reflection}`);
    lines.push("Student reflection:");
    lines.push(progress.reflection.trim() || "(no reflection written)");
    lines.push("");
  }

  lines.push("==============================================");
  lines.push("WEEKLY LOOP PROGRESS");
  for (const module of MODULES) {
    const steps = state.loop[String(module.id)] ?? [];
    lines.push(
      `Module ${module.id} — ${module.title}: ${steps.filter(Boolean).length}/5 steps${isLoopComplete(state, module.id) ? " · COMPLETE" : ""}`,
    );
  }
  lines.push("");
  lines.push("Privacy reminder: this log contains only work saved in your browser. Do not add confidential");
  lines.push("employer, customer, patient, student, financial, or personally sensitive content.");
  return lines.join("\n");
}
