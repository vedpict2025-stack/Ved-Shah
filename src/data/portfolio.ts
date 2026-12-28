export type ProjectCategory = "Full-Stack" | "AI & Hackathons" | "Community";

export type ProjectPreviewType =
  | "finsaathi"
  | "skycast"
  | "skillpassport"
  | "matrimonial"
  | "travel"
  | "cep";

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  categories: ProjectCategory[];
  context: string;
  status: string;
  period: string;
  role: string;
  team: string;
  previewType: ProjectPreviewType;
  summary: string;
  problem: string;
  architecture: string;
  outcome: string;
  highlights: string[];
  tech: string[];
  /** Add live deployment URL when published (e.g. Vercel link). */
  liveUrl?: string;
  /** Add public GitHub repository URL when ready. */
  githubUrl?: string;
}

export type TimelineCategory = "experience" | "education" | "certification";

export interface TimelineItem {
  id: string;
  category: TimelineCategory;
  title: string;
  organization: string;
  date: string;
  location?: string;
  note?: string;
  description: string;
  credentialId?: string;
  credentialUrl?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  skills: string[];
}

/**
 * Single source of truth for Ved Shah's portfolio.
 * Edit text, projects, links, or resume path here without touching layout components.
 */
export const PORTFOLIO = {
  personal: {
    name: "Ved Shah",
    greeting: "Hi, I’m Ved Shah",
    headline: "Learning by building. Growing by creating.",
    intro:
      "I’m a second-year Electronics and Computer Engineering student at SCTR’s PICT, Pune. I like building practical web apps, working through C++ data structures, and learning how networks and security fit together.",
    photo: "/ved-shah.jpg",
    photoAlt: "Portrait of Ved Shah in a black blazer and white shirt",
    photoCaption: "Pune, India · PICT (ECE)",
    availability: "Open to internships and hackathons",
    location: "Pune, Maharashtra, India",
    institution: "SCTR’s Pune Institute of Computer Technology (PICT)",
    institutionShort: "PICT, Pune",
    collegeMapUrl: "https://maps.app.goo.gl/8SYjQ5FdaV8GMgEW7",
    collegeAccreditation: {
      society: "Society for Computer Technology and Research's",
      name: "PUNE INSTITUTE OF COMPUTER TECHNOLOGY",
      affiliation:
        "(An Autonomous Institute affiliated to Savitribai Phule Pune University)",
      badges:
        "AICTE APPROVED | ISO 9001:2015 | NAAC A+ Grade | NBA [All Eligible UG Programs]",
    },
    degree: "B.Tech in Electronics and Computer Engineering",
    yearLabel: "Second year",
    sgpa: "9.11",
    email: "ved.pict2025@gmail.com",
    githubHandle: "vedpict2025-stack",
    githubUrl: "https://github.com/vedpict2025-stack",
    linkedinHandle: "ved-shah-130925-p",
    linkedinUrl: "https://www.linkedin.com/in/ved-shah-130925-p/",
    tufHandle: "ved_pict",
    tufUrl: "https://takeuforward.org/profile/ved_pict",
    /** Swap to "/resume.pdf" once you place a PDF inside /public/resume.pdf */
    resumeUrl: "/resume",
    linkedinNetwork: "500+ connections · 520 followers",
    currentlyExploring: "Network Security & Advanced DSA",
    currentlyBuilding: "FinSaathi (Frontend)",
    aboutParagraphs: [
      "I’m a second-year Electronics & Computer Engineering (ECE) student at PICT, Pune, with a curiosity that goes beyond the classroom. From understanding hardware fundamentals to building software applications, I enjoy exploring how different areas of technology come together.",
      "Most of what I know comes from building small things, joining hackathons with friends, and figuring out what breaks along the way. Right now I’m putting time into full-stack development, C++ DSA, and cybersecurity coursework.",
      " I'm also interested in financial markets, investing and trading. I enjoy learning about market trends, understanding how financial decisions are made, and exploring the intersection of finance with technology and AI.",
      "Beyond technology, I enjoy travelling and photography.",
      "I’m always curious about what’s next, open to new challenges, and excited about the things I haven’t built yet.",
    ],
    facts: [
      { label: "College", value: "SCTR’s PICT, Pune" },
      { label: "Program", value: "B.Tech ECE, 2nd Year" },
      { label: "First Semester", value: "9.11 SGPA" },
      { label: "Based in", value: "Pune, Maharashtra" },
      { label: "Exploring", value: "Network Security & DSA & Finance" },
      { label: "Outside tech", value: "Photography, painting, cricket, travel" },
    ],
  },

  nav: [
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
  ],

  projects: [
    {
      id: "finsaathi",
      title: "FinSaathi",
      subtitle: "Personal finance and 60-day balance forecaster",
      categories: ["Full-Stack", "AI & Hackathons"],
      context: "Ongoing hackathon · Team of 5",
      status: "In progress",
      period: "2026",
      role: "Frontend Developer",
      team: "Team NEURALNEXUS (5 people)",
      previewType: "finsaathi",
      summary:
        "A personal finance app our hackathon team is building for Indian users. I’m handling the frontend, including the landing page, dashboard, 60-day balance view, and the What-If calculator for EMIs or trips.",
      problem:
        "Most expense trackers only show what you already spent. When EMIs, subscriptions, and upcoming UPI SMS changes overlap, it helps to see where your balance is headed before making a big purchase.",
      architecture:
        "Built with Next.js, TypeScript, and Tailwind CSS. My work covers the public landing page with a 4-tab preview, dashboard KPIs, forecast charts, simulator sliders, recurring-bill toggles, and clean fallback data while the backend ML routes are finished.",
      outcome:
        "The full frontend flow is running locally and clickable end to end—covering the landing page, dashboard, simulator, advisor view, and login screens—while the team connects the live backend.",
      highlights: [
        "Interactive What-If sliders for new monthly EMIs and one-time trips",
        "4-part financial health score view (savings, runway, debt, fixed ratio)",
        "SMS privacy masking example to keep sensitive UPI details hidden",
        "Preview fallback state so the UI stays testable during backend work",
      ],
      tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "REST APIs"],
      // liveUrl: "https://your-finsaathi-deploy.vercel.app",
      // githubUrl: "https://github.com/vedpict2025-stack/finsaathi",
    },
    {
      id: "skycast-ai",
      title: "SkyCast AI",
      subtitle: "Weather and air quality tracker for India",
      categories: ["AI & Hackathons"],
      context: "Solo project · Built with AI help",
      status: "Live",
      period: "2026",
      role: "Creator",
      team: "Independent",
      previewType: "skycast",
      summary:
        "A single-page weather site made for cities, towns, and villages across India. It pulls forecasts and air quality from Open-Meteo, uses GPS when allowed, and searches a bundled location list directly in the browser.",
      problem:
        "Many weather sites feel cluttered or overlook smaller towns, and rarely put rain timing, peak heat hours, sunrise windows, and AQI details in one readable place.",
      architecture:
        "Built with React, Vite, and Tailwind CSS with AI-assisted iteration. Location search runs entirely client-side with recent searches saved in localStorage. Data comes from Open-Meteo Weather and Air Quality APIs, paired with Pexels backgrounds.",
      outcome:
        "Live on Bolt hosting with hourly and 15-day forecasts, rain and heat timelines, a solar arc for golden hours, wind compass, US AQI with 6 pollutants, and simple outdoor activity guidance.",
      highlights: [
        "Instant client-side search across Indian cities, towns, and villages",
        "Exact rain and heat timing windows plus sunrise and golden-hour stats",
        "Air quality breakdown with US AQI, 6 pollutants, and activity notes",
        "Weather-matched background photos and responsive mobile layout",
      ],
      tech: ["React", "Vite", "Tailwind CSS", "Open-Meteo API", "Geolocation"],
      liveUrl: "https://india-location-data-zs2q.bolt.host/",
      // githubUrl: "https://github.com/vedpict2025-stack/skycast-ai",
    },
    {
      id: "matrimonial-system",
      title: "Digital Matrimonial Committee System",
      subtitle: "Moving community biodata registration online",
      categories: ["Full-Stack"],
      context: "Full-stack app · Vercel",
      status: "Deployed",
      period: "2025 – 2026",
      role: "Full-Stack Developer",
      team: "Committee project",
      previewType: "matrimonial",
      summary:
        "A web app that replaces loose PDFs and paper forms for a community committee—handling biodata registration, browsing, verification, and an expandable “View Full Details” modal.",
      problem:
        "Keeping hundreds of biodata sheets across chat groups and folders makes updates, verification, and finding specific details slow for both organizers and families.",
      architecture:
        "HTML, CSS, and JavaScript frontend talking to a Node.js and Express.js backend connected to Supabase (PostgreSQL), deployed on Vercel.",
      outcome:
        "Brought registration, listing, verification status, and full profile lookup into one shared site accessible from phones and laptops.",
      highlights: [
        "Structured biodata registration stored in PostgreSQL via Supabase",
        "Searchable browsing cards with an expandable details modal",
        "Committee verification flow backed by Node.js and Express.js",
        "Hosted on Vercel for quick access on any device",
      ],
      tech: ["HTML / CSS / JS", "Node.js", "Express.js", "Supabase", "PostgreSQL", "Vercel"],
      // liveUrl: "https://your-matrimonial-app.vercel.app",
      // githubUrl: "https://github.com/vedpict2025-stack/matrimonial-system",
    },
    {
      id: "skill-passport",
      title: "Skill Passport",
      subtitle: "Checking résumé skills against real GitHub work",
      categories: ["Full-Stack", "AI & Hackathons"],
      context: "VIT CODE APEX 3.0 · Cleared Round 1",
      status: "Hackathon",
      period: "2026",
      role: "Full-Stack Developer",
      team: "With Pranav Pawar, Durvesh Patil & Vedant Shirore",
      previewType: "skillpassport",
      summary:
        "A hackathon project built around a simple idea: show proof before claims. It reads a student’s GitHub repositories and résumé so each listed skill links back to actual source files and snippets.",
      problem:
        "Anyone can list ten frameworks on a résumé, which makes it hard for reviewers to tell what someone actually built—and hard for students to see which gaps to work on next.",
      architecture:
        "Put together with Next.js, Supabase, and the OpenAI API to read repositories and résumés, pull out demonstrated skills, compare them against job descriptions, and suggest small projects to fill missing areas.",
      outcome:
        "Cleared Round 1 at VIT CODE APEX 3.0 (AISF, VIT Pune) with a working view showing verified, partially shown, and unverified skills side by side.",
      highlights: [
        "Connects skill claims directly to source files and code evidence",
        "Compares demonstrated skills against target job descriptions",
        "Suggests practical tasks to bridge missing requirements",
        "Clear verified, partial, and unverified breakdown",
      ],
      tech: ["Next.js", "Supabase", "OpenAI API", "TypeScript"],
      // githubUrl: "https://github.com/vedpict2025-stack/skill-passport",
    },
    {
      id: "travel-planner",
      title: "Travel Planner Website",
      subtitle: "Trip planning built during an ACM hackathon sprint",
      categories: ["Full-Stack", "AI & Hackathons"],
      context: "ACM hackathon / personal sprint",
      status: "Prototype",
      period: "2026",
      role: "Frontend & API Developer",
      team: "Sprint build",
      previewType: "travel",
      summary:
        "A trip-planning site put together during an ACM hackathon and follow-up sprints, pulling live data from external APIs into simple day-by-day plans.",
      problem:
        "Planning a multi-stop trip usually means jumping between maps, notes, and weather tabs just to organize basic details.",
      architecture:
        "Built with modular HTML, CSS, and JavaScript using REST API calls to display destination details and responsive itinerary sections.",
      outcome:
        "Good practice in fast API integration and async UI states, which later fed into how I built SkyCast AI.",
      highlights: [
        "Live API fetching for destination information",
        "Clean multi-stop itinerary cards for quick reading",
        "Responsive layout tested on smaller screens",
      ],
      tech: ["JavaScript", "HTML / CSS", "REST APIs"],
      // githubUrl: "https://github.com/vedpict2025-stack/travel-planner",
    },
    {
      id: "pict-cep",
      title: "PICT Community Engagement Project",
      subtitle: "Teaching Ohm’s Law and circuits to 8th graders",
      categories: ["Community"],
      context: "Hardware & outreach",
      status: "Completed",
      period: "2025 – 2026",
      role: "Student Educator",
      team: "PICT ECE outreach",
      previewType: "cep",
      summary:
        "A classroom session where I taught 8th-grade students Ohm’s Law and basic circuits using simple analogies and hands-on demos instead of just textbook definitions.",
      problem:
        "Concepts like voltage, current, and resistance feel abstract on paper when students haven’t seen how a real circuit behaves.",
      architecture:
        "Prepared visual board examples for V = I × R, walked through simple circuit setups live, and answered student questions step by step.",
      outcome:
        "Helped students connect theory to real components, and gave me solid practice explaining technical topics simply.",
      highlights: [
        "Visual explanation of Ohm’s Law (V = I × R)",
        "Simple live circuit demonstrations",
        "Patient, question-led classroom session",
      ],
      tech: ["Ohm’s Law", "Basic Circuits", "Teaching"],
    },
  ] satisfies ProjectItem[],

  timeline: [
    {
      id: "ganitank",
      category: "experience",
      title: "Student Mentor",
      organization: "GanitAnk",
      date: "Jun – Sep 2026",
      location: "Internship",
      note: "200+ students mentored",
      description:
        "My first internship. Mentored over 200 students through MHT-CET counselling and CAP rounds—helping with college preference lists, documents, and day-to-day questions from students and parents.",
    },
    {
      id: "pict-acm",
      category: "experience",
      title: "Member",
      organization: "PICT ACM Student Chapter",
      date: "Jan 2026 – Present",
      location: "PICT, Pune",
      description:
        "Part of the chapter since January 2026 (formal member since August 2026), joining hackathons, peer sessions, and collaborative builds.",
    },
    {
      id: "pictorial-club",
      category: "experience",
      title: "Member",
      organization: "Pictorial Club, PICT",
      date: "Oct 2025 – Present",
      location: "PICT, Pune",
      description:
        "Member of PICT’s photography club. Shooting events and frames keeps my creative side active alongside engineering.",
    },
    {
      id: "cep-outreach",
      category: "experience",
      title: "Student Educator",
      organization: "PICT Community Engagement Project",
      date: "2025 – 2026",
      location: "Pune",
      description:
        "Taught Ohm’s Law and basic circuits to 8th-grade students through hands-on classroom demonstrations.",
    },
    {
      id: "pict-btech",
      category: "education",
      title: "B.Tech, Electronics and Computer Engineering",
      organization: "SCTR’s Pune Institute of Computer Technology (PICT)",
      date: "2nd Year · Ongoing",
      location: "Pune",
      note: "Sem 1 SGPA: 9.11",
      description:
        "Coursework across C++ data structures and algorithms, operating systems, digital electronics, 8085 microprocessors, and Python.",
    },
    {
      id: "bishops",
      category: "education",
      title: "Schooling",
      organization: "The Bishop’s School, Pune",
      date: "Alumni",
      location: "Pune",
      description: "Completed schooling in Pune before starting engineering at PICT.",
    },
    {
      id: "google-cybersec",
      category: "certification",
      title: "Google Cybersecurity Professional Certificate",
      organization: "Coursera · Google",
      date: "In progress",
      description:
        "Coursework covering network security, Linux and SQL basics, and defensive security concepts.",
    },
    {
      id: "stanford-ml",
      category: "certification",
      title: "Supervised Machine Learning: Regression and Classification",
      organization: "Coursera · DeepLearning.AI & Stanford Online",
      date: "Aug 2026",
      credentialId: "WL0CC37ZY3WO",
      credentialUrl: "https://coursera.org/verify/WL0CC37ZY3WO",
      description:
        "Covered linear and logistic regression, gradient descent, regularization, and Python implementation basics.",
    },
    {
      id: "google-educator",
      category: "certification",
      title: "Google Certified Educator",
      organization: "Google",
      date: "Jan 2026 – Jan 2029",
      credentialUrl:
        "https://edu.google.accredible.com/5bf0d4b0-eba3-4cb2-add6-6d7fb47e0fb5",
      description:
        "Credential for practical use of Google tools in teaching, collaboration, and organization.",
    },
    {
      id: "prompt-eng",
      category: "certification",
      title: "Prompt Engineering for ChatGPT",
      organization: "Great Learning",
      date: "Jul 2025",
      credentialId: "DKNDAGWH",
      credentialUrl:
        "https://www.mygreatlearning.com/certificate/DKNDAGWH?referrer_code=GLK_OZ0Z-N2AA",
      description:
        "Foundations of writing clear prompts for problem breakdown and AI-assisted prototyping.",
    },
  ] satisfies TimelineItem[],

  skills: [
    {
      id: "languages",
      title: "Languages",
      skills: ["C++", "JavaScript", "TypeScript", "Python", "SQL", "HTML", "CSS"],
    },
    {
      id: "frameworks",
      title: "Frameworks & Backend",
      skills: ["Next.js", "React", "Tailwind CSS", "Node.js", "Express.js", "Vite"],
    },
    {
      id: "data-cloud",
      title: "Databases, Cloud & Tools",
      skills: [
        "Supabase",
        "PostgreSQL",
        "Vercel",
        "Git",
        "GitHub",
        "REST APIs",
        "OpenAI API",
        "Prompt Engineering",
      ],
    },
    {
      id: "foundations",
      title: "Core Subjects",
      skills: [
        "Data Structures & Algorithms",
        "Operating Systems",
        "Digital Electronics",
        "8085 Microprocessors",
        "Network Security",
        "Cybersecurity",
      ],
    },
  ] satisfies SkillGroup[],

  outsideCode: ["Photography", "Painting", "Cricket", "Travel", "Mentoring"],
};
