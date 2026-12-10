export type AssignmentType =
  | "objective"
  | "discussion"
  | "knowledge"
  | "activity"
  | "ai"
  | "career"
  | "assessment"
  | "reading"
  | "flashcards";

export type Assignment = {
  name: string;
  type: AssignmentType;
  note?: string;
};

export type CourseModule = {
  id: number;
  title: string;
  tagline: string;
  focus: string;
  topics: string[];
  assignments: Assignment[];
  due: string;
  dueShort: string;
  note?: string;
  accent: "cyan" | "magenta" | "lime" | "amber";
};

export type GradeCategory = {
  id: string;
  label: string;
  short: string;
  points: number;
  weight: number;
  breakdown: string;
  modules: string;
  what: string;
  win: string;
  trap: string;
  accent: string;
};

export type Instructor = {
  name: string;
  role: string;
  bio: string[];
  initials: string;
  accent: string;
};

export const COURSE = {
  code: "TECH101",
  title: "Technology Fundamentals",
  description:
    "This course is designed to provide foundational knowledge for students unfamiliar with computing and information technology. The course aligns with the CompTIA Tech+ certification, providing students with knowledge and skills needed to pursue this entry-level credential.",
  prerequisites:
    "Eligibility to enroll in the course is based on placement results or on successful completion of BUSN062 and/or MATH062.",
  materials:
    "Everything needed for TECH101 is integrated directly. No additional materials need to be purchased.",
  totalPoints: 1000,
  credential: "CompTIA Tech+",
  scheduleWindow: "Jan 10 – Mar 27, 2027",
  duePolicy:
    "All assignments, quizzes, and exams are to be completed per the schedule indicated by your instructor.",
};

export const OBJECTIVES: { text: string; module: number }[] = [
  { text: "Identify core hardware components, peripherals, and connectors.", module: 1 },
  {
    text: "Understand basics of computing and the Internet of Things (IoT), and operating system fundamentals.",
    module: 2,
  },
  {
    text: "Understand software application architecture and concepts, and explain the purpose and use of programming concepts and techniques in software development.",
    module: 3,
  },
  { text: "Understand the basic principles of networking.", module: 4 },
  {
    text: "Understand the basics of database systems, including concepts and structures, and how to interface with databases.",
    module: 5,
  },
  { text: "Understand the basics of security best practices.", module: 6 },
  {
    text: "Analyze current IT opportunities and evaluate potential future developments within the industry.",
    module: 7,
  },
];

export const MODULES: CourseModule[] = [
  {
    id: 1,
    title: "Core Hardware",
    tagline: "Open the box.",
    focus:
      "Identify the parts inside a computer, the peripherals that connect to it, and the connectors that carry the signal.",
    topics: ["Core hardware components", "Peripherals", "Connectors", "Storage replacement"],
    assignments: [
      { name: "Module 1: Course Objectives", type: "objective" },
      { name: "Module 1: Discussion", type: "discussion" },
      { name: "Activity: Replacing the Internal HDD", type: "activity" },
      { name: "Knowledge Check: Core Hardware Components", type: "knowledge" },
      { name: "Reading: Core Hardware Components", type: "reading" },
    ],
    due: "Sunday, January 10, 2027 · 11:59 pm",
    dueShort: "Jan 10",
    accent: "cyan",
  },
  {
    id: 2,
    title: "Peripherals, Devices & IoT",
    tagline: "Plug in everything.",
    focus:
      "Connect printers and docking stations, then widen the map to computing devices and the Internet of Things.",
    topics: ["Peripherals & connectors", "Bluetooth printing", "Docking stations", "Computing devices", "Internet of Things"],
    assignments: [
      { name: "Module 2: Discussion", type: "discussion" },
      { name: "Activity 1: Connecting a Printer to a Laptop via Bluetooth", type: "activity" },
      { name: "Activity 2: Connecting a Docking Station", type: "activity" },
      { name: "Knowledge Check 1: Peripherals and Connectors", type: "knowledge" },
      { name: "Knowledge Check 2: Computing Devices and the Internet of Things", type: "knowledge" },
      { name: "Reading: Peripherals and Connectors", type: "reading" },
      { name: "Reading: Computing Devices and the Internet of Things", type: "reading" },
    ],
    due: "Sunday, January 17, 2027 · 11:59 pm",
    dueShort: "Jan 17",
    accent: "magenta",
  },
  {
    id: 3,
    title: "Operating Systems & Software",
    tagline: "Boot the machine.",
    focus:
      "Work inside an operating system: accounts, defaults, applications, and the software layer that makes hardware useful.",
    topics: ["Operating systems", "User accounts", "Default browser", "Software applications", "Application architecture"],
    assignments: [
      { name: "Module 3: Discussion", type: "discussion" },
      { name: "Activity 1: Creating New User Account", type: "activity" },
      { name: "Activity 2: Setting the Default Browser", type: "activity" },
      { name: "Knowledge Check 1: Operating Systems", type: "knowledge" },
      { name: "Knowledge Check 2: Software Applications", type: "knowledge" },
      { name: "Reading: Operating Systems", type: "reading" },
      { name: "Reading: Software Applications", type: "reading" },
    ],
    due: "Sunday, January 24, 2027 · 11:59 pm",
    dueShort: "Jan 24",
    accent: "lime",
  },
  {
    id: 4,
    title: "Code & Data",
    tagline: "Build something real.",
    focus:
      "Move from using software to making it: programming concepts, software development, database fundamentals, and an AI-assisted web page.",
    topics: ["Software development", "Programming concepts", "Database fundamentals", "AI-generated HTML", "Saving a .html file"],
    assignments: [
      { name: "Module 4: Discussion", type: "discussion" },
      { name: "AI Integration Part A: Using AI to Generate Your Webpage Code", type: "ai" },
      { name: "AI Integration Part B: Creating and Saving the .html File", type: "ai" },
      { name: "Knowledge Check 1: Software Development", type: "knowledge" },
      { name: "Knowledge Check 2: Database Fundamentals", type: "knowledge" },
      { name: "Reading: Software Development", type: "reading" },
      { name: "Reading: Database Fundamentals", type: "reading" },
    ],
    due: "Sunday, January 31, 2027 · 11:59 pm",
    dueShort: "Jan 31",
    accent: "amber",
  },
  {
    id: 5,
    title: "Networks & Cloud",
    tagline: "Connect the world.",
    focus:
      "Build a home wireless network, explain how cloud computing works, and deploy a virtual machine with AI assistance.",
    topics: ["Networking principles", "Home wireless network", "Cloud computing", "Artificial intelligence", "AI-assisted VM deployment"],
    assignments: [
      { name: "Module 5: Discussion", type: "discussion" },
      { name: "AI Integration: AI-Assisted Virtual Machine (VM) Deployment Using OpenAI Lab", type: "ai" },
      { name: "Activity: Creating a Home Wireless Network", type: "activity" },
      { name: "Knowledge Check 1: Networking and Cloud Computing", type: "knowledge" },
      { name: "Knowledge Check 2: Cloud Computing and Artificial Intelligence", type: "knowledge" },
      { name: "Reading: Networking and Cloud Computing", type: "reading" },
      { name: "Reading: Cloud Computing and Artificial Intelligence", type: "reading" },
    ],
    due: "Sunday, February 7, 2027 · 11:59 pm",
    dueShort: "Feb 7",
    accent: "cyan",
  },
  {
    id: 6,
    title: "Security",
    tagline: "Defend the stack.",
    focus:
      "Recognize threats, analyze malware safely, apply security best practices, and protect a connection with a VPN.",
    topics: ["Security concepts & threats", "Malware analysis", "Security best practices", "VPN configuration"],
    assignments: [
      { name: "Module 6: Discussion", type: "discussion" },
      { name: "Activity 1: Analyzing Malware", type: "activity" },
      { name: "Activity 2: Configuring a VPN Connection", type: "activity" },
      { name: "Knowledge Check 1: Security Concepts and Threats", type: "knowledge" },
      { name: "Knowledge Check 2: Security Best Practices", type: "knowledge" },
      { name: "Module 6: Post Assessment", type: "assessment", note: "Due in Module 8" },
      { name: "Reading: Security Concepts and Threats", type: "reading" },
      { name: "Reading: Security Best Practices", type: "reading" },
    ],
    due: "Sunday, February 14, 2027 · 11:59 pm",
    dueShort: "Feb 14",
    accent: "magenta",
  },
  {
    id: 7,
    title: "Digital Literacy & Career",
    tagline: "Ship your story.",
    focus:
      "Communicate as a technology professional, use DeVry Career Services, and connect the course to the work you want next.",
    topics: ["Digital literacy", "Professional communication", "DeVry Career Services", "Career task"],
    assignments: [
      { name: "Module 7: Discussion", type: "discussion" },
      { name: "Knowledge Check 1: Digital Literacy & Communication", type: "knowledge" },
      { name: "Knowledge Check 2: Career Services of DeVry", type: "knowledge" },
      {
        name: "Module 7 Career Task: Skills Check",
        type: "career",
        note: "Graded 20 points · confirm the exact due date in your course",
      },
    ],
    due: "Sunday, February 21, 2027 · 11:59 pm",
    dueShort: "Feb 21",
    accent: "lime",
  },
  {
    id: 8,
    title: "Post Assessment",
    tagline: "Prove the run.",
    focus:
      "Pull the whole course together in the Module 8 post assessment. Confirm the exact due date in your course before you plan around it.",
    topics: ["Post assessment", "Cumulative review", "Flashcard deck"],
    assignments: [
      { name: "Module 6: Post Assessment", type: "assessment", note: "Due in Module 8 · 95 points" },
      { name: "Flashcard decks (Modules 1–6)", type: "flashcards", note: "Due Sat Mar 27, 2027 · 11:59 pm" },
    ],
    due: "Post assessment: due in Module 8 — confirm the exact date in your course",
    dueShort: "Module 8",
    note: "The published schedule lists the flashcard deadline as Sat Mar 27, 2027, 11:59 pm. It does not list a calendar date for the post assessment.",
    accent: "amber",
  },
];

export const CATEGORIES: GradeCategory[] = [
  {
    id: "objective",
    label: "Course Objective",
    short: "Objective",
    points: 5,
    weight: 0.5,
    breakdown: "5 points · Module 1",
    modules: "Module 1",
    what: "A short Module 1 checkpoint that confirms you can identify the course objective and how the course is organized.",
    win: "Do it in the first week. Five points is small, but a zero here is a free hole in your grade.",
    trap: "Treating it as optional because it is only 5 points.",
    accent: "cyan",
  },
  {
    id: "discussions",
    label: "Discussions",
    short: "Discussion",
    points: 205,
    weight: 20.5,
    breakdown: "25 points Module 1 · 30 points Modules 2–7",
    modules: "Modules 1–7",
    what: "A weekly written conversation: an initial post that answers the prompt, plus substantive replies to classmates.",
    win: "Answer every part of the prompt, cite the module reading, and reply with something a classmate can use. Post early enough that replies are possible.",
    trap: "One-word replies, posting at 11:58 pm, or restating the prompt instead of adding evidence.",
    accent: "magenta",
  },
  {
    id: "knowledge",
    label: "Knowledge Checks",
    short: "Knowledge Check",
    points: 325,
    weight: 32.5,
    breakdown: "60 points total in Modules 2–6 · 25 points Module 7",
    modules: "Modules 1–7",
    what: "Low-stakes module quizzes that check whether the reading landed before you move on.",
    win: "Read first, then take the check. Review the explanation for every miss and retake only after you can explain the idea out loud.",
    trap: "Clicking through the reading and guessing. This is the single largest category in the course.",
    accent: "lime",
  },
  {
    id: "activities",
    label: "Activities",
    short: "Activity",
    points: 245,
    weight: 24.5,
    breakdown: "70 points Modules 2, 3, 6 · 35 points Module 5",
    modules: "Modules 2, 3, 5, 6",
    what: "Hands-on labs: swap a drive, pair a printer, add a user, set a default browser, build a home wireless network, inspect malware, configure a VPN.",
    win: "Follow the steps, capture the requested evidence, and explain what happened in your own words. The explanation is where the points live.",
    trap: "Submitting only a screenshot with no reasoning, or skipping a step because the software looked different.",
    accent: "cyan",
  },
  {
    id: "ai",
    label: "AI Integration",
    short: "AI Integration",
    points: 105,
    weight: 10.5,
    breakdown: "70 points Module 4 · 35 points Module 5",
    modules: "Modules 4–5",
    what: "Use AI as a build partner: generate webpage code and save the .html file, then deploy a virtual machine with AI assistance in the OpenAI Lab.",
    win: "Keep the prompt, the output, and your edit. Show what you changed and why. Verify the result instead of trusting the first answer.",
    trap: "Pasting AI output as your own work without testing it or explaining your decisions.",
    accent: "amber",
  },
  {
    id: "career",
    label: "Module 7 Career Task",
    short: "Career Task",
    points: 20,
    weight: 2,
    breakdown: "20-point Skills Check · Module 7",
    modules: "Module 7",
    what: "A short career-readiness task tied to DeVry Career Services and the IT roles you are preparing for.",
    win: "Treat it like a real application: specific role, specific skill, specific next step.",
    trap: "Generic answers that could describe any student in any major.",
    accent: "magenta",
  },
  {
    id: "assessment",
    label: "Post Assessment",
    short: "Post Assessment",
    points: 95,
    weight: 9.5,
    breakdown: "95 points · Module 8",
    modules: "Module 8",
    what: "The cumulative Module 8 assessment covering the whole course.",
    win: "Build the review into the last two weeks. Use the flashcard decks and your returned knowledge checks as the study list.",
    trap: "Cramming only new material. This assessment pulls from all eight modules.",
    accent: "lime",
  },
];

export const GRADE_SCALE = [
  { letter: "A", min: 900, range: "900 – 1,000", percent: "90% – 100%" },
  { letter: "B", min: 800, range: "800 – 899", percent: "80% – 89.9%" },
  { letter: "C", min: 700, range: "700 – 799", percent: "70% – 79.9%" },
  { letter: "D", min: 600, range: "600 – 699", percent: "60% – 69.9%" },
  { letter: "F", min: 0, range: "599 & below", percent: "Below 60%" },
];

export const SCHEDULE = [
  { date: "Sun Jan 10, 2027", module: "Module 1", items: "Course Objectives · Discussion · HDD activity · Knowledge Check · Reading" },
  { date: "Sun Jan 17, 2027", module: "Module 2", items: "Discussion · Bluetooth printer · Docking station · 2 Knowledge Checks · 2 Readings" },
  { date: "Sun Jan 24, 2027", module: "Module 3", items: "Discussion · New user account · Default browser · 2 Knowledge Checks · 2 Readings" },
  { date: "Sun Jan 31, 2027", module: "Module 4", items: "Discussion · AI webpage parts A & B · 2 Knowledge Checks · 2 Readings" },
  { date: "Sun Feb 7, 2027", module: "Module 5", items: "Discussion · AI VM deployment · Home wireless network · 2 Knowledge Checks · 2 Readings" },
  { date: "Sun Feb 14, 2027", module: "Module 6", items: "Discussion · Malware analysis · VPN · 2 Knowledge Checks · 2 Readings" },
  { date: "Sun Feb 21, 2027", module: "Module 7", items: "Discussion · 2 Knowledge Checks · Career Task (confirm date)" },
  { date: "Module 8", module: "Module 8", items: "Post Assessment (95 points) — confirm the exact due date in the course" },
  { date: "Sat Mar 27, 2027", module: "Flashcards", items: "Flashcard decks for Modules 1–6" },
];

export const INSTRUCTORS: Instructor[] = [
  {
    name: "Dr. Vicki Bealman",
    role: "Full Stack Instructor & Curriculum Developer | Course Director | Front-End Developer",
    initials: "VB",
    accent: "lime",
    bio: [
      "Dr. Vicki Bealman is a passionate educator who partners with CEOs, executives, and industry specialists to develop real-world educational experiences for 21st century learners. After spending more than two decades working in government, business, and multimillion-dollar financial services, Vicki knows what truly drives learning of concepts for real-world application, learner success, and desire for lifelong learning; and it’s not mastering theory alone.",
      "Vicki has developed curricula for diverse institutions of higher education to include University of Florida, Johns Hopkins University, University of Virginia, University of Phoenix, and Tidewater Community College. Her learning activities have been featured in Liberty University’s Doctor of Education program to include conducting an advance S.W.O.T. Analysis of local and regional education systems. In addition to her curriculum and learning activity experience, Vicki is Quality Matter certified as Master Reviewer.",
      "Vicki holds a EdD in Educational Leadership, EdS in Educational Leadership, MS in Accounting and Information Technology, and BS in Accounting and Information Technology from Liberty University, and a MS in Mobile Gaming (Software Engineering) from Full Sail University.",
    ],
  },
  {
    name: "Dr. La’Quata Sumter",
    role: "Professor",
    initials: "LS",
    accent: "magenta",
    bio: [
      "Dr. La’Quata Sumter is an engineering and technology educator who is passionate about helping students build the skills and confidence needed to succeed in today’s technology-driven world.",
      "Dr. Sumter earned her Ph.D. in Learning Technologies from the University of North Texas in 2021. She also holds a Master of Education and an Educational Specialist degree in Instructional Technology from Georgia Southern University. Her professional credentials include CompTIA IT Fundamentals, A+, Network+, and Project+ certifications, as well as an FAA Remote Pilot Certificate.",
      "Beyond the classroom, Dr. Sumter is an author, speaker, and STEM advocate. She has published books in technology and engineering and has presented at conferences and events across the country. She is also involved with professional organizations including the National Society of Black Engineers (NSBE), AUVSI, Women and Drones, Women in Tech, Women Who Code, and Alpha Kappa Alpha Sorority, Incorporated.",
      "Of all her accomplishments, Dr. Sumter finds the greatest reward in teaching and preparing the next generation of technology and engineering professionals. She looks forward to sharing her knowledge, experiences, and love of technology with you throughout this course.",
    ],
  },
  {
    name: "Annette Uncangco",
    role: "Professor",
    initials: "AU",
    accent: "cyan",
    bio: [
      "Professor Annette Uncangco teaches in TECH101. Her full faculty profile is available in the course; the syllabus provided for this site lists her name and title only.",
    ],
  },
];

export const ASSIGNMENT_TYPE_META: Record<
  AssignmentType,
  { label: string; short: string; accent: string; description: string }
> = {
  objective: {
    label: "Course Objective",
    short: "Objective",
    accent: "cyan",
    description: "Module 1 orientation checkpoint.",
  },
  discussion: {
    label: "Discussion",
    short: "Discussion",
    accent: "magenta",
    description: "Weekly post plus replies.",
  },
  knowledge: {
    label: "Knowledge Check",
    short: "Knowledge Check",
    accent: "lime",
    description: "Module quiz on the readings.",
  },
  activity: {
    label: "Activity",
    short: "Activity",
    accent: "cyan",
    description: "Hands-on lab with evidence.",
  },
  ai: {
    label: "AI Integration",
    short: "AI Integration",
    accent: "amber",
    description: "Build with AI, then verify it.",
  },
  career: {
    label: "Career Task",
    short: "Career",
    accent: "magenta",
    description: "Module 7 skills check.",
  },
  assessment: {
    label: "Post Assessment",
    short: "Assessment",
    accent: "lime",
    description: "Cumulative Module 8 assessment.",
  },
  reading: {
    label: "Reading",
    short: "Reading",
    accent: "cyan",
    description: "Module reading; no separate points listed.",
  },
  flashcards: {
    label: "Flashcards",
    short: "Flashcards",
    accent: "amber",
    description: "Flashcard decks due Sat Mar 27, 2027.",
  },
};
