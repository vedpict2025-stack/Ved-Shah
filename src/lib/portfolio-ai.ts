import { PORTFOLIO } from "@/data/portfolio";

export interface AIAction {
  label: string;
  href: string;
  external?: boolean;
}

export interface AIResponse {
  text: string;
  actions?: AIAction[];
}

export interface RoleFitResult {
  score: number;
  label: string;
  matchedSkills: string[];
  missingTerms: string[];
  relevantProjects: { title: string; reason: string }[];
  talkingPoints: string[];
}

const ALL_SKILLS = PORTFOLIO.skills.flatMap((g) => g.skills);

const SKILL_SYNONYMS: Record<string, string[]> = {
  "C++": ["c++", "cpp", "cplusplus"],
  JavaScript: ["javascript", "js", "es6"],
  TypeScript: ["typescript", "ts"],
  Python: ["python", "py"],
  SQL: ["sql", "database", "queries", "rdbms"],
  HTML: ["html", "html5", "markup"],
  CSS: ["css", "css3", "styling", "responsive"],
  "Next.js": ["next.js", "nextjs", "next js", "app router"],
  React: ["react", "reactjs", "react.js", "frontend", "front-end", "ui"],
  "Tailwind CSS": ["tailwind", "tailwindcss"],
  "Node.js": ["node.js", "nodejs", "node", "backend", "back-end"],
  "Express.js": ["express", "expressjs", "express.js", "rest"],
  Vite: ["vite"],
  Supabase: ["supabase", "baas"],
  PostgreSQL: ["postgres", "postgresql", "sql"],
  Vercel: ["vercel", "deploy", "deployment", "hosting"],
  Git: ["git", "version control"],
  GitHub: ["github", "repo", "pr", "pull request"],
  "REST APIs": ["api", "rest", "fetch", "json", "http"],
  "OpenAI API": ["openai", "llm", "ai", "gpt", "genai"],
  "Prompt Engineering": ["prompt", "prompting", "ai"],
  "Data Structures & Algorithms": ["dsa", "algorithm", "data structure", "leetcode", "problem solving"],
  "Operating Systems": ["os", "operating system", "linux"],
  "Digital Electronics": ["digital", "electronics", "hardware", "logic"],
  "8085 Microprocessors": ["8085", "microprocessor", "assembly"],
  "Network Security": ["network security", "network", "security", "firewall", "packet"],
  Cybersecurity: ["cyber", "cybersecurity", "infosec", "threat", "security", "soc"],
};

const EXTRA_JD_TERMS = [
  "docker",
  "kubernetes",
  "aws",
  "azure",
  "gcp",
  "redis",
  "mongodb",
  "graphql",
  "java",
  "go",
  "rust",
  "ci/cd",
  "testing",
  "jest",
  "cypress",
  "playwright",
  "figma",
  "wireshark",
  "siem",
  "pandas",
  "pytorch",
  "tensorflow",
];

export const AI_STARTER_PROMPTS = [
  "What is Ved building right now?",
  "Summarize his projects",
  "Tell me about SkyCast AI",
  "What’s his experience and SGPA?",
  "Why consider Ved for an internship?",
];

export const ROLE_PRESETS = [
  {
    label: "Frontend Intern",
    text: "Looking for a Frontend Intern familiar with React, Next.js, TypeScript, Tailwind CSS, responsive UI, REST APIs, Git and GitHub.",
  },
  {
    label: "Full-Stack Intern",
    text: "Full-Stack intern comfortable with JavaScript, Node.js, Express.js, SQL, PostgreSQL, React, Next.js, APIs, and Vercel deployment.",
  },
  {
    label: "Cybersecurity Intern",
    text: "Student intern interested in cybersecurity, network security, Linux, SQL, threat detection, and problem solving with Python or C++.",
  },
  {
    label: "AI Hackathon Teammate",
    text: "Builder who can prototype quickly with Next.js, OpenAI API, prompt engineering, Python, REST APIs, and clean frontend UI.",
  },
];

export function askPortfolioAI(rawQuestion: string): AIResponse {
  const q = rawQuestion.toLowerCase().trim();
  const { personal, projects, timeline, skills } = PORTFOLIO;

  if (!q) {
    return {
      text: "Ask me about Ved’s projects (FinSaathi, SkyCast AI, Skill Passport), his skills, PICT education, GanitAnk internship, certifications, or how to reach him.",
    };
  }

  // FinSaathi / currently building
  if (
    q.includes("finsaathi") ||
    q.includes("fin saathi") ||
    q.includes("finance") ||
    q.includes("building right now") ||
    q.includes("current project") ||
    q.includes("working on")
  ) {
    return {
      text: `Right now Ved is working on **FinSaathi** with a 5-person hackathon team (Team NEURALNEXUS). He handles the frontend in Next.js, TypeScript, and Tailwind CSS—including the 60-day balance forecast, What-If EMI/trip sliders, the 4-part health score view, and the SMS privacy demo.`,
      actions: [{ label: "Jump to projects", href: "#projects" }],
    };
  }

  // SkyCast AI / weather
  if (q.includes("skycast") || q.includes("weather") || q.includes("aqi") || q.includes("bolt")) {
    const p = projects.find((x) => x.id === "skycast-ai")!;
    return {
      text: `**SkyCast AI** is a solo project Ved built with AI help. It covers cities, towns, and villages across India using instant client-side search, Open-Meteo forecasts, rain and heat windows, golden-hour solar data, wind compass, and US AQI monitoring with 6 pollutants.`,
      actions: [
        { label: "Open live demo", href: p.liveUrl!, external: true },
        { label: "See in projects", href: "#projects" },
      ],
    };
  }

  // Skill Passport / VIT hackathon
  if (q.includes("skill passport") || q.includes("vit") || q.includes("apex") || q.includes("verification")) {
    return {
      text: `**Skill Passport** was built at VIT CODE APEX 3.0 with three teammates (Pranav Pawar, Durvesh Patil, and Vedant Shirore) using Next.js, Supabase, and the OpenAI API. It checks a student’s GitHub repos and résumé so listed skills link back to actual source files. The team **cleared Round 1**.`,
      actions: [{ label: "View projects", href: "#projects" }],
    };
  }

  // Matrimonial
  if (q.includes("matrimonial") || q.includes("biodata") || q.includes("committee")) {
    return {
      text: `The **Digital Matrimonial Committee System** moves community biodata registration, browsing, and verification online with an expandable “View Full Details” modal. Stack: HTML/CSS/JS, Node.js, Express.js, Supabase (PostgreSQL), deployed on Vercel.`,
      actions: [{ label: "View projects", href: "#projects" }],
    };
  }

  // Travel planner
  if (q.includes("travel") || q.includes("itinerary") || q.includes("trip")) {
    return {
      text: `The **Travel Planner Website** was built during an ACM hackathon and follow-up sprints. It uses JavaScript and live REST API fetching to show destination details and multi-stop day-by-day trip plans.`,
      actions: [{ label: "View projects", href: "#projects" }],
    };
  }

  // CEP / hardware / ohm
  if (q.includes("ohm") || q.includes("cep") || q.includes("circuit") || q.includes("8th") || q.includes("outreach") || q.includes("hardware")) {
    return {
      text: `As part of the **PICT Community Engagement Project**, Ved taught 8th-grade students Ohm’s Law (V = I × R) and basic circuits through simple analogies and hands-on demos. It also ties closely to his ECE coursework in digital electronics and 8085 microprocessors.`,
      actions: [{ label: "See project", href: "#projects" }],
    };
  }

  // All projects summary
  if (q.includes("project") || q.includes("built") || q.includes("portfolio") || q.includes("work") || q.includes("summary")) {
    return {
      text: `Ved has **6 featured projects**:\n1. **FinSaathi** — ongoing 5-person hackathon finance app (Frontend)\n2. **SkyCast AI** — live solo India weather & AQI dashboard\n3. **Skill Passport** — VIT hackathon skill verifier (Cleared Round 1)\n4. **Digital Matrimonial Committee System** — Node, Express, Supabase & Vercel\n5. **Travel Planner Website** — ACM hackathon API-driven sprint\n6. **PICT Community Engagement Project** — teaching Ohm’s Law & circuits to 8th graders`,
      actions: [
        { label: "Browse projects", href: "#projects" },
        { label: "Open SkyCast AI", href: "https://india-location-data-zs2q.bolt.host/", external: true },
      ],
    };
  }

  // Experience / GanitAnk / internship / ACM / Pictorial
  if (
    q.includes("experience") ||
    q.includes("intern") ||
    q.includes("ganitank") ||
    q.includes("mentor") ||
    q.includes("acm") ||
    q.includes("club") ||
    q.includes("pictorial")
  ) {
    return {
      text: `Ved’s first internship was **Student Mentor at GanitAnk** (Jun–Sep 2026), where he guided **200+ students** through MHT-CET counselling and CAP rounds. He’s also active in the **PICT ACM Student Chapter** (Jan 2026–Present) and **Pictorial Club** (Oct 2025–Present).`,
      actions: [{ label: "Jump to background", href: "#experience" }],
    };
  }

  // Education / SGPA / PICT / Bishop's
  if (
    q.includes("sgpa") ||
    q.includes("gpa") ||
    q.includes("grade") ||
    q.includes("pict") ||
    q.includes("college") ||
    q.includes("education") ||
    q.includes("degree") ||
    q.includes("school") ||
    q.includes("bishop")
  ) {
    return {
      text: `Ved is a **second-year B.Tech student in Electronics and Computer Engineering (ECE)** at ${personal.institution} with a **${personal.sgpa} SGPA** in Semester 1. Before PICT, he studied at **The Bishop’s School, Pune**.`,
      actions: [{ label: "See education", href: "#experience" }],
    };
  }

  // Certifications
  if (
    q.includes("cert") ||
    q.includes("coursera") ||
    q.includes("stanford") ||
    q.includes("google") ||
    q.includes("credential") ||
    q.includes("prompt")
  ) {
    const certs = timeline.filter((t) => t.category === "certification");
    return {
      text: `Ved’s certifications and coursework:\n${certs.map((c) => `• **${c.title}** — ${c.organization} (${c.date})`).join("\n")}`,
      actions: [
        { label: "Verify ML cert", href: "https://coursera.org/verify/WL0CC37ZY3WO", external: true },
        { label: "Verify Google cert", href: "https://edu.google.accredible.com/5bf0d4b0-eba3-4cb2-add6-6d7fb47e0fb5", external: true },
      ],
    };
  }

  // Why hire / strengths
  if (q.includes("hire") || q.includes("strength") || q.includes("why") || q.includes("fit")) {
    return {
      text: `A few practical reasons to consider Ved:\n• **Ships real projects** — from a solo live weather app (SkyCast AI) to team hackathon builds (FinSaathi, Skill Passport).\n• **Solid fundamentals** — ${personal.sgpa} Sem 1 SGPA in ECE, practicing C++ DSA, OS, and cybersecurity.\n• **Communicates clearly** — mentored 200+ MHT-CET students at GanitAnk and taught circuits to 8th graders.\nTry the **Role Fit** tab right above to match a specific JD against his skills.`,
      actions: [{ label: "View resume", href: personal.resumeUrl }],
    };
  }

  // Striver / takeUforward DSA profile
  if (q.includes("striver") || q.includes("takeuforward") || q.includes("tuf") || q.includes("leetcode")) {
    return {
      text: `Ved primarily practices Data Structures & Algorithms on **takeUforward (Striver's platform)** under \`@${personal.tufHandle}\`.`,
      actions: [
        { label: "Open takeUforward", href: personal.tufUrl, external: true },
        { label: "See skills", href: "#skills" },
      ],
    };
  }

  // Skills / stack / learning
  if (q.includes("skill") || q.includes("stack") || q.includes("tech") || q.includes("learn") || q.includes("cyber") || q.includes("dsa") || q.includes("c++")) {
    const list = skills.map((g) => `• **${g.title}:** ${g.skills.join(", ")}`).join("\n");
    return {
      text: `Here’s Ved’s toolkit right now:\n${list}\n\nHe primarily practices DSA on **takeUforward (Striver)** (\`@${personal.tufHandle}\`) and is currently focusing on **${personal.currentlyExploring}**.`,
      actions: [
        { label: "takeUforward (DSA)", href: personal.tufUrl, external: true },
        { label: "See skills section", href: "#skills" },
      ],
    };
  }

  // Contact / resume / links
  if (
    q.includes("contact") ||
    q.includes("email") ||
    q.includes("mail") ||
    q.includes("reach") ||
    q.includes("github") ||
    q.includes("linkedin") ||
    q.includes("resume") ||
    q.includes("cv") ||
    q.includes("link") ||
    q.includes("profile")
  ) {
    return {
      text: `You can reach Ved at **${personal.email}**.\n• LinkedIn: \`in/${personal.linkedinHandle}\` (${personal.linkedinNetwork})\n• GitHub: \`@${personal.githubHandle}\`\n• takeUforward (DSA): \`@${personal.tufHandle}\``,
      actions: [
        { label: "Open Resume", href: personal.resumeUrl },
        { label: "LinkedIn", href: personal.linkedinUrl, external: true },
        { label: "GitHub", href: personal.githubUrl, external: true },
        { label: "takeUforward", href: personal.tufUrl, external: true },
      ],
    };
  }

  // Hobbies / personal
  if (q.includes("hobby") || q.includes("hobbies") || q.includes("cricket") || q.includes("paint") || q.includes("photo") || q.includes("who") || q.includes("about")) {
    return {
      text: `Ved Shah is a second-year ECE student at PICT, Pune who learns best by building practical web apps and joining hackathons. Outside tech, he enjoys **photography** (Pictorial Club at PICT), **painting**, **cricket**, and **exploring new places**.`,
      actions: [{ label: "Read About section", href: "#about" }],
    };
  }

  return {
    text: `I answer questions directly from Ved’s portfolio data. I wasn’t sure how to match “${rawQuestion}”—try asking about **FinSaathi**, **SkyCast AI**, **Skill Passport**, his **skills**, **SGPA**, **GanitAnk internship**, **certifications**, or **how to contact him**.`,
    actions: [
      { label: "View projects", href: "#projects" },
      { label: "View resume", href: personal.resumeUrl },
    ],
  };
}

export function analyzeRoleFit(rawJD: string): RoleFitResult {
  const jd = rawJD.toLowerCase();
  const matchedSkills: string[] = [];

  for (const skill of ALL_SKILLS) {
    const terms = SKILL_SYNONYMS[skill] ?? [skill.toLowerCase()];
    if (terms.some((term) => matchesToken(jd, term))) {
      matchedSkills.push(skill);
    }
  }

  const missingTerms = EXTRA_JD_TERMS.filter(
    (term) =>
      matchesToken(jd, term) &&
      !matchedSkills.some((s) => s.toLowerCase().includes(term))
  ).map((t) => t.toUpperCase() === "AWS" || t.toUpperCase() === "GCP" || t.toUpperCase() === "SIEM" ? t.toUpperCase() : t.charAt(0).toUpperCase() + t.slice(1));

  // Score projects by overlap
  const scoredProjects = PORTFOLIO.projects
    .map((project) => {
      const hay = `${project.title} ${project.summary} ${project.tech.join(" ")}`.toLowerCase();
      let hits = 0;
      const hitLabels: string[] = [];
      for (const s of matchedSkills) {
        const needle = s.toLowerCase().split(" ")[0];
        if (hay.includes(needle)) {
          hits += 1;
          hitLabels.push(s);
        }
      }
      return {
        title: project.title,
        hits,
        reason:
          hitLabels.length > 0
            ? `Uses ${hitLabels.slice(0, 3).join(", ")}`
            : project.subtitle,
      };
    })
    .filter((p) => p.hits > 0)
    .sort((a, b) => b.hits - a.hits)
    .slice(0, 3);

  const denominator = Math.max(matchedSkills.length + missingTerms.length, 4);
  const rawScore = Math.round((matchedSkills.length / denominator) * 100);
  const score =
    matchedSkills.length === 0 ? 35 : Math.min(96, Math.max(48, rawScore + 12));

  const label =
    score >= 82
      ? "Strong match"
      : score >= 65
        ? "Good match"
        : "Growing fit";

  const talkingPoints: string[] = [];
  if (matchedSkills.some((s) => ["Next.js", "React", "TypeScript", "Tailwind CSS"].includes(s))) {
    talkingPoints.push("Highlight frontend work on FinSaathi and SkyCast AI.");
  }
  if (matchedSkills.some((s) => ["Node.js", "Express.js", "Supabase", "PostgreSQL", "SQL"].includes(s))) {
    talkingPoints.push("Walk through the full-stack Matrimonial Committee System on Vercel.");
  }
  if (matchedSkills.some((s) => ["Cybersecurity", "Network Security", "Python"].includes(s))) {
    talkingPoints.push("Mention ongoing Google Cybersecurity coursework and Supervised ML cert.");
  }
  if (matchedSkills.some((s) => ["OpenAI API", "Prompt Engineering"].includes(s))) {
    talkingPoints.push("Reference Skill Passport (Round 1 cleared at VIT CODE APEX 3.0).");
  }
  if (talkingPoints.length === 0) {
    talkingPoints.push("Lead with adaptability: 9.11 Sem 1 SGPA and mentoring 200+ students at GanitAnk.");
  }

  return {
    score,
    label,
    matchedSkills,
    missingTerms: missingTerms.slice(0, 5),
    relevantProjects:
      scoredProjects.length > 0
        ? scoredProjects
        : [{ title: "FinSaathi", reason: "Ongoing team hackathon project" }],
    talkingPoints,
  };
}

function matchesToken(text: string, term: string): boolean {
  if (term.includes(" ") || term.includes(".") || term.includes("+") || term.includes("/")) {
    return text.includes(term);
  }
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`\\b${escaped}\\b`, "i").test(text);
}
