# TECH101 Level Up

**Live site:** [tech101levelup.org](https://tech101levelup.org/)

[![TECH101 Level Up homepage preview](docs/images/tech101-levelup-preview.png)](https://tech101levelup.org/)

An interactive, gamified course companion for **TECH101: Technology Fundamentals**, a first-year university course aligned with the CompTIA Tech+ certification.

TECH101 Level Up turns course orientation into a five-quest arcade boot camp, then gives students a persistent command center for exploring the eight course modules, decoding assignments, planning the weekly workflow, estimating grades, earning badges, and unlocking a printable certificate.

The site is a static React single-page application. It has no backend, user accounts, or external database; student progress is stored locally in the browser.

## Highlights

- **Five-quest Boot Camp** — Each quest moves through Brief, Intel, Drill, Check, and Log stages. Students complete an interactive drill, pass a knowledge check, record a reflection, and earn XP and a badge.
- **Course Map** — All eight modules with topics, assignments, due dates, and expandable module details.
- **Assignment Decoder** — Explains what each graded assignment category is, how to succeed, and the common trap to avoid.
- **Grade Lab** — A live 1,000-point grade calculator with category weights, letter-grade thresholds, and target-grade guidance.
- **Weekly Loop Planner** — A five-step Read, Check, Do, Discuss, Verify workflow for each module, with persistent checklists.
- **Badges and Certificate** — Nine achievements, a badge wall, and a certificate that unlocks at 1,000 XP.
- **Course Intel** — Course description, prerequisites, objectives, instructor profiles, schedule, grading breakdown, and due-date policy.
- **Local-first progress** — Name, XP, quest work, reflections, planner checks, and grade inputs survive page reloads through versioned `localStorage` state.

## Routes

| Route | Page | Purpose |
| --- | --- | --- |
| `/` | Landing | Course introduction, quest preview, module strip, and first action |
| `/boot` | Boot Camp | Five guided quests with drills, knowledge checks, and reflections |
| `/map` | Course Map | Eight-module course explorer |
| `/decode` | Assignment Decoder | Assignment-type guide and success strategies |
| `/toolkit` | Toolkit | Grade Lab and Weekly Loop planner |
| `/awards` | Awards & Certificate | Badge wall, certificate, and launch-log download |
| `/course` | Course Intel | Syllabus-level course information and policies |

## Tech stack

- React 18
- TypeScript 5
- Vite 6
- React Router 6 (`BrowserRouter`)
- Plain CSS with responsive layouts and reduced-motion support
- Vitest for grade-calculation tests

## Getting started

### Prerequisites

- Node.js 20 or newer
- pnpm 9 or newer

### Install and run

```bash
pnpm install
pnpm dev
```

The development server runs at [http://localhost:3000](http://localhost:3000).

### Available scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the Vite development server on port 3000 |
| `pnpm build` | Type-check with TypeScript and build the production site to `dist/` |
| `pnpm preview` | Preview the production build on port 3000 |
| `pnpm test` | Run the Vitest test suite once |
| `pnpm typecheck` | Run TypeScript without emitting files |

## Project structure

```text
.
├── public/
│   ├── images/                 # Local hero and section artwork
│   ├── favicon.svg
│   ├── manus-routes.json       # Route manifest for the hosting platform
│   └── tech101-logo.png
├── src/
│   ├── components/             # HUD, quest rail, drills, grade lab, certificate, and shared UI
│   ├── context/                # Player state provider and persistence
│   ├── data/                   # Course modules, quests, and badge definitions
│   ├── lib/                    # Grade math, player state, certificate, downloads, and assets
│   ├── pages/                  # One component per application route
│   ├── styles/                 # Base, landing, and application styles
│   ├── App.tsx                 # Route definitions and application shell
│   └── main.tsx                # React entry point
├── docs/
│   ├── images/                  # README and documentation preview images
│   └── gamified-course-arcade-workflow.md
├── app.config.ts               # Platform metadata and logo URL
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Customizing course content

Most content is data-driven and can be updated without changing page components:

- `src/data/course.ts` — course description, objectives, modules, assignments, due dates, grade categories, and instructor profiles.
- `src/data/quests.ts` — boot-camp quest prompts, drills, knowledge checks, and reflections.
- `src/data/badges.ts` — badge names, earn conditions, and artwork references.
- `src/lib/grades.ts` — grade totals, clamping, percentages, and letter-grade thresholds. Update `src/lib/grades.test.ts` alongside any grading changes.
- `src/styles/` — visual theme, layout, responsive behavior, and animation.

To reset a student's saved progress during development, clear the `tech101-levelup-v1` key from the browser's local storage.

## Build and deployment

```bash
pnpm build
```

The production output is written to `dist/`. Deploy that directory to any static host. Because the application uses `BrowserRouter`, configure the host to serve `index.html` as the fallback for unknown paths so client-side routes such as `/boot` and `/awards` resolve correctly.

## Privacy

TECH101 Level Up does not require an account and does not transmit saved course progress to a server. Progress and reflections remain in the browser's local storage on the device where they were entered.
