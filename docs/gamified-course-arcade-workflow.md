# Gamified Course Arcade — Workflow Template

Use this template two ways. Part 1 is the build workflow for turning a course syllabus into a playable orientation site like TECH101 Level Up. Part 2 is the fill-in weekly workflow that students can reuse in every module. Replace every `{{PLACEHOLDER}}` with course facts.

The finished site is a static React app with five gated quests, a weekly loop planner, a grade calculator, badges, and a certificate.

## Part 1 — Build workflow

## Non-negotiables

- The syllabus is the source of truth. Never invent a due date, point value, instructor credential, or assignment name.
- When the syllabus does not publish a date, write "confirm the exact date in your course" instead of guessing.
- Keep points at the level the syllabus states. If a category says "60 points total in Modules 2–6," do not show 60 points on each individual knowledge check.
- Every quest must have a drill, a knowledge check, and a written reflection. The check and reflection both gate the XP claim.
- Grade math must sum to the published total and must not round up.
- Student state stays in the browser unless the project explicitly adds accounts and a backend.
- The certificate confirms orientation completion, not a course grade, transcript, or external certification.

## Phase 0 — Intake the syllabus

Collect these inputs before writing code. Put them in one source file or a structured notes document.

| Input | Required | Source | Quality gate |
| --- | --- | --- | --- |
| Course code and title | Yes | Syllabus | Exact spelling and capitalization |
| Audience and level | Yes | Syllabus or instructor | One sentence, no assumptions about age or major |
| Course dates | Yes | Syllabus | Start and end dates, plus every published deadline |
| Module list | Yes | Syllabus | Every module number, title, and topic |
| Graded categories | Yes | Syllabus | Points, weight, module coverage, and breakdown |
| Assignment schedule | Yes | Syllabus | Assignment name, module, due date, and any point note |
| Course objectives | Yes | Syllabus | One objective per module where possible |
| Instructor profiles | Yes | Syllabus | Use supplied bios only; omit missing details |
| Materials and prerequisites | Yes | Syllabus | Exact policy, including "no purchase required" if stated |
| Design reference | Optional | Client | One reference site or a named visual direction |
| Certificate signer | Yes | Instructor | Name and title exactly as they should appear |

Extraction rules:

1. Copy assignment names exactly. Do not "clean up" a name that students will search for in the course shell.
2. Record each category's points and weight. Check that the points sum to the published total and the weights sum to 100%.
3. Record the category breakdown. A category can span several modules and still have one total.
4. Record whether each module's due date applies to every item in that module.
5. Mark unpublished dates explicitly. Keep them marked in the data, not only in a footnote.
6. Capture the course description, prerequisites, materials note, and due-date policy in the course data file.

## Phase 1 — Model the content

Create data files before building pages. The site should render from structured data, not from prose typed into components.

### Course record

| Field | Example | Rule |
| --- | --- | --- |
| `code` | `TECH101` | Exact course code |
| `title` | `Technology Fundamentals` | Exact course title |
| `description` | Syllabus description | Do not rewrite the official description |
| `prerequisites` | Placement or BUSN062/MATH062 | Preserve the "and/or" logic |
| `materials` | Everything is integrated | Preserve purchase exceptions |
| `totalPoints` | `1000` | Must equal the category sum |
| `credential` | `CompTIA Tech+` | Use "aligned" or "prepares you" only if the syllabus does |
| `scheduleWindow` | `Jan 10 – Mar 27, 2027` | Exact dates |
| `duePolicy` | Instructor schedule statement | Quote or closely paraphrase |

### Module record

| Field | Purpose |
| --- | --- |
| `id` | Stable number used in routes and state |
| `title` | Student-facing module name |
| `tagline` | Short arcade-style label, clearly separate from the official title |
| `focus` | One sentence on what the module teaches |
| `topics` | 4–6 concrete topics |
| `assignments` | Name, type, and optional note |
| `due` | Full due date, or a "confirm" instruction |
| `dueShort` | Compact label for cards and links |
| `note` | Unpublished or exceptional date information |
| `accent` | One of the design system accents |

### Grade category record

| Field | Purpose |
| --- | --- |
| `id`, `label`, `short` | Stable key and student-facing names |
| `points` | Maximum points from the syllabus |
| `weight` | Percentage from the syllabus |
| `breakdown` | Module-level point distribution |
| `modules` | Modules covered |
| `what` | Plain explanation of the category |
| `win` | The behavior that earns the points |
| `trap` | The common way students lose points |
| `accent` | Visual category color |

### Quest record

| Field | Purpose |
| --- | --- |
| `id`, `num`, `title`, `short` | Stable identity and display labels |
| `eyebrow`, `duration`, `xp`, `icon`, `accent` | Arcade presentation |
| `badgeId` | Badge awarded on claim |
| `objective` | What the student can do after the quest |
| `why` | Why it matters in the first week |
| `intel` | Three cards: tag, title, body, optional bullet points |
| `drill` | One of the five drill types |
| `check` | 3–5 questions with options, answer index, explanation |
| `reflection` | One applied question, not a summary prompt |

### Invariants to assert

- `sum(category.points) === course.totalPoints`
- `sum(category.weight) === 100`
- `sum(quest.xp) === course.totalPoints` when XP mirrors points
- Every quest has exactly one badge
- Every knowledge check has one valid answer index
- Every module due date is a real date or contains "confirm"
- Every assignment has a type that exists in the type map
- Every badge rule can be derived from `PlayerState`

## Phase 2 — Set the design system

Use one visual direction and apply it everywhere. The TECH101 example uses a neon 16-bit arcade cabinet.

| Token | Role |
| --- | --- |
| `--bg` | Cabinet/background |
| `--panel` | Console panel |
| `--ink` | Primary text |
| `--muted` | Body text |
| `--dim` | Labels and metadata |
| `--cyan` | Navigation and process |
| `--magenta` | Brand accent and warnings |
| `--lime` | XP, completion, primary actions |
| `--amber` | Due dates and attention |
| `--coral` | Errors and locked states |

Design rules:

- Use a pixel display face for headings and numbers only. Use a readable sans for paragraphs.
- Keep the HUD visible: course identity, XP, rank, sound control, player name, and primary navigation.
- Give every screen one main decision. Do not stack two primary actions.
- Use hard offset shadows, pixel corners, and dashed frames as repeated motifs.
- Make focus states visible and disable animation under `prefers-reduced-motion`.
- Check 375px, 768px, and 1280px before delivery.

## Phase 3 — Build the app shell

| Route | Job | Must include |
| --- | --- | --- |
| `/` | Attract screen | Promise, start action, quest preview, module strip, how to play, instructor credit |
| `/boot` | Quest workspace | Quest rail, five stage tabs, drill, check, reflection, XP claim |
| `/map` | Course map | Eight expandable module cards, assignments, due dates, point notes |
| `/decode` | Assignment decoder | Seven category cards and a filterable assignment index |
| `/toolkit` | Planning tools | Grade Lab and Weekly Loop tabs |
| `/awards` | Rewards | Badge wall, certificate, PNG/print export, launch log |
| `/course` | Course intel | Description, objectives, instructors, schedule, grade table, policy |

Implementation order:

1. Create the data files and pure calculation modules.
2. Create the player state provider and localStorage load/save.
3. Build the HUD, footer, icons, buttons, and panel primitives.
4. Build the landing page.
5. Build the quest engine and one complete quest.
6. Add the remaining quests and all five drill types.
7. Build the map, decoder, grade lab, weekly loop, awards, and course page.
8. Add the certificate renderer, print styles, and launch log.
9. Add tests, responsive fixes, and the route manifest.

## Phase 4 — Implement the quest engine

Each quest uses the same five-stage pattern.

| Stage | Student sees | Unlock rule | Completion rule |
| --- | --- | --- | --- |
| Brief | Objective, why it matters, reward, duration | Always open | Enter Intel |
| Intel | Three field notes | Always open | Start Drill |
| Drill | One mini-game | Always open | Clear the drill |
| Check | 3–5 questions with explanations | Drill cleared | Answer every question correctly |
| Log | Reflection prompt and claim checklist | Check passed | 40+ characters and claim |

Interaction rules:

- Wrong drill answers show an explanation and allow another attempt.
- Wrong check answers show the correct answer, an explanation, and a retry.
- The check cannot be skipped. The claim button stays disabled until the check passes and the reflection reaches 40 characters.
- Claiming awards 200 XP, marks the quest complete, records the completion date, and unlocks the quest badge.
- Reloading restores the saved stage, drill status, check status, and reflection.
- After the final quest, the next action points to the certificate.

### Five drill types

| Type | Interaction | Best for | Clear condition |
| --- | --- | --- | --- |
| True/false | Call each statement true or false | Myths, policy facts, syllabus details | All statements answered |
| Sector | Click the module that owns a task | Module map and assignment routing | All rounds answered |
| Sequence | Place steps in the correct order | Weekly workflow, process, lifecycle | Exact order locked |
| Choice | Answer multiple-choice questions | Points, thresholds, definitions | All questions answered |
| Multi-select | Select every correct move | Launch checklist, safety rules, study habits | Exact set selected and checked |

### Five-quest content pattern

| Quest | Question it answers | Example drill |
| --- | --- | --- |
| 1. Identity | What is this course, who teaches it, what do I need? | True/false |
| 2. Map | Which module owns each task? | Sector scanner |
| 3. Workflow | What do I do each week, in what order? | Sequence builder |
| 4. Budget | Where are the points and what do I need for each letter? | Multiple choice |
| 5. Launch | What do I do before the first deadline? | Multi-select |

Keep the arcade language separate from official course language. A quest title can be playful; an assignment name must stay exact.

## Phase 5 — Build the planning tools

### Grade Lab

Rules:

- One input per graded category, with the syllabus maximum.
- Clamp each score to `0..max` and round to a whole number.
- Calculate `earned = sum(clamped scores)`.
- Calculate `percent = earned / total * 100`.
- Assign the first letter whose minimum is less than or equal to earned points.
- Do not round 89.9% up to an A.
- Show the target-grade gap, weight bars, and a reset action.
- Persist inputs in the same player state.

Test at least these cases:

| Case | Expected |
| --- | --- |
| All categories at maximum | 100%, A |
| Exactly 900 points | A |
| 899 points | B |
| Exactly 800 points | B |
| 799 points | C |
| Exactly 700 points | C |
| 699 points | D |
| Exactly 600 points | D |
| 599 points | F |
| Score above a category maximum | Clamped to maximum |
| Negative or non-numeric score | 0 |

### Weekly Loop

Every module uses the same five-step workflow. Auto-fill the items from the module's assignment list.

| Step | What happens | Evidence to leave |
| --- | --- | --- |
| READ | Open the readings and capture vocabulary | Notes or annotations |
| CHECK | Take the knowledge checks while the reading is fresh | Completed checks and reviewed misses |
| DO | Complete the activity, AI integration, career task, or objective | File, screenshot, or written explanation |
| DISCUSS | Post the initial answer and reply to classmates | Initial post and replies |
| VERIFY | Confirm every item is submitted before the deadline | Gradebook check |

Store five checkboxes per module. Show `0/5` progress. Award the Loop Runner badge the first time any module reaches `5/5`.

## Phase 6 — Add rewards and the certificate

Badge set:

| Badge | Rule |
| --- | --- |
| First Boot | Player starts the run |
| Quest badges (one per quest) | Claim that quest |
| Halfway Hero | Earn 600 XP |
| Full Send | Earn 1,000 XP |
| Loop Runner | Complete all five steps for any module |

Derive badges from state on every render. Do not store a separate badge list that can drift.

Certificate rules:

- Lock below 100% XP.
- Unlock at 100% XP, regardless of whether the optional Loop Runner badge is earned.
- Include student name, course, course director, completion date, quest count, rank, and `1,000 / 1,000 XP`.
- Render a 1600×1000 PNG from canvas after `document.fonts.ready`.
- Provide a print stylesheet that hides everything except `#certificate`.
- Add a plain-text launch log with name, rank, XP, quest status, reflections, and loop progress.
- Label the certificate as orientation completion, not an official grade or certification.

## Phase 7 — Validate before delivery

Run these checks in order.

```bash
pnpm test
pnpm typecheck
pnpm build
curl -s http://localhost:3000/manus-routes.json
```

Then verify in a browser:

- [ ] Every route renders at 1440px and 375px.
- [ ] Mobile scroll width equals the viewport on every route.
- [ ] No console errors on any route.
- [ ] A fresh player can start, name the save file, and reload without losing progress.
- [ ] All five quests can be completed through the UI.
- [ ] Each drill type can be cleared and each knowledge check can be passed.
- [ ] XP increases by 200 per quest and stops at 1,000.
- [ ] The certificate unlocks at 1,000 XP.
- [ ] The PNG downloads at 1600×1000.
- [ ] The print view contains only the certificate.
- [ ] The launch log downloads and includes reflections.
- [ ] The grade calculator returns A at 900, B at 800, C at 700, D at 600, and F at 599.
- [ ] The weekly loop reaches 5/5 and awards Loop Runner.
- [ ] Unpublished dates are marked for confirmation.
- [ ] Category points sum to the course total.
- [ ] The route manifest lists every page and returns JSON, not the SPA HTML.

## Phase 8 — Deliver

- Set the build command and output directory.
- Add a static SPA fallback route.
- Set a durable HTTPS logo URL in the platform metadata.
- Commit the source and push the checkpoint.
- Direct the user to Preview; do not present the reference site as the delivered site.
- State that progress is browser-local and the certificate is not an official record.

## Adaptation worksheet

Fill this in before starting a new instance.

| Field | Value |
| --- | --- |
| Course code | `{{COURSE_CODE}}` |
| Course title | `{{COURSE_TITLE}}` |
| Audience | `{{AUDIENCE}}` |
| Schedule window | `{{START_DATE}} – {{END_DATE}}` |
| Total points | `{{TOTAL_POINTS}}` |
| Module count | `{{MODULE_COUNT}}` |
| Quest count | `{{QUEST_COUNT}}` |
| XP per quest | `{{XP_PER_QUEST}}` |
| Certificate threshold | `{{CERTIFICATE_THRESHOLD}}` |
| Certificate signer | `{{SIGNER_NAME}}`, `{{SIGNER_TITLE}}` |
| Primary accent | `{{PRIMARY_COLOR}}` |
| Reference site | `{{REFERENCE_URL}}` |
| State storage | Browser-local / backend |
| Unpublished dates | `{{CONFIRM_IN_COURSE}}` |

## Copy-paste build brief

Use this prompt with a new syllabus attached.

```text
Build a gamified course orientation site from the attached syllabus.

Product:
A static React + TypeScript + Vite site that turns the syllabus into a five-quest
boot camp, an eight-module map, a weekly workflow planner, a grade calculator,
badges, and a certificate at 100% XP.

Source rules:
- The syllabus is the source of truth.
- Do not invent due dates, points, credentials, or assignment names.
- Mark unpublished dates "confirm the exact date in your course."
- Keep points at the category level the syllabus states; do not imply per-check points.
- Use supplied instructor bios only.

Routes:
/ landing, /boot quests, /map modules, /decode assignments, /toolkit grade lab
and weekly loop, /awards badges and certificate, /course full course intel.

Quest engine:
Five quests, 200 XP each. Each quest has Brief, Intel, Drill, Check, and Log stages.
The check requires the drill; the claim requires the check and a 40-character
reflection. Use five different drill types. Every check has explanations and retry.

Planning tools:
Grade Lab with one input per category, correct maxima, no rounding, and letter
thresholds from the syllabus. Weekly Loop with five steps per module: READ, CHECK,
DO, DISCUSS, VERIFY. Persist progress in versioned localStorage.

Rewards:
Nine badges derived from state. Certificate at 100% XP with name, course, signer,
date, PNG download, and print stylesheet. Launch log text download.

Design:
Neon 16-bit arcade cabinet: dark navy, pixel display type, HUD meters, dashed
magenta frame, lime primary actions, cyan process labels, coral errors.

Validation:
Unit tests for grade math, typecheck, production build, route manifest, desktop
and mobile screenshots, full quest playthrough, certificate PNG, print view,
localStorage persistence, and no console errors.

Deliver:
Set the build command and SPA fallback, save a checkpoint, and point the user to
Preview. Do not present the reference site as the deliverable.
```

## Reusable build sequence

```mermaid
flowchart TD
    A[Intake syllabus] --> B[Model course data]
    B --> C[Set design tokens]
    C --> D[Build app shell]
    D --> E[Build quest engine]
    E --> F[Build planning tools]
    F --> G[Add badges and certificate]
    G --> H[Validate desktop and mobile]
    H --> I[Checkpoint and Preview]
```

The order matters. Content first, then the game layer, then the tools, then the rewards. Building the certificate before the XP rules are stable creates rework.

## Part 2 — Weekly workflow template

Copy this block for each module week.

```text
WEEK OF: ____________________
MODULE: ____________________
DUE: _______________________ at 11:59 pm

READ
- Readings:
- Three terms I can explain:

CHECK
- Knowledge checks:
- Misses I reviewed:

DO
- Activity / AI integration / career task:
- Evidence I will submit:
- What I did and why:

DISCUSS
- Initial post:
- Two classmates I will reply to:

VERIFY
- Every item submitted:
- Gradebook checked:
- Calendar reminder set for the next Sunday:
```

Time budget for a 5-step week:

| Step | Suggested time | Output |
| --- | --- | --- |
| READ | 30–45 min | Notes and vocabulary |
| CHECK | 20–30 min | Completed checks |
| DO | 45–90 min | Submitted evidence with explanation |
| DISCUSS | 20–30 min | Initial post and replies |
| VERIFY | 10 min | Submission confirmation |
