# TECH101 Level Up — TODO

## [x] Arcade shell and landing
- Fixed dashed magenta cabinet frame, sticky HUD with logo, XP meter, rank, sound toggle, player name, and five-section navigation.
- Landing hero states the course, instructor, length, format, and first action; framed pixel-art hero; 5-quest preview rail; 8-module strip; "you'll walk away with" and "the rule" panels.
- Responsive at 375px, 768px, and 1280px; visible keyboard focus; reduced-motion support. Mobile 375px scroll width verified at 375px on every route.

## [x] Five-quest boot camp
- Quest rail shows all five quests, duration, XP, active and complete states.
- Each quest has Brief, Intel, Drill, Check, and Log stages; stage gating: check requires drill clear, log requires check passed.
- Five distinct drills: syllabus true/false, sector scanner (click the module), loop builder (order the steps), points multiple choice, pre-flight multi-select.
- Every quest has a 3–5 question knowledge check with instant feedback, explanations, retry, and a pass requirement.
- Quest claim requires check passed + 40-character reflection; awards 200 XP and the quest badge; state persists per quest. All five quests completed in an automated browser run.

## [x] Persistent player state
- Versioned `localStorage` state for name, start, sound, per-quest progress/reflections, weekly loop checks, grade inputs.
- HUD updates XP, level, rank title, and progress percentage immediately; resume works after reload.
- All state is browser-local; privacy note beside reflection fields and downloads.

## [x] Module map and assignment decoder
- All 8 modules with focus, topics, assignment lists, due dates from the syllabus; Module 8 post assessment date not invented; Module 7 Career Task date marked for confirmation.
- Module detail expands; points shown only at the category level the syllabus states (e.g. knowledge checks 60 pts total per module, not per check).
- Decoder filters by assignment type and explains points, weight, what it is, how to win, and the common trap for all seven graded categories.

## [x] Grade Lab
- Seven category inputs with correct maxima (5, 205, 325, 245, 105, 20, 95); live total, percentage, letter grade with no rounding, weight bars, target-grade gap, reset.
- Persists inputs and matches the 900/800/700/600 letter thresholds. Vitest covers the full 1,000-point table and every letter boundary.

## [x] Weekly Loop planner
- Module selector 1–8; five-step loop (Read, Check, Do, Discuss, Verify) with module-specific assignment names and due date.
- Checkable steps persist per module; progress per module and a LOOP RUNNER badge when any module is fully checked.

## [x] Badges and certificate
- Nine badges: First Boot, five quest badges, Halfway Hero (600 XP), Full Send (1,000 XP), Loop Runner (full loop).
- Badge wall shows earned/locked states and earn descriptions.
- Certificate locked below 1,000 XP; at 100% renders student name, course, instructor, date, and 1,000/1,000 XP; print stylesheet and PNG download work.
- Launch log `.txt` download includes name, rank, quest reflections, and loop progress.

## [x] Course intel
- Course description, prerequisites, materials note, seven objectives, three instructor profiles (no invented credentials for Professor Uncangco), published schedule, 1,000-point grade table, letter scale, due-date policy.
- CompTIA Tech+ reference link.

## [x] Validation and delivery
- `tsc --noEmit`, Vitest tests (5/5), and `pnpm build` pass.
- `/manus-routes.json` served as JSON with all seven routes.
- Desktop and mobile screenshots inspected; full five-quest playthrough to 1,000 XP; certificate PNG inspected (1600×1000); no console errors.
- Checkpoint committed and pushed to `origin/main`.
