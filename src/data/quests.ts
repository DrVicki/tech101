import type { IconName } from "../lib/icons";

export type QuestId = "brief" | "map" | "loop" | "score" | "launch";

export type QuizQuestion = {
  id: string;
  prompt: string;
  options: string[];
  answer: number;
  explain: string;
};

export type TrueFalseStatement = {
  text: string;
  answer: boolean;
  explain: string;
};

export type SectorRound = {
  prompt: string;
  answer: number;
  explain: string;
};

export type SequenceStep = {
  id: string;
  label: string;
  detail: string;
};

export type ChoiceOption = {
  id: string;
  text: string;
  correct: boolean;
  explain: string;
};

export type Drill =
  | { kind: "truefalse"; title: string; instructions: string; statements: TrueFalseStatement[] }
  | { kind: "sector"; title: string; instructions: string; rounds: SectorRound[] }
  | { kind: "sequence"; title: string; instructions: string; steps: SequenceStep[] }
  | { kind: "choice"; title: string; instructions: string; questions: QuizQuestion[] }
  | { kind: "multiselect"; title: string; instructions: string; options: ChoiceOption[] };

export type IntelCard = {
  tag: string;
  title: string;
  body: string;
  points?: string[];
};

export type Quest = {
  id: QuestId;
  num: string;
  title: string;
  short: string;
  eyebrow: string;
  duration: string;
  xp: number;
  icon: IconName;
  accent: "cyan" | "magenta" | "lime" | "amber";
  badgeId: string;
  objective: string;
  why: string;
  intel: IntelCard[];
  drill: Drill;
  check: QuizQuestion[];
  reflection: string;
};

export const QUESTS: Quest[] = [
  {
    id: "brief",
    num: "01",
    title: "Know Your Crew",
    short: "BRIEF",
    eyebrow: "Quest 01 // The Mission",
    duration: "4 min",
    xp: 200,
    icon: "chip",
    accent: "cyan",
    badgeId: "syllabus-signal",
    objective:
      "Explain what TECH101 covers, who teaches it, what you need to buy, and which credential it targets.",
    why: "You cannot play a game you do not understand. Four minutes here saves you from guessing your way through the first week.",
    intel: [
      {
        tag: "MISSION",
        title: "What TECH101 actually is",
        body: "TECH101 Technology Fundamentals is the foundation course for students who are new to computing and information technology. It does not assume you already build PCs or write code. It starts with the parts, then adds devices, operating systems, software, data, networks, and security.",
        points: [
          "Aligned with the CompTIA Tech+ certification",
          "Eight modules, each adding one layer of the stack",
          "1,000 points across seven graded categories",
        ],
      },
      {
        tag: "PARTY",
        title: "Who is teaching you",
        body: "Dr. Vicki Bealman is the course director and a full stack instructor and curriculum developer. Dr. La’Quata Sumter is a professor whose credentials include CompTIA IT Fundamentals, A+, Network+, and Project+. Professor Annette Uncangco also teaches the course.",
        points: [
          "Dr. Vicki Bealman — Course Director",
          "Dr. La’Quata Sumter — Professor",
          "Professor Annette Uncangco — Professor",
        ],
      },
      {
        tag: "LOADOUT",
        title: "What you need to bring",
        body: "Nothing to buy. The syllabus says everything needed for TECH101 is integrated directly. Eligibility is based on placement results or successful completion of BUSN062 and/or MATH062.",
        points: [
          "No textbook or lab kit purchase",
          "Placement, BUSN062, or MATH062 for eligibility",
          "The published runway: Jan 10 – Mar 27, 2027",
        ],
      },
    ],
    drill: {
      kind: "truefalse",
      title: "Syllabus Fact-Check",
      instructions: "Five statements. Call each one TRUE or FALSE. Every answer explains itself.",
      statements: [
        {
          text: "TECH101 is built for students who are new to computing and IT.",
          answer: true,
          explain: "The syllabus describes it as foundational knowledge for students unfamiliar with computing and IT.",
        },
        {
          text: "You must buy a textbook and a lab kit before Module 1.",
          answer: false,
          explain: "No purchase is required. Everything needed is integrated directly.",
        },
        {
          text: "The course aligns with the CompTIA Tech+ certification.",
          answer: true,
          explain: "The syllabus states the alignment explicitly and describes Tech+ as an entry-level credential.",
        },
        {
          text: "Dr. Sumter holds CompTIA IT Fundamentals, A+, Network+, and Project+ certifications.",
          answer: true,
          explain: "Those four CompTIA credentials are listed in her faculty bio, along with an FAA Remote Pilot Certificate.",
        },
        {
          text: "The published assignment schedule starts with Module 2 on January 10.",
          answer: false,
          explain: "January 10 is the Module 1 deadline: course objectives, discussion, HDD activity, knowledge check, and reading.",
        },
      ],
    },
    check: [
      {
        id: "b1",
        prompt: "Which credential does TECH101 align with?",
        options: ["CompTIA A+", "CompTIA Tech+", "Cisco CCNA", "Microsoft Azure Fundamentals"],
        answer: 1,
        explain:
          "The syllabus names CompTIA Tech+ as the entry-level credential this course prepares you to pursue.",
      },
      {
        id: "b2",
        prompt: "What do you need to purchase for this course?",
        options: [
          "Nothing — the materials are integrated",
          "A textbook and a lab kit",
          "A CompTIA exam voucher",
          "A Raspberry Pi and a router",
        ],
        answer: 0,
        explain:
          "The course materials note is explicit: everything needed for TECH101 is integrated directly, and no additional materials need to be purchased.",
      },
      {
        id: "b3",
        prompt: "Which list names all three instructors?",
        options: [
          "Dr. Vicki Bealman, Dr. La’Quata Sumter, Professor Annette Uncangco",
          "Dr. Vicki Bealman, Dr. La’Quata Sumter, Professor Maria Chen",
          "Dr. La’Quata Sumter, Professor Annette Uncangco, Dr. James Okafor",
          "Dr. Vicki Bealman, Professor Annette Uncangco, Professor Dana Reed",
        ],
        answer: 0,
        explain:
          "The syllabus lists Dr. Vicki Bealman, Dr. La’Quata Sumter, and Professor Annette Uncangco.",
      },
    ],
    reflection:
      "Which part of TECH101 are you most nervous about, and which part are you most curious about? Name both.",
  },
  {
    id: "map",
    num: "02",
    title: "Map the Sectors",
    short: "MAP",
    eyebrow: "Quest 02 // The World",
    duration: "4 min",
    xp: 200,
    icon: "map",
    accent: "magenta",
    badgeId: "sector-cartographer",
    objective:
      "Match each module to its core topic and locate where a specific assignment belongs.",
    why: "When an assignment mentions a VPN or a .html file, you should know which sector you are standing in before you open it.",
    intel: [
      {
        tag: "SECTOR 01–03",
        title: "Parts, devices, and the operating system",
        body: "Module 1 opens the box: core hardware, peripherals, connectors. Module 2 connects devices — Bluetooth printing, docking stations, computing devices, and the Internet of Things. Module 3 works inside the operating system with user accounts, default browsers, and software applications.",
        points: ["M1 · Core Hardware — Jan 10", "M2 · Peripherals, Devices & IoT — Jan 17", "M3 · Operating Systems & Software — Jan 24"],
      },
      {
        tag: "SECTOR 04–06",
        title: "Code, networks, and defense",
        body: "Module 4 moves from using software to making it: programming concepts, databases, and an AI-generated webpage. Module 5 connects machines: home wireless networks, cloud computing, and an AI-assisted virtual machine. Module 6 defends the stack: threats, malware analysis, best practices, and VPN configuration.",
        points: ["M4 · Code & Data — Jan 31", "M5 · Networks & Cloud — Feb 7", "M6 · Security — Feb 14"],
      },
      {
        tag: "SECTOR 07–08",
        title: "Career and the final assessment",
        body: "Module 7 is digital literacy, professional communication, and DeVry Career Services, plus a 20-point career skills check. Module 8 is the 95-point post assessment. The published schedule does not give a calendar date for that assessment, so confirm it in your course before you plan around it.",
        points: ["M7 · Digital Literacy & Career — Feb 21", "M8 · Post Assessment — confirm exact date", "Flashcards — Sat Mar 27, 2027"],
      },
    ],
    drill: {
      kind: "sector",
      title: "Sector Scanner",
      instructions: "Five tasks. Click the module where each one lives.",
      rounds: [
        {
          prompt: "Configuring a VPN connection",
          answer: 6,
          explain: "VPN configuration is a Module 6 security activity.",
        },
        {
          prompt: "Creating a home wireless network",
          answer: 5,
          explain: "The home wireless network activity is in Module 5, Networks & Cloud.",
        },
        {
          prompt: "Replacing the internal HDD",
          answer: 1,
          explain: "The HDD replacement activity belongs to Module 1, Core Hardware.",
        },
        {
          prompt: "Creating and saving the .html file",
          answer: 4,
          explain: "That is Part B of the Module 4 AI Integration build.",
        },
        {
          prompt: "Setting the default browser",
          answer: 3,
          explain: "Default browser settings are an operating system task in Module 3.",
        },
      ],
    },
    check: [
      {
        id: "m1",
        prompt: "Which module covers database fundamentals?",
        options: ["Module 1", "Module 3", "Module 4", "Module 6"],
        answer: 2,
        explain:
          "Module 4 pairs Software Development with Database Fundamentals, alongside the AI webpage build.",
      },
      {
        id: "m2",
        prompt: "Where does the post assessment live?",
        options: ["Module 4", "Module 6", "Module 7", "Module 8"],
        answer: 3,
        explain:
          "The 95-point post assessment is listed under Module 6 but is due in Module 8. Module 8 is the assessment sector.",
      },
      {
        id: "m3",
        prompt: "Which module pairs digital literacy with DeVry Career Services?",
        options: ["Module 2", "Module 5", "Module 7", "Module 8"],
        answer: 2,
        explain:
          "Module 7 covers Digital Literacy & Communication and Career Services of DeVry, plus the 20-point career skills check.",
      },
    ],
    reflection:
      "Which module looks hardest to you, and which earlier module gives you the foundation for it?",
  },
  {
    id: "loop",
    num: "03",
    title: "Run the Loop",
    short: "LOOP",
    eyebrow: "Quest 03 // The Workflow",
    duration: "5 min",
    xp: 200,
    icon: "loop",
    accent: "lime",
    badgeId: "loop-legend",
    objective:
      "Order the five-step weekly workflow and choose the right next move when a week goes sideways.",
    why: "The course repeats the same rhythm every week. If you learn the rhythm once, you stop rebuilding your plan from scratch every Monday.",
    intel: [
      {
        tag: "STEP 01–02",
        title: "Read, then check",
        body: "Every module gives you readings before its knowledge checks. Read first. Then take the check while the vocabulary is fresh. The knowledge checks are 32.5% of your grade — the largest single category — and Module 1 also has a check.",
        points: ["READ · the module readings", "CHECK · the knowledge checks", "No separate points for reading; it sets up the check"],
      },
      {
        tag: "STEP 03–04",
        title: "Do, then discuss",
        body: "Next come the hands-on work and the conversation. Activities and AI Integration ask you to produce evidence and explain your choices. Discussions ask for an initial post plus replies that add something a classmate can use.",
        points: ["DO · activities and AI integration", "DISCUSS · initial post + replies", "Activities + AI = 35% of the grade"],
      },
      {
        tag: "STEP 05",
        title: "Verify before Sunday",
        body: "Every published deadline is Sunday at 11:59 pm, except the flashcard deadline on Saturday, March 27, 2027. The final step is not another assignment; it is a two-minute check that every item is submitted and nothing is sitting in draft.",
        points: ["VERIFY · submitted, not drafted", "Due dates · Sundays 11:59 pm", "Flashcards · Sat Mar 27, 2027"],
      },
    ],
    drill: {
      kind: "sequence",
      title: "Loop Builder",
      instructions: "Five moves are shuffled. Click them in the order you should run a module week.",
      steps: [
        { id: "read", label: "READ", detail: "Open the module readings and take notes on the vocabulary." },
        { id: "check", label: "CHECK", detail: "Take the knowledge checks while the reading is fresh." },
        { id: "do", label: "DO", detail: "Complete the activity or AI integration and capture evidence." },
        { id: "discuss", label: "DISCUSS", detail: "Post your initial discussion answer, then reply to classmates." },
        { id: "verify", label: "VERIFY", detail: "Confirm every item is submitted before Sunday at 11:59 pm." },
      ],
    },
    check: [
      {
        id: "l1",
        prompt: "Which step should come first in a module week?",
        options: [
          "Post the discussion reply",
          "Read the module readings",
          "Submit the activity",
          "Take the post assessment",
        ],
        answer: 1,
        explain:
          "Read first. The knowledge check and the activity both assume you have met the module vocabulary.",
      },
      {
        id: "l2",
        prompt:
          "It is Saturday night. You read the module and finished the activity, but you skipped the knowledge check. What is the best next move?",
        options: [
          "Take the knowledge check before Sunday at 11:59 pm",
          "Wait until next week and take two checks",
          "Skip it — the activity is worth more",
          "Post the discussion and go to bed",
        ],
        answer: 0,
        explain:
          "The check is the largest category in the course. Take it before the deadline, then verify the discussion and activity are both submitted.",
      },
      {
        id: "l3",
        prompt: "Where do activities and AI integration belong in the loop?",
        options: ["READ", "CHECK", "DO", "VERIFY"],
        answer: 2,
        explain:
          "Activities and AI integration are the DO step: hands-on work where you produce evidence and explain your decisions.",
      },
    ],
    reflection:
      "Which step of the loop is most likely to slip for you, and what will you do first each week to protect it?",
  },
  {
    id: "score",
    num: "04",
    title: "Budget the Points",
    short: "SCORE",
    eyebrow: "Quest 04 // The Scoreboard",
    duration: "4 min",
    xp: 200,
    icon: "calculator",
    accent: "amber",
    badgeId: "point-prophet",
    objective:
      "Read the 1,000-point gradebook, identify the highest-leverage categories, and calculate a letter grade.",
    why: "Points are not all worth the same. Knowing where 77.5% of your grade lives tells you which week to protect when life gets loud.",
    intel: [
      {
        tag: "THE BOARD",
        title: "Seven buckets, 1,000 points",
        body: "Knowledge Checks 325, Activities 245, Discussions 205, AI Integration 105, Post Assessment 95, Module 7 Career Task 20, and the Module 1 Course Objective 5. Those are the only graded categories listed in the syllabus.",
        points: ["Knowledge Checks · 325 · 32.5%", "Activities · 245 · 24.5%", "Discussions · 205 · 20.5%"],
      },
      {
        tag: "THE BIG THREE",
        title: "Protect 77.5% of the grade",
        body: "Knowledge Checks, Activities, and Discussions together are 775 of the 1,000 points. The post assessment is 95 points, and the Module 1 objective is 5. A missed five-point task is not the emergency; a skipped knowledge check is.",
        points: ["775 points in three categories", "Post Assessment · 95 points", "Course Objective · 5 points"],
      },
      {
        tag: "NO ROUNDING",
        title: "The letter line is hard",
        body: "A is 900–1,000, B is 800–899, C is 700–799, D is 600–699, F is below 600. The syllabus says final grades are not rounded to the next higher letter grade, so 899 points is a B, not an A.",
        points: ["A · 900+", "B · 800–899", "C · 700–799", "D · 600–699", "F · below 600"],
      },
    ],
    drill: {
      kind: "choice",
      title: "Point Heist",
      instructions: "Five quick calculations. No calculator needed — just the syllabus numbers.",
      questions: [
        {
          id: "p1",
          prompt: "How many points are Knowledge Checks worth?",
          options: ["205", "245", "325", "95"],
          answer: 2,
          explain: "Knowledge Checks are 325 points, or 32.5% of the course grade.",
        },
        {
          id: "p2",
          prompt: "Which category is worth 20.5% of the grade?",
          options: ["Discussions", "Activities", "AI Integration", "Post Assessment"],
          answer: 0,
          explain: "Discussions are 205 points, which is 20.5%.",
        },
        {
          id: "p3",
          prompt: "What is the minimum number of points for a B?",
          options: ["700", "800", "850", "900"],
          answer: 1,
          explain: "B is 800–899 points, or 80%–89.9%.",
        },
        {
          id: "p4",
          prompt: "A student has 725 points. What letter grade is that?",
          options: ["A", "B", "C", "D"],
          answer: 2,
          explain: "700–799 is a C. At 725, the student is 75 points into the C band.",
        },
        {
          id: "p5",
          prompt: "How many points are Activities worth?",
          options: ["205", "245", "325", "105"],
          answer: 1,
          explain:
            "Activities are 245 points: 70 each in Modules 2, 3, and 6, plus 35 in Module 5.",
        },
      ],
    },
    check: [
      {
        id: "s1",
        prompt: "Which three categories together make up 77.5% of the grade?",
        options: [
          "Knowledge Checks, Activities, Discussions",
          "Discussions, AI Integration, Post Assessment",
          "Knowledge Checks, Post Assessment, Career Task",
          "Activities, AI Integration, Course Objective",
        ],
        answer: 0,
        explain:
          "325 + 245 + 205 = 775 points, which is 77.5% of the 1,000-point course.",
      },
      {
        id: "s2",
        prompt: "A student finishes the course with 89.9%. What letter grade do they earn?",
        options: ["A", "B", "C", "Incomplete"],
        answer: 1,
        explain:
          "89.9% falls in the 80%–89.9% band. The syllabus explicitly says grades are not rounded up, so this is a B.",
      },
      {
        id: "s3",
        prompt: "What is the maximum score in the class?",
        options: ["100 points", "500 points", "1,000 points", "1,200 points"],
        answer: 2,
        explain: "The syllabus sets the maximum at 1,000 points, distributed across seven categories.",
      },
    ],
    reflection:
      "Pick your target letter grade. Which two categories will you protect first, and what weekly action protects them?",
  },
  {
    id: "launch",
    num: "05",
    title: "Launch Protocol",
    short: "LAUNCH",
    eyebrow: "Quest 05 // The Final Check",
    duration: "5 min",
    xp: 200,
    icon: "rocket",
    accent: "magenta",
    badgeId: "launch-clearance",
    objective:
      "Assemble a first-week launch checklist, locate every major deadline, and pass the final readiness check.",
    why: "This is the last screen before the course starts. Leave with a date, a time, and a first move — not a vague intention to do better.",
    intel: [
      {
        tag: "WEEK ONE",
        title: "Five moves before Jan 10",
        body: "Open the course and read the syllabus. Put the Sunday deadlines in your calendar. Read Module 1. Complete the discussion, activity, knowledge check, and course objective. Then introduce yourself like a person your classmates can work with.",
        points: [
          "Open the course and read the syllabus",
          "Calendar every Sunday, 11:59 pm",
          "Finish Module 1 before Jan 10",
        ],
      },
      {
        tag: "THE DATES",
        title: "The runway at a glance",
        body: "Module 1 is due January 10. Modules 2 through 7 land every Sunday through February 21. The post assessment is due in Module 8; the published schedule does not give its calendar date. The flashcard decks are due Saturday, March 27, 2027 at 11:59 pm.",
        points: ["Jan 10 · Module 1", "Feb 21 · Module 7", "Mar 27 · Flashcards"],
      },
      {
        tag: "THE FINISH",
        title: "Two finish lines, one habit",
        body: "Your course grade is 1,000 points, and your arcade XP is also 1,000. The certificate on this site unlocks when all five quests are cleared. The course grade is earned the same way: run the loop every week and verify before the deadline.",
        points: ["Course grade · 900+ for an A", "Arcade certificate · 1,000 XP", "Same habit: run the loop weekly"],
      },
    ],
    drill: {
      kind: "multiselect",
      title: "Pre-Flight Check",
      instructions: "Select every move that belongs in a strong first week. Then run the check.",
      options: [
        {
          id: "a",
          text: "Read the syllabus and map every Sunday deadline.",
          correct: true,
          explain: "Yes. The syllabus is the map; the calendar is how you keep it.",
        },
        {
          id: "b",
          text: "Complete Module 1 before Sunday, January 10 at 11:59 pm.",
          correct: true,
          explain: "Yes. Module 1 has five published items and the first deadline is Jan 10.",
        },
        {
          id: "c",
          text: "Put the weekly due dates in a calendar with a 48-hour reminder.",
          correct: true,
          explain: "Yes. A reminder before the deadline protects the verify step.",
        },
        {
          id: "d",
          text: "Test your browser and file downloads before the first AI activity.",
          correct: true,
          explain: "Yes. Module 4 asks you to create and save an .html file, so test the basics early.",
        },
        {
          id: "e",
          text: "Buy the required textbook and lab kit.",
          correct: false,
          explain: "No purchase is required. Everything needed is integrated directly.",
        },
        {
          id: "f",
          text: "Skip the Module 1 discussion because it is only 25 points.",
          correct: false,
          explain: "No. Discussions are 20.5% of the grade, and every point counts toward the letter line.",
        },
      ],
    },
    check: [
      {
        id: "x1",
        prompt: "When is the first published assignment deadline?",
        options: [
          "Sunday, January 10, 2027 at 11:59 pm",
          "Sunday, January 17, 2027 at 11:59 pm",
          "Monday, January 11, 2027 at 12:00 am",
          "Saturday, March 27, 2027 at 11:59 pm",
        ],
        answer: 0,
        explain: "Module 1 is due Sunday, January 10, 2027 at 11:59 pm.",
      },
      {
        id: "x2",
        prompt: "Where is the post assessment due?",
        options: ["Module 1", "Module 6", "Module 7", "Module 8"],
        answer: 3,
        explain:
          "The post assessment is listed under Module 6 but is due in Module 8. Confirm the exact calendar date in your course.",
      },
      {
        id: "x3",
        prompt: "When are the flashcard decks due?",
        options: [
          "Sunday, February 21, 2027 at 11:59 pm",
          "Saturday, March 27, 2027 at 11:59 pm",
          "Sunday, March 28, 2027 at 11:59 pm",
          "Friday, January 1, 2027 at 11:59 pm",
        ],
        answer: 1,
        explain: "The published flashcard deadline is Saturday, March 27, 2027 at 11:59 pm.",
      },
      {
        id: "x4",
        prompt: "What is the best first move in week one?",
        options: [
          "Open the course, read the syllabus, then start the Module 1 readings",
          "Wait for the instructor to email you a study plan",
          "Start with the post assessment to see what you need to learn",
          "Skip the readings and take the knowledge check cold",
        ],
        answer: 0,
        explain:
          "Open the course, read the syllabus, then start Module 1. The readings set up the check and the activity.",
      },
      {
        id: "x5",
        prompt: "What unlocks the certificate on this site?",
        options: [
          "Watching the intro video",
          "Completing all five quests for 1,000 XP",
          "Scoring 100% on the first knowledge check",
          "Logging in five days in a row",
        ],
        answer: 1,
        explain:
          "All five quests must be cleared, which is 1,000 XP. Each quest requires its drill, knowledge check, and reflection.",
      },
    ],
    reflection:
      "Write your launch promise: the day and time you will start each week’s loop, and the first thing you will do.",
  },
];

export const QUEST_BY_ID: Record<QuestId, Quest> = QUESTS.reduce(
  (acc, quest) => {
    acc[quest.id] = quest;
    return acc;
  },
  {} as Record<QuestId, Quest>,
);

export const TOTAL_XP = QUESTS.reduce((sum, quest) => sum + quest.xp, 0);
