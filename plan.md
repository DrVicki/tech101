# TECH101 Level Up — Implementation Plan

## Product

A gamified "start here" orientation and weekly workflow for **TECH101 Technology Fundamentals** (first-year, CompTIA Tech+ aligned). The site turns the supplied syllabus into a five-quest boot camp. Students learn how the course works, decode every graded category, map the eight modules, budget their 1,000 points, and rehearse the weekly loop. XP, ranks, badges, and a persistent HUD track progress; a printable/downloadable certificate unlocks at 1,000/1,000 XP.

Static React + TypeScript + Vite site. All student state lives in `localStorage`; no accounts or backend.

## Design

Three directions considered (probability sampled from the tails):

1. **Neon Pixel Arcade** — 0.06 — 16-bit cabinet UI, pixel display type, HUD meters, hard-shadow controls, CRT scanlines. Matches the supplied `shipit` reference.
2. **Paper Quest Zine** — 0.03 — warm risograph paper, sticker badges, hand-annotated map. Friendly but less "IT".
3. **Holographic Mission Control** — 0.02 — thin cyan telemetry, glass panels, orbital diagrams. Credible but cold and less playful.

**Selected: Neon Pixel Arcade.**

- **Design movement:** 16-bit arcade cabinet / CRT boot screen fused with a modern product dashboard. The reference site is the explicit visual brief.
- **Core principles:** The HUD is always on; one decision per screen; chunky, immediate feedback; long-form reading stays comfortable (pixel type is display-only).
- **Color philosophy:** Deep space navy is the cabinet; electric magenta is the attract-mode signature; cyan is process/navigation; lime is earned progress and XP; amber marks due dates; coral marks warnings. Nothing is colored without meaning.
- **Layout paradigm:** Fixed marquee frame around the viewport, a top HUD divided by vertical rules, asymmetric hero (copy left, framed pixel art right), a horizontal quest rail, then chamfered console panels. Never a uniform centered card grid.
- **Signature elements:** Dashed magenta cabinet frame; pixel-cornered panels with a 1px cyan top edge; hard offset shadows on every action; monospaced HUD labels and blinking "PRESS START" cues.
- **Interaction philosophy:** Arcade feedback — answers lock with a stamp, correct choices glow lime, wrong choices shake coral and explain, quest claims fire XP and a badge. Retry is free and framed as learning, not failure.
- **Animation:** Short boot flicker on first paint, 200ms panel reveals, XP bar easing, badge pop, 600ms confetti burst. All disabled under `prefers-reduced-motion`.
- **Typography:** `Press Start 2P` for display only (hero, quest numbers, stat figures); `Space Grotesk` for reading and UI; `JetBrains Mono` for eyebrows, labels, data, and code-like annotations.
- **Brand essence:** The spawn point for a first-year IT student — a course orientation that feels like leveling up. Playful, precise, encouraging.
- **Brand voice:** Direct arcade trash-talk that respects the student. Example lines: "No save file? Everything autosaves to this browser." / "Wrong answers cost zero XP. Guessing costs time."
- **Wordmark & logo:** A notched silicon chip with a lime lightning bolt, paired with `TECH101` in pixel type and `LEVEL UP` in tracked mono.
- **Signature brand color:** Signal lime `#b8ff3d`, reserved for XP, completion, and primary actions.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Attract screen: hero, quest preview, module strip, how to play, instructor credit |
| `/boot` | Five-quest boot camp with stage tabs, drills, knowledge checks, reflections, XP claims |
| `/map` | Eight-module course map with topics, assignments, due dates |
| `/decode` | Assignment decoder with category filters and points/weights |
| `/toolkit` | Grade Lab calculator and Weekly Loop planner (tabbed, deep-linkable) |
| `/awards` | Badge wall, certificate (locked until 1,000 XP), PNG/print export, launch log download |
| `/course` | Full course intel: description, prerequisites, instructors, schedule, grading, policy |

## Architecture

```
src/
  data/course.ts        modules, categories, schedule, instructors, assignment types
  data/quests.ts        five quests: brief, intel cards, drill config, check questions
  data/badges.ts        badge definitions and derivation rules
  lib/player.ts         PlayerState type, defaults, localStorage load/save, XP + rank
  lib/grades.ts         grade math (pure, tested)
  lib/certificate.ts    canvas certificate drawing
  lib/download.ts       text/blob downloads
  context/PlayerContext.tsx  single provider, update helpers, sound
  components/           Hud, QuestRail, Icon, BadgeMedal, drills, KnowledgeCheck, Toast
  pages/                Landing, Boot, ModuleMap, Decoder, Toolkit, Awards, CourseInfo
  styles/               base, components, pages
```

XP model: 200 XP per quest, 1,000 total. Ranks every 200 XP. Badges derive from state (quest completion, 600 XP, 1,000 XP, first full weekly loop, boot started) so they can never drift.

## Validation

TypeScript check, Vitest for grade math and XP/rank/gating logic, production build, route manifest check, desktop + mobile screenshots, full quest playthrough, certificate unlock at 1,000 XP, PNG download, and localStorage persistence.
