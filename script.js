/**
 * ==========================================================================
 *  JYOTHSNA MANTHENA — PERSONAL DEVELOPER PORTFOLIO
 *  Centralized Data & Interactive UI Controller (Vanilla JavaScript)
 *
 *  HOW TO CUSTOMIZE:
 *  Update ONLY the `portfolioData` object below to change personal details,
 *  social links, skills, projects, education, certifications, or achievements.
 * ==========================================================================
 */

const portfolioData = {
  // ── Personal Identity & Files ────────────────────────────────────────────
  name: "Jyothsna Manthena",
  displayName: "JYOTHSNA MANTHENA",
  initials: "JM",
  brandText: "Jyothsna Manthena",
  role: "Aspiring Software Developer",
  headline: "Aspiring Software Developer | CSE (AI & ML) Student",
  badgeText: "B.Tech CSE (AI & ML) · Open to Learning & Opportunities",
  typedRoles: [
    "Aspiring Software Developer",
    "Python Programmer",
    "AI & ML Enthusiast",
    "Problem Solver"
  ],
  heroIntro:
    "I'm a motivated Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning. I enjoy solving problems, exploring emerging technologies, and building innovative solutions.",

  // Replaceable asset paths (place your files inside the assets/ folder)
  profileImage: "assets/profile.jpg",
  resumeUrl: "assets/resume.pdf",
  resumeFileName: "Jyothsna_Manthena_Resume.pdf",

  // ── Navigation Links ─────────────────────────────────────────────────────
  navigation: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Education", href: "#education" },
    { label: "Certifications", href: "#certifications" },
    { label: "Achievements", href: "#achievements" },
    { label: "Contact", href: "#contact" }
  ],

  // ── Hero Floating Callout Chips (factual resume highlights) ──────────────
  heroChips: [
    {
      position: "top",
      icon: "code",
      value: "200+ Solved",
      label: "LeetCode Problems"
    },
    {
      position: "bottom",
      icon: "cpu",
      value: "AI & ML",
      label: "CSE Specialization"
    }
  ],

  // ── Social Links (paste your actual profile URLs when ready) ─────────────
  socialLinks: [
    {
      id: "linkedin",
      label: "LinkedIn",
      url: "", // Example: "https://www.linkedin.com/in/your-username"
      icon: "linkedin"
    },
    {
      id: "github",
      label: "GitHub",
      url: "", // Example: "https://github.com/your-username"
      icon: "github"
    }
  ],

  // ── About Me ─────────────────────────────────────────────────────────────
  about: {
    paragraphs: [
      "I'm Jyothsna Manthena, a second-year B.Tech student specializing in Computer Science and Engineering (Artificial Intelligence & Machine Learning) at Pragati Engineering College.",
      "I am passionate about technology, programming, problem-solving, and continuous learning. I enjoy exploring new technologies, developing my technical abilities, and working on innovative projects.",
      "I am eager to gain practical experience and explore opportunities in the IT industry."
    ],
    captionMeta: "CSE (AI & ML) Student",
    captionTag: "Pragati Engineering College",
    infoCards: [
      { icon: "graduation", label: "Degree", value: "B.Tech — CSE (AI & ML)" },
      { icon: "building", label: "College", value: "Pragati Engineering College" },
      { icon: "sparkles", label: "Core Focus", value: "Programming, AI & Problem Solving" },
      { icon: "mapPin", label: "Location", value: "Andhra Pradesh, India" }
    ]
  },

  // ── Technical Skills (no invented proficiency percentages) ───────────────
  skills: [
    {
      category: "Programming Languages",
      icon: "terminal",
      items: ["C", "C++", "Python", "Java"]
    },
    {
      category: "Technical Concepts",
      icon: "layers",
      items: [
        "Object-Oriented Programming",
        "Basic Programming Concepts",
        "Problem Solving",
        "Logical Thinking"
      ]
    },
    {
      category: "Soft Skills",
      icon: "users",
      items: [
        "Communication",
        "Teamwork",
        "Time Management",
        "Quick Learning",
        "Adaptability"
      ]
    }
  ],

  // ── Projects (add githubUrl / liveUrl only when real links exist) ────────
  projects: [
    {
      index: "01",
      title: "Quantum Random Number Generator",
      category: "Quantum Computing",
      visual: "quantum",
      technologies: ["Python", "Qiskit"],
      description: [
        "Developed a quantum-based random number generator using Qiskit.",
        "Applied quantum superposition and the Hadamard gate to generate random binary values (0 and 1)."
      ],
      githubUrl: "",
      liveUrl: ""
    },
    {
      index: "02",
      title: "Password Generator",
      category: "CLI Application",
      visual: "password",
      technologies: ["C++"],
      description: [
        "Developed a command-line application to generate customizable passwords.",
        "Supports uppercase and lowercase letters, numbers, and special characters."
      ],
      githubUrl: "",
      liveUrl: ""
    },
    {
      index: "03",
      title: "Krishi Setu",
      category: "Agricultural Technology",
      visual: "krishi",
      technologies: [],
      description: [
        "Worked on a project focused on market linkages and price discovery for farmers.",
        "Aimed to help farmers access market information and make informed selling decisions."
      ],
      githubUrl: "",
      liveUrl: ""
    },
    {
      index: "04",
      title: "Gruha AI",
      category: "AI-Based Project",
      visual: "gruha",
      technologies: [],
      description: [
        "Initiated an AI-based project focused on developing intelligent solutions.",
        "Exploring practical applications of Artificial Intelligence and its capabilities."
      ],
      githubUrl: "",
      liveUrl: ""
    }
  ],

  // ── Education Timeline ───────────────────────────────────────────────────
  education: [
    {
      degree: "B.Tech",
      institution: "Pragati Engineering College",
      detail: "Computer Science and Engineering (AI & ML)",
      period: "2026 – Present",
      location: "Kakinada, Andhra Pradesh",
      score: ""
    },
    {
      degree: "Intermediate",
      institution: "Sri Saraswathi Junior College",
      detail: "",
      period: "2023 – 2025",
      location: "Ongole, Andhra Pradesh",
      score: "Percentage: 98.4%"
    },
    {
      degree: "SSC",
      institution: "ZPHS Ulichi",
      detail: "",
      period: "2022 – 2023",
      location: "Ulichi, Andhra Pradesh",
      score: "Percentage: 89.17%"
    }
  ],

  // ── Certifications & Workshops (no invented IDs or links) ────────────────
  certifications: [
    {
      issuer: "HackerRank",
      title: "Python (Basic) Certification",
      date: "July 2026",
      badge: "",
      badgeType: ""
    },
    {
      issuer: "FutureSkills Prime / NASSCOM",
      title: "Agentic AI Fundamentals",
      date: "October 2026",
      badge: "Gold Grade (95%)",
      badgeType: "gold"
    },
    {
      issuer: "IBM SkillsBuild",
      title: "1M1B: Master the Art of Prompting",
      date: "October 2026",
      badge: "",
      badgeType: ""
    },
    {
      issuer: "Anthropic",
      title: "Introduction to Claude Cowork",
      date: "",
      badge: "",
      badgeType: ""
    },
    {
      issuer: "FutureSkills Prime / NASSCOM",
      title: "LLM for Young Developers: Foundational Course",
      date: "October 2026",
      badge: "",
      badgeType: ""
    },
    {
      issuer: "Quantum Leap",
      title: "Quantum Computing with Visualization",
      date: "March 2026",
      badge: "3-Day Workshop",
      badgeType: "workshop"
    }
  ],

  // ── Achievements & Participation ─────────────────────────────────────────
  achievements: {
    featured: {
      badge: "Coding Practice",
      count: 200,
      suffix: "+",
      label: "LeetCode Problems Solved",
      description:
        "Consistent hands-on practice strengthening algorithmic thinking, logic, and coding fundamentals.",
      pills: ["Monthly Challenge Badges", "100 Days Badge (2026)"]
    },
    items: [
      {
        type: "badge",
        tag: "Achievement",
        icon: "award",
        title: "LeetCode Monthly Challenge Badges",
        description: "Earned multiple LeetCode Monthly Challenge Badges through regular problem-solving practice.",
        date: "LeetCode"
      },
      {
        type: "badge",
        tag: "Milestone",
        icon: "flame",
        title: "LeetCode 100 Days Badge",
        description: "Achieved the LeetCode 100 Days Badge demonstrating sustained coding discipline.",
        date: "2026"
      },
      {
        type: "participation",
        tag: "Hackathon",
        icon: "zap",
        title: "HackWithHyderabad 3.0",
        description: "Participated in HackWithHyderabad 3.0, an 8-hour technology hackathon.",
        date: "October 2026"
      },
      {
        type: "participation",
        tag: "Project Expo",
        icon: "compass",
        title: "Talent Expo 2026",
        description: "Participated in the Talent Expo 2026 Project Expo Competition at Pragati Engineering College.",
        date: "September 2026"
      }
    ]
  },

  // ── Contact Details ──────────────────────────────────────────────────────
  contact: {
    email: "jyothsnamanthenaa@gmail.com",
    phone: "+91-7842672489",
    phoneHref: "+917842672489",
    location: "Andhra Pradesh, India",
    introTitle: "Let's connect and build something meaningful.",
    introText:
      "I'm actively learning, building, and open to internships, entry-level opportunities, collaborations, and conversations around software development and AI/ML.",
    // Set formEndpoint to a real service URL (e.g. Formspree) when you integrate a backend
    formEndpoint: ""
  }
};

/* ==========================================================================
   SVG Icons Library (Inline, Zero External Dependencies)
   ========================================================================== */
const ICONS = {
  download: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
  arrowRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/></svg>`,
  github: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a10.98 10.98 0 0 1 5.77 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14 0 1.54-.01 2.79-.01 3.17 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>`,
  external: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
  code: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
  cpu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>`,
  graduation: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 2 3 3 6 3s6-1 6-3v-5"/></svg>`,
  building: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/></svg>`,
  sparkles: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3Z"/></svg>`,
  mapPin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  terminal: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`,
  layers: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
  users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  certificate: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`,
  award: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="6"/><path d="M8.21 13.89 7 23l5-3 5 3-1.21-9.12"/></svg>`,
  flame: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>`,
  zap: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  compass: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
  mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
  phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
  copy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
  send: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`,
  info: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`
};

/* ==========================================================================
   Abstract SVG Illustrations for Projects
   ========================================================================== */
function getProjectIllustration(type) {
  switch (type) {
    case "quantum":
      return `
        <svg viewBox="0 0 480 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Abstract quantum circuit illustration showing Hadamard gate and measurement">
          <defs>
            <linearGradient id="qBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#0E1329"/>
              <stop offset="100%" stop-color="#080B16"/>
            </linearGradient>
            <linearGradient id="qLine" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#8B5CF6"/>
              <stop offset="100%" stop-color="#38BDF8"/>
            </linearGradient>
          </defs>
          <rect width="480" height="220" fill="url(#qBg)"/>
          <circle cx="240" cy="110" r="88" fill="#8B5CF6" fill-opacity="0.1"/>
          <circle cx="340" cy="110" r="56" fill="#38BDF8" fill-opacity="0.09"/>
          <ellipse cx="240" cy="110" rx="150" ry="44" fill="none" stroke="#8B5CF6" stroke-opacity="0.24" stroke-dasharray="5 6"/>
          <line x1="78" y1="110" x2="402" y2="110" stroke="url(#qLine)" stroke-width="2.5" stroke-opacity="0.7"/>
          <text x="58" y="116" text-anchor="middle" fill="#A78BFA" font-family="JetBrains Mono, monospace" font-size="16" font-weight="600">|0⟩</text>
          <rect x="196" y="74" width="72" height="72" rx="14" fill="#111936" stroke="#8B5CF6" stroke-width="2"/>
          <text x="232" y="119" text-anchor="middle" fill="#F8FAFC" font-family="Space Grotesk, sans-serif" font-size="30" font-weight="700">H</text>
          <rect x="314" y="78" width="64" height="64" rx="14" fill="#111936" stroke="#38BDF8" stroke-width="2"/>
          <path d="M328 118 A18 18 0 0 1 364 118" fill="none" stroke="#38BDF8" stroke-width="2.2"/>
          <line x1="346" y1="118" x2="360" y2="96" stroke="#7DD3FC" stroke-width="2.2" stroke-linecap="round"/>
          <text x="418" y="102" fill="#38BDF8" font-family="JetBrains Mono, monospace" font-size="14" font-weight="600">0</text>
          <text x="418" y="128" fill="#A78BFA" font-family="JetBrains Mono, monospace" font-size="14" font-weight="600">1</text>
          <path d="M126 110 Q 146 80, 166 110 T 196 110" fill="none" stroke="#7DD3FC" stroke-width="1.6" stroke-opacity="0.55"/>
        </svg>`;

    case "password":
      return `
        <svg viewBox="0 0 480 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Abstract command-line password generator interface">
          <defs>
            <linearGradient id="pBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#0B1124"/>
              <stop offset="100%" stop-color="#070A14"/>
            </linearGradient>
          </defs>
          <rect width="480" height="220" fill="url(#pBg)"/>
          <circle cx="120" cy="180" r="90" fill="#8B5CF6" fill-opacity="0.1"/>
          <circle cx="380" cy="60" r="78" fill="#38BDF8" fill-opacity="0.09"/>
          <rect x="76" y="48" width="328" height="134" rx="14" fill="#0F172E" stroke="#38BDF8" stroke-opacity="0.32" stroke-width="1.5"/>
          <line x1="76" y1="78" x2="404" y2="78" stroke="#94A3B8" stroke-opacity="0.18"/>
          <circle cx="98" cy="63" r="4.5" fill="#F87171" fill-opacity="0.8"/>
          <circle cx="114" cy="63" r="4.5" fill="#FBBF24" fill-opacity="0.8"/>
          <circle cx="130" cy="63" r="4.5" fill="#34D399" fill-opacity="0.8"/>
          <text x="240" y="67" text-anchor="middle" fill="#64748B" font-family="JetBrains Mono, monospace" font-size="11">password_gen.cpp</text>
          <text x="98" y="108" fill="#38BDF8" font-family="JetBrains Mono, monospace" font-size="13">&gt; chars: [A-Z] [a-z] [0-9] [!@#$]</text>
          <text x="98" y="136" fill="#94A3B8" font-family="JetBrains Mono, monospace" font-size="12">&gt; generated:</text>
          <rect x="192" y="119" width="186" height="26" rx="6" fill="#8B5CF6" fill-opacity="0.16" stroke="#8B5CF6" stroke-opacity="0.48"/>
          <text x="285" y="136" text-anchor="middle" fill="#E2E8F0" font-family="JetBrains Mono, monospace" font-size="13" letter-spacing="2">• • • • • • • • • •</text>
          <rect x="98" y="156" width="84" height="6" rx="3" fill="#38BDF8" fill-opacity="0.65"/>
          <rect x="190" y="156" width="60" height="6" rx="3" fill="#8B5CF6" fill-opacity="0.55"/>
          <rect x="258" y="156" width="38" height="6" rx="3" fill="#34D399" fill-opacity="0.55"/>
        </svg>`;

    case "krishi":
      return `
        <svg viewBox="0 0 480 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Abstract connected market network illustration for Krishi Setu">
          <defs>
            <linearGradient id="kBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#0B1326"/>
              <stop offset="100%" stop-color="#070B15"/>
            </linearGradient>
            <linearGradient id="kLine" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stop-color="#34D399"/>
              <stop offset="55%" stop-color="#38BDF8"/>
              <stop offset="100%" stop-color="#8B5CF6"/>
            </linearGradient>
          </defs>
          <rect width="480" height="220" fill="url(#kBg)"/>
          <circle cx="150" cy="145" r="76" fill="#34D399" fill-opacity="0.08"/>
          <circle cx="345" cy="92" r="84" fill="#38BDF8" fill-opacity="0.1"/>
          <path d="M90 162 L166 130 L240 144 L318 94 L394 78" fill="none" stroke="url(#kLine)" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M90 162 L166 130 L240 144 L318 94 L394 78 L394 188 L90 188 Z" fill="url(#kLine)" fill-opacity="0.08"/>
          <line x1="166" y1="130" x2="210" y2="74" stroke="#38BDF8" stroke-opacity="0.28" stroke-dasharray="4 5"/>
          <line x1="240" y1="144" x2="210" y2="74" stroke="#8B5CF6" stroke-opacity="0.28" stroke-dasharray="4 5"/>
          <line x1="318" y1="94" x2="210" y2="74" stroke="#38BDF8" stroke-opacity="0.28" stroke-dasharray="4 5"/>
          <circle cx="90" cy="162" r="7" fill="#0B1326" stroke="#34D399" stroke-width="2.5"/>
          <circle cx="166" cy="130" r="8" fill="#0B1326" stroke="#34D399" stroke-width="2.5"/>
          <circle cx="240" cy="144" r="7" fill="#0B1326" stroke="#38BDF8" stroke-width="2.5"/>
          <circle cx="318" cy="94" r="8" fill="#0B1326" stroke="#38BDF8" stroke-width="2.5"/>
          <circle cx="394" cy="78" r="9" fill="#0B1326" stroke="#A78BFA" stroke-width="2.5"/>
          <circle cx="210" cy="74" r="10" fill="#131E3A" stroke="#38BDF8" stroke-width="2"/>
          <circle cx="210" cy="74" r="3.5" fill="#7DD3FC"/>
          <line x1="60" y1="188" x2="420" y2="188" stroke="#94A3B8" stroke-opacity="0.2"/>
        </svg>`;

    default:
      return `
        <svg viewBox="0 0 480 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Abstract neural network core illustration for Gruha AI">
          <defs>
            <linearGradient id="gBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#0E1128"/>
              <stop offset="100%" stop-color="#070A16"/>
            </linearGradient>
            <linearGradient id="gCore" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#8B5CF6"/>
              <stop offset="100%" stop-color="#38BDF8"/>
            </linearGradient>
          </defs>
          <rect width="480" height="220" fill="url(#gBg)"/>
          <circle cx="240" cy="112" r="92" fill="#8B5CF6" fill-opacity="0.1"/>
          <circle cx="240" cy="112" r="68" fill="none" stroke="#8B5CF6" stroke-opacity="0.28" stroke-dasharray="6 6"/>
          <circle cx="240" cy="112" r="46" fill="none" stroke="#38BDF8" stroke-opacity="0.35"/>
          <g stroke="#94A3B8" stroke-opacity="0.26" stroke-width="1.3">
            <line x1="126" y1="68" x2="240" y2="112"/>
            <line x1="112" y1="138" x2="240" y2="112"/>
            <line x1="168" y1="176" x2="240" y2="112"/>
            <line x1="354" y1="68" x2="240" y2="112"/>
            <line x1="368" y1="138" x2="240" y2="112"/>
            <line x1="312" y1="176" x2="240" y2="112"/>
            <line x1="240" y1="36" x2="240" y2="112"/>
          </g>
          <circle cx="126" cy="68" r="6" fill="#0E1128" stroke="#A78BFA" stroke-width="2"/>
          <circle cx="112" cy="138" r="5" fill="#0E1128" stroke="#38BDF8" stroke-width="2"/>
          <circle cx="168" cy="176" r="5" fill="#0E1128" stroke="#A78BFA" stroke-width="2"/>
          <circle cx="354" cy="68" r="6" fill="#0E1128" stroke="#38BDF8" stroke-width="2"/>
          <circle cx="368" cy="138" r="5" fill="#0E1128" stroke="#A78BFA" stroke-width="2"/>
          <circle cx="312" cy="176" r="5" fill="#0E1128" stroke="#38BDF8" stroke-width="2"/>
          <circle cx="240" cy="36" r="5" fill="#0E1128" stroke="#7DD3FC" stroke-width="2"/>
          <circle cx="240" cy="112" r="26" fill="url(#gCore)" fill-opacity="0.24" stroke="url(#gCore)" stroke-width="2"/>
          <text x="240" y="118" text-anchor="middle" fill="#F8FAFC" font-family="Space Grotesk, sans-serif" font-size="16" font-weight="700">AI</text>
        </svg>`;
  }
}

/* ==========================================================================
   Utility Helpers
   ========================================================================== */
function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function prefersReducedMotion() {
  return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function isValidUrl(url) {
  if (!url || typeof url !== "string") return false;
  return /^https?:\/\//i.test(url.trim());
}

function showToast(message) {
  const region = document.getElementById("toastRegion");
  if (!region) return;

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.setAttribute("role", "status");
  toast.textContent = message;
  region.appendChild(toast);

  window.setTimeout(() => {
    toast.classList.add("is-leaving");
    toast.addEventListener("animationend", () => toast.remove(), { once: true });
    window.setTimeout(() => toast.remove(), 350);
  }, 3200);
}

async function copyToClipboard(text, successMessage) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const temp = document.createElement("textarea");
      temp.value = text;
      temp.style.position = "fixed";
      temp.style.opacity = "0";
      document.body.appendChild(temp);
      temp.focus();
      temp.select();
      document.execCommand("copy");
      temp.remove();
    }
    showToast(successMessage);
  } catch {
    showToast("Copy failed. Please copy it manually.");
  }
}

function renderProfilePlaceholder(labelText) {
  return `
    <div class="profile-placeholder">
      <div class="placeholder-grid-pattern" aria-hidden="true"></div>
      <div class="placeholder-avatar">
        <span class="placeholder-initials">${escapeHtml(portfolioData.initials)}</span>
      </div>
      <span class="placeholder-title">${escapeHtml(labelText)}</span>
      <span class="placeholder-hint">Replace assets/profile.jpg</span>
    </div>
  `;
}

/* ==========================================================================
   Dynamic Section Renderers
   ========================================================================== */
function renderNavigation() {
  const brandMark = document.getElementById("brandMark");
  const brandText = document.getElementById("brandText");
  const navLinks = document.getElementById("navLinks");

  if (brandMark) brandMark.textContent = portfolioData.initials;
  if (brandText) brandText.textContent = portfolioData.brandText;

  if (navLinks) {
    navLinks.innerHTML = portfolioData.navigation
      .map(
        (item, index) => `
        <li>
          <a href="${escapeHtml(item.href)}" class="nav-link${index === 0 ? " is-active" : ""}" data-section="${escapeHtml(item.href.replace("#", ""))}">
            ${escapeHtml(item.label)}
          </a>
        </li>`
      )
      .join("");
  }
}

function renderSocialIconButtons() {
  return portfolioData.socialLinks
    .map((social) => {
      const hasUrl = isValidUrl(social.url);
      if (hasUrl) {
        return `
          <a href="${escapeHtml(social.url)}" class="social-btn" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(social.label)}">
            ${ICONS[social.icon] || ""}
          </a>`;
      }
      return `
        <button type="button" class="social-btn is-placeholder" data-placeholder-social="${escapeHtml(social.label)}" aria-label="${escapeHtml(social.label)} (link placeholder)">
          ${ICONS[social.icon] || ""}
        </button>`;
    })
    .join("");
}

function renderHero() {
  const container = document.getElementById("heroContent");
  if (!container) return;

  const chipsHtml = portfolioData.heroChips
    .map(
      (chip) => `
      <div class="floating-chip floating-chip-${escapeHtml(chip.position)}">
        <span class="floating-chip-icon">${ICONS[chip.icon] || ""}</span>
        <span>
          <span class="floating-chip-value">${escapeHtml(chip.value)}</span>
          <span class="floating-chip-label">${escapeHtml(chip.label)}</span>
        </span>
      </div>`
    )
    .join("");

  container.innerHTML = `
    <div class="hero-content">
      <div class="hero-badge">
        <span class="status-dot" aria-hidden="true"></span>
        <span>${escapeHtml(portfolioData.badgeText)}</span>
      </div>

      <p class="hero-eyebrow">Hello, I'm</p>
      <h1 class="hero-name">${escapeHtml(portfolioData.displayName)}</h1>
      <p class="hero-headline">${escapeHtml(portfolioData.headline)}</p>

      <div class="hero-typing-row" aria-label="Roles">
        <span class="typing-prefix" aria-hidden="true">&gt;_</span>
        <span id="typedRole">${escapeHtml(portfolioData.typedRoles[0] || "")}</span>
        <span class="typing-caret" aria-hidden="true"></span>
      </div>

      <p class="hero-intro">${escapeHtml(portfolioData.heroIntro)}</p>

      <div class="hero-actions">
        <a href="${escapeHtml(portfolioData.resumeUrl)}" class="btn btn-primary" download="${escapeHtml(portfolioData.resumeFileName)}">
          ${ICONS.download}
          <span>Download Resume</span>
        </a>
        <a href="#projects" class="btn btn-secondary">
          <span>Explore My Projects</span>
          ${ICONS.arrowRight}
        </a>
      </div>

      <div class="hero-socials">
        <span class="hero-socials-label">Connect</span>
        ${renderSocialIconButtons()}
      </div>
    </div>

    <div class="hero-visual">
      <div class="profile-stage">
        <div class="orbit-ring" aria-hidden="true"></div>
        <div class="profile-glow" aria-hidden="true"></div>
        <div class="profile-frame">
          <div class="profile-frame-inner">
            ${renderProfilePlaceholder("Profile Photo")}
            <img
              src="${escapeHtml(portfolioData.profileImage)}"
              alt="${escapeHtml(portfolioData.name)} profile photo"
              class="profile-img"
              loading="eager"
              decoding="async"
            >
          </div>
        </div>
        ${chipsHtml}
      </div>
    </div>
  `;
}

function renderAbout() {
  const container = document.getElementById("aboutContent");
  if (!container) return;

  const paragraphsHtml = portfolioData.about.paragraphs
    .map((p) => `<p>${escapeHtml(p)}</p>`)
    .join("");

  const cardsHtml = portfolioData.about.infoCards
    .map(
      (card, index) => `
      <div class="glass-card info-mini-card reveal" style="--reveal-delay: ${index * 65}ms">
        <div class="info-mini-icon">${ICONS[card.icon] || ""}</div>
        <div>
          <span class="info-mini-label">${escapeHtml(card.label)}</span>
          <span class="info-mini-value">${escapeHtml(card.value)}</span>
        </div>
      </div>`
    )
    .join("");

  container.innerHTML = `
    <div class="glass-card about-media-card reveal">
      <div class="about-image-box">
        ${renderProfilePlaceholder(portfolioData.name)}
        <img
          src="${escapeHtml(portfolioData.profileImage)}"
          alt="${escapeHtml(portfolioData.name)}"
          class="profile-img"
          loading="lazy"
          decoding="async"
        >
      </div>
      <div class="about-media-caption">
        <div>
          <div class="about-caption-name">${escapeHtml(portfolioData.name)}</div>
          <div class="about-caption-meta">${escapeHtml(portfolioData.about.captionMeta)}</div>
        </div>
        <span class="about-caption-tag">2nd Year</span>
      </div>
    </div>

    <div class="about-body">
      <div class="glass-card about-bio-card reveal" style="--reveal-delay: 80ms">
        ${paragraphsHtml}
      </div>
      <div class="about-info-grid">
        ${cardsHtml}
      </div>
    </div>
  `;
}

function renderSkills() {
  const container = document.getElementById("skillsContent");
  if (!container) return;

  container.innerHTML = portfolioData.skills
    .map(
      (group, index) => `
      <article class="glass-card skill-category-card reveal" style="--reveal-delay: ${index * 90}ms">
        <div class="skill-card-head">
          <div class="skill-icon-wrap">${ICONS[group.icon] || ""}</div>
          <div>
            <h3 class="skill-card-title">${escapeHtml(group.category)}</h3>
            <span class="skill-card-count">${group.items.length} listed skills</span>
          </div>
        </div>
        <ul class="skill-badge-list">
          ${group.items
            .map(
              (skill) => `
              <li class="skill-badge">
                <span class="skill-badge-dot" aria-hidden="true"></span>
                <span>${escapeHtml(skill)}</span>
              </li>`
            )
            .join("")}
        </ul>
      </article>`
    )
    .join("");
}

function renderProjects() {
  const container = document.getElementById("projectsContent");
  if (!container) return;

  container.innerHTML = portfolioData.projects
    .map((project, index) => {
      const hasGithub = isValidUrl(project.githubUrl);
      const hasLive = isValidUrl(project.liveUrl);

      const tagsHtml =
        project.technologies.length > 0
          ? project.technologies
              .map((tech) => `<span class="tech-chip">${escapeHtml(tech)}</span>`)
              .join("")
          : `<span class="tech-chip is-category">${escapeHtml(project.category)}</span>`;

      let actionsHtml = "";
      if (hasGithub || hasLive) {
        actionsHtml = `<div class="project-links">
          ${
            hasGithub
              ? `<a href="${escapeHtml(project.githubUrl)}" class="btn btn-ghost" target="_blank" rel="noopener noreferrer">${ICONS.github}<span>GitHub</span></a>`
              : ""
          }
          ${
            hasLive
              ? `<a href="${escapeHtml(project.liveUrl)}" class="btn btn-ghost" target="_blank" rel="noopener noreferrer">${ICONS.external}<span>Live Demo</span></a>`
              : ""
          }
        </div>`;
      } else {
        actionsHtml = `<span class="project-link-note">Links added when published</span>`;
      }

      return `
        <article class="glass-card project-card reveal" style="--reveal-delay: ${index * 85}ms">
          <div class="project-visual">
            ${getProjectIllustration(project.visual)}
            <span class="project-index-badge">Project ${escapeHtml(project.index)}</span>
            <span class="project-category-pill">${escapeHtml(project.category)}</span>
          </div>
          <div class="project-body">
            <h3 class="project-title">${escapeHtml(project.title)}</h3>
            <ul class="project-highlights">
              ${project.description.map((line) => `<li>${escapeHtml(line)}</li>`).join("")}
            </ul>
            <div class="project-footer">
              <div class="project-tags">${tagsHtml}</div>
              ${actionsHtml}
            </div>
          </div>
        </article>`;
    })
    .join("");
}

function renderEducation() {
  const container = document.getElementById("educationContent");
  if (!container) return;

  container.innerHTML = portfolioData.education
    .map(
      (edu, index) => `
      <article class="timeline-item reveal" style="--reveal-delay: ${index * 95}ms">
        <span class="timeline-node" aria-hidden="true"></span>
        <div class="glass-card timeline-card">
          <div class="timeline-top">
            <h3 class="timeline-degree">${escapeHtml(edu.degree)}</h3>
            <span class="timeline-period">${escapeHtml(edu.period)}</span>
          </div>
          <p class="timeline-institution">${escapeHtml(edu.institution)}</p>
          ${edu.detail ? `<p class="timeline-detail">${escapeHtml(edu.detail)}</p>` : ""}
          <div class="timeline-meta">
            <span class="timeline-location">
              ${ICONS.mapPin}
              <span>${escapeHtml(edu.location)}</span>
            </span>
            ${edu.score ? `<span class="timeline-score">${escapeHtml(edu.score)}</span>` : ""}
          </div>
        </div>
      </article>`
    )
    .join("");
}

function renderCertifications() {
  const container = document.getElementById("certificationsContent");
  if (!container) return;

  container.innerHTML = portfolioData.certifications
    .map(
      (cert, index) => `
      <article class="glass-card cert-card reveal" style="--reveal-delay: ${index * 65}ms">
        <div class="cert-head">
          <div class="cert-icon">${ICONS.certificate}</div>
          ${cert.date ? `<span class="cert-date">${escapeHtml(cert.date)}</span>` : ""}
        </div>
        <div>
          <p class="cert-issuer">${escapeHtml(cert.issuer)}</p>
          <h3 class="cert-title">${escapeHtml(cert.title)}</h3>
        </div>
        ${
          cert.badge
            ? `<div class="cert-badges">
                 <span class="cert-badge${cert.badgeType === "workshop" ? " is-workshop" : ""}">${escapeHtml(cert.badge)}</span>
               </div>`
            : ""
        }
      </article>`
    )
    .join("");
}

function renderAchievements() {
  const container = document.getElementById("achievementsContent");
  if (!container) return;

  const { featured, items } = portfolioData.achievements;

  const itemsHtml = items
    .map(
      (item, index) => `
      <article class="glass-card achievement-item-card${item.type === "participation" ? " is-participation" : ""} reveal" style="--reveal-delay: ${(index + 1) * 70}ms">
        <div class="achievement-item-top">
          <div class="achievement-icon">${ICONS[item.icon] || ICONS.award}</div>
          <span class="achievement-tag">${escapeHtml(item.tag)}</span>
        </div>
        <h3 class="achievement-item-title">${escapeHtml(item.title)}</h3>
        <p class="achievement-item-desc">${escapeHtml(item.description)}</p>
        <span class="achievement-item-date">${escapeHtml(item.date)}</span>
      </article>`
    )
    .join("");

  container.innerHTML = `
    <article class="glass-card achievement-hero-card reveal">
      <span class="achievement-hero-badge">${ICONS.code}<span>${escapeHtml(featured.badge)}</span></span>
      <div class="achievement-stat-value" id="leetcodeCounter" data-target="${featured.count}" data-suffix="${escapeHtml(featured.suffix)}">
        ${featured.count}${escapeHtml(featured.suffix)}
      </div>
      <h3 class="achievement-stat-label">${escapeHtml(featured.label)}</h3>
      <p class="achievement-stat-desc">${escapeHtml(featured.description)}</p>
      <div class="achievement-mini-pills">
        ${featured.pills.map((pill) => `<span class="achievement-pill">${escapeHtml(pill)}</span>`).join("")}
      </div>
    </article>

    <div class="achievements-list-grid">
      ${itemsHtml}
    </div>
  `;
}

function renderContact() {
  const container = document.getElementById("contactContent");
  if (!container) return;

  const { email, phone, phoneHref, location, introTitle, introText, formEndpoint } = portfolioData.contact;
  const backendConfigured = isValidUrl(formEndpoint);

  const socialPillsHtml = portfolioData.socialLinks
    .map((social) => {
      if (isValidUrl(social.url)) {
        return `
          <a href="${escapeHtml(social.url)}" class="social-pill-link" target="_blank" rel="noopener noreferrer">
            ${ICONS[social.icon] || ""}
            <span>${escapeHtml(social.label)}</span>
          </a>`;
      }
      return `
        <button type="button" class="social-pill-link" data-placeholder-social="${escapeHtml(social.label)}">
          ${ICONS[social.icon] || ""}
          <span>${escapeHtml(social.label)}</span>
          <span class="social-pill-tag">Add URL</span>
        </button>`;
    })
    .join("");

  container.innerHTML = `
    <div class="contact-info-column">
      <div class="glass-card contact-intro-card reveal">
        <h3 class="contact-intro-title">${escapeHtml(introTitle)}</h3>
        <p class="contact-intro-text">${escapeHtml(introText)}</p>

        <div class="contact-methods">
          <div class="contact-method-card">
            <a href="mailto:${escapeHtml(email)}" class="contact-method-icon" aria-label="Email ${escapeHtml(email)}">
              ${ICONS.mail}
            </a>
            <div class="contact-method-content">
              <span class="contact-method-label">Email</span>
              <a href="mailto:${escapeHtml(email)}" class="contact-method-value">${escapeHtml(email)}</a>
            </div>
            <button type="button" class="copy-mini-btn" data-copy="${escapeHtml(email)}" data-copy-label="Email copied to clipboard." aria-label="Copy email address">
              ${ICONS.copy}
            </button>
          </div>

          <div class="contact-method-card">
            <a href="tel:${escapeHtml(phoneHref)}" class="contact-method-icon" aria-label="Call ${escapeHtml(phone)}">
              ${ICONS.phone}
            </a>
            <div class="contact-method-content">
              <span class="contact-method-label">Phone</span>
              <a href="tel:${escapeHtml(phoneHref)}" class="contact-method-value">${escapeHtml(phone)}</a>
            </div>
            <button type="button" class="copy-mini-btn" data-copy="${escapeHtml(phone)}" data-copy-label="Phone number copied to clipboard." aria-label="Copy phone number">
              ${ICONS.copy}
            </button>
          </div>

          <div class="contact-method-card">
            <div class="contact-method-icon" aria-hidden="true">${ICONS.mapPin}</div>
            <div class="contact-method-content">
              <span class="contact-method-label">Location</span>
              <span class="contact-method-value">${escapeHtml(location)}</span>
            </div>
          </div>
        </div>

        <div class="contact-cta-row">
          <a href="mailto:${escapeHtml(email)}" class="btn btn-primary">
            ${ICONS.mail}
            <span>Email Me</span>
          </a>
          <a href="tel:${escapeHtml(phoneHref)}" class="btn btn-secondary">
            ${ICONS.phone}
            <span>Call</span>
          </a>
        </div>

        <div class="contact-social-row">
          ${socialPillsHtml}
        </div>
      </div>
    </div>

    <div class="glass-card contact-form-card reveal" style="--reveal-delay: 90ms">
      ${
        backendConfigured
          ? ""
          : `<div class="form-integration-notice" role="note">
               ${ICONS.info}
               <span><strong>Backend not connected yet:</strong> This static form validates your message locally and does not send emails automatically. Connect a service (e.g., Formspree, EmailJS, or your API) in <code>script.js</code>, or use the mailto / copy buttons below.</span>
             </div>`
      }

      <form class="contact-form" id="contactForm" novalidate>
        <div class="form-row-two">
          <div class="form-group">
            <label for="senderName" class="form-label">Name</label>
            <input type="text" id="senderName" name="name" class="form-control" placeholder="Your name" required autocomplete="name">
            <span class="form-error" id="errorName" role="alert"></span>
          </div>
          <div class="form-group">
            <label for="senderEmail" class="form-label">Email</label>
            <input type="email" id="senderEmail" name="email" class="form-control" placeholder="you@example.com" required autocomplete="email">
            <span class="form-error" id="errorEmail" role="alert"></span>
          </div>
        </div>

        <div class="form-group">
          <label for="senderSubject" class="form-label">Subject</label>
          <input type="text" id="senderSubject" name="subject" class="form-control" placeholder="Internship opportunity, collaboration, etc." required>
          <span class="form-error" id="errorSubject" role="alert"></span>
        </div>

        <div class="form-group">
          <label for="senderMessage" class="form-label">Message</label>
          <textarea id="senderMessage" name="message" class="form-control" placeholder="Write your message here..." required></textarea>
          <span class="form-error" id="errorMessage" role="alert"></span>
        </div>

        <div class="form-actions">
          <button type="submit" class="btn btn-primary" id="formSubmitBtn">
            ${ICONS.send}
            <span>${backendConfigured ? "Send Message" : "Prepare Message"}</span>
          </button>
          <button type="reset" class="btn btn-ghost">Clear</button>
        </div>

        <div class="form-status" id="formStatus" role="status" aria-live="polite"></div>
      </form>
    </div>
  `;
}

function renderFooter() {
  const container = document.getElementById("footerContent");
  if (!container) return;

  const year = new Date().getFullYear();
  container.innerHTML = `
    <div class="footer-brand-wrap">
      <span class="footer-name">${escapeHtml(portfolioData.name)}</span>
      <span class="footer-copy">© ${year} ${escapeHtml(portfolioData.name)}. Built with HTML5, CSS3 &amp; Vanilla JavaScript.</span>
    </div>
    <div class="footer-links">
      <a href="#home">Home</a>
      <a href="#projects">Projects</a>
      <a href="#contact">Contact</a>
      <a href="${escapeHtml(portfolioData.resumeUrl)}" download="${escapeHtml(portfolioData.resumeFileName)}">Resume</a>
    </div>
  `;
}

/* ==========================================================================
   Interactive Features & Enhancements
   ========================================================================== */
function initProfileImageFallbacks() {
  document.querySelectorAll(".profile-img").forEach((img) => {
    const markMissing = () => img.classList.add("is-missing");
    img.addEventListener("error", markMissing, { once: true });
    if (img.complete && img.naturalWidth === 0) {
      markMissing();
    }
  });
}

function initPageLoader() {
  const loader = document.getElementById("pageLoader");
  if (!loader) return;

  const hide = () => loader.classList.add("is-hidden");
  if (prefersReducedMotion()) {
    hide();
    return;
  }

  window.setTimeout(hide, 320);
}

function initNavigation() {
  const header = document.getElementById("siteHeader");
  const toggle = document.getElementById("navToggle");
  const menu = document.getElementById("navMenu");
  const backdrop = document.getElementById("navBackdrop");
  const links = Array.from(document.querySelectorAll(".nav-link"));

  const setMenuOpen = (isOpen) => {
    if (!toggle || !menu || !backdrop) return;
    toggle.setAttribute("aria-expanded", String(isOpen));
    menu.classList.toggle("is-open", isOpen);
    backdrop.classList.toggle("is-visible", isOpen);
    document.body.classList.toggle("nav-open", isOpen);
  };

  toggle?.addEventListener("click", () => {
    const currentlyOpen = toggle.getAttribute("aria-expanded") === "true";
    setMenuOpen(!currentlyOpen);
  });

  backdrop?.addEventListener("click", () => setMenuOpen(false));

  links.forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenuOpen(false);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 1120) setMenuOpen(false);
  });

  // Sticky header styling on scroll
  const updateHeader = () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 24);
  };
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  // Active section highlighting
  const sections = portfolioData.navigation
    .map((item) => document.getElementById(item.href.slice(1)))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length > 0) {
    const setActive = (id) => {
      links.forEach((link) => {
        link.classList.toggle("is-active", link.dataset.section === id);
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActive(visible[0].target.id);
        }
      },
      {
        rootMargin: "-30% 0px -55% 0px",
        threshold: [0.05, 0.25, 0.5]
      }
    );

    sections.forEach((section) => observer.observe(section));
  }
}

function initTypingEffect() {
  const target = document.getElementById("typedRole");
  const roles = portfolioData.typedRoles;
  if (!target || !Array.isArray(roles) || roles.length === 0) return;

  if (prefersReducedMotion()) {
    target.textContent = roles[0];
    return;
  }

  let roleIndex = 0;
  let charIndex = roles[0].length;
  let isDeleting = true;

  const tick = () => {
    const current = roles[roleIndex];

    if (isDeleting) {
      charIndex -= 1;
      target.textContent = current.slice(0, charIndex);
    } else {
      charIndex += 1;
      target.textContent = current.slice(0, charIndex);
    }

    let delay = isDeleting ? 42 : 76;

    if (!isDeleting && charIndex === current.length) {
      isDeleting = true;
      delay = 1750;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 320;
    }

    window.setTimeout(tick, delay);
  };

  window.setTimeout(tick, 1800);
}

function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (elements.length === 0) return;

  if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  elements.forEach((el) => observer.observe(el));
}

function initAchievementCounter() {
  const counterEl = document.getElementById("leetcodeCounter");
  if (!counterEl) return;

  const target = Number(counterEl.dataset.target || 0);
  const suffix = counterEl.dataset.suffix || "";

  if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
    counterEl.textContent = `${target}${suffix}`;
    return;
  }

  let hasAnimated = false;
  const runCount = () => {
    if (hasAnimated) return;
    hasAnimated = true;

    const duration = 1200;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      counterEl.textContent = `${Math.round(target * eased)}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        counterEl.textContent = `${target}${suffix}`;
      }
    };

    counterEl.textContent = `0${suffix}`;
    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver(
    (entries, obs) => {
      if (entries.some((e) => e.isIntersecting)) {
        runCount();
        obs.disconnect();
      }
    },
    { threshold: 0.35 }
  );

  observer.observe(counterEl);
}

function initBackToTop() {
  const btn = document.getElementById("backToTop");
  const ring = document.getElementById("progressRingFill");
  if (!btn || !ring) return;

  const circumference = 2 * Math.PI * 21; // r = 21
  ring.style.strokeDasharray = String(circumference);

  const updateProgress = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;

    btn.classList.toggle("is-visible", scrollTop > 380);
    ring.style.strokeDashoffset = String(circumference * (1 - ratio));
  };

  updateProgress();
  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  });
}

function initPointerEffects() {
  if (prefersReducedMotion()) return;

  const finePointer = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!finePointer) return;

  // Card hover spotlight coordinates
  document.addEventListener("pointermove", (event) => {
    const card = event.target.closest?.(".glass-card");
    if (card) {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      card.style.setProperty("--my", `${event.clientY - rect.top}px`);
    }
  });

  // Subtle ambient cursor halo
  const glow = document.getElementById("cursorGlow");
  if (!glow) return;

  let rafId = null;
  let targetX = -400;
  let targetY = -400;

  const paint = () => {
    glow.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
    rafId = null;
  };

  document.addEventListener("pointermove", (event) => {
    targetX = event.clientX;
    targetY = event.clientY;
    glow.classList.add("is-active");
    if (rafId === null) {
      rafId = requestAnimationFrame(paint);
    }
  });

  document.addEventListener("pointerleave", () => {
    glow.classList.remove("is-active");
  });
}

function initSmokyCursor() {
  if (prefersReducedMotion()) return;

  const finePointer = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!finePointer) return;

  const canvas = document.getElementById("smokyCursorCanvas");
  if (!canvas || !canvas.getContext) return;

  const ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) return;

  // Theme-matched smoky vapor palette (RGB strings)
  const PALETTE = [
    "139, 92, 246",  // Electric purple (#8B5CF6)
    "167, 139, 250", // Soft violet (#A78BFA)
    "56, 189, 248",  // Neon blue (#38BDF8)
    "125, 211, 252"  // Icy cyan (#7DD3FC)
  ];

  // Pre-render soft wispy smoke sprites once for smooth 60fps rendering
  const SPRITE_SIZE = 128;
  const sprites = PALETTE.map((rgb) => {
    const offscreen = document.createElement("canvas");
    offscreen.width = SPRITE_SIZE;
    offscreen.height = SPRITE_SIZE;
    const octx = offscreen.getContext("2d");
    const c = SPRITE_SIZE / 2;

    const grad = octx.createRadialGradient(c, c, 2, c, c, c);
    grad.addColorStop(0, `rgba(${rgb}, 0.52)`);
    grad.addColorStop(0.28, `rgba(${rgb}, 0.28)`);
    grad.addColorStop(0.62, `rgba(${rgb}, 0.08)`);
    grad.addColorStop(1, `rgba(${rgb}, 0)`);

    octx.fillStyle = grad;
    octx.fillRect(0, 0, SPRITE_SIZE, SPRITE_SIZE);

    // Subtle off-center lobe for organic cloud texture
    const lobe = octx.createRadialGradient(c + 16, c - 10, 2, c + 12, c - 8, c * 0.65);
    lobe.addColorStop(0, `rgba(${rgb}, 0.24)`);
    lobe.addColorStop(0.55, `rgba(${rgb}, 0.06)`);
    lobe.addColorStop(1, `rgba(${rgb}, 0)`);
    octx.fillStyle = lobe;
    octx.fillRect(0, 0, SPRITE_SIZE, SPRITE_SIZE);

    return offscreen;
  });

  const MAX_PARTICLES = 150;
  const particles = [];
  let width = 0;
  let height = 0;
  let rafId = null;
  let lastTime = 0;
  let lastX = null;
  let lastY = null;
  let colorTick = 0;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  resize();
  window.addEventListener("resize", resize, { passive: true });

  const spawnPuff = (x, y, vx, vy, burst = false) => {
    if (particles.length >= MAX_PARTICLES) {
      particles.shift();
    }

    const angle = Math.random() * Math.PI * 2;
    const speed = burst ? 0.6 + Math.random() * 1.4 : 0.12 + Math.random() * 0.4;
    const baseSize = burst ? 26 + Math.random() * 24 : 20 + Math.random() * 22;

    colorTick += 1;
    const spriteIndex = Math.floor((colorTick * 0.35 + Math.random() * 0.9) % sprites.length);

    particles.push({
      x: x + (Math.random() - 0.5) * (burst ? 8 : 6),
      y: y + (Math.random() - 0.5) * (burst ? 8 : 6),
      vx: vx * 0.12 + Math.cos(angle) * speed,
      vy: vy * 0.12 + Math.sin(angle) * speed - (burst ? 0.25 : 0.38),
      size: baseSize,
      grow: burst ? 52 + Math.random() * 38 : 42 + Math.random() * 36,
      rotation: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.9,
      life: 0,
      maxLife: burst ? 0.75 + Math.random() * 0.45 : 0.65 + Math.random() * 0.55,
      alpha: burst ? 0.42 : 0.26 + Math.random() * 0.12,
      wobblePhase: Math.random() * Math.PI * 2,
      wobbleSpeed: 2.2 + Math.random() * 2.1,
      sprite: sprites[spriteIndex]
    });
  };

  const renderFrame = (timestamp) => {
    if (!lastTime) lastTime = timestamp;
    const dt = Math.min((timestamp - lastTime) / 1000, 0.05);
    lastTime = timestamp;

    ctx.clearRect(0, 0, width, height);

    for (let i = particles.length - 1; i >= 0; i -= 1) {
      const p = particles[i];
      p.life += dt;

      if (p.life >= p.maxLife) {
        particles.splice(i, 1);
        continue;
      }

      const t = p.life / p.maxLife;
      // Gentle swirling vapor motion + soft drag
      p.wobblePhase += p.wobbleSpeed * dt;
      p.x += (p.vx + Math.sin(p.wobblePhase) * 0.32) * (dt * 60);
      p.y += (p.vy + Math.cos(p.wobblePhase * 0.8) * 0.18) * (dt * 60);
      p.vx *= 0.965;
      p.vy *= 0.965;
      p.rotation += p.spin * dt;

      // Smooth fade-in then long feathery dissolve
      const fadeIn = Math.min(t / 0.16, 1);
      const fadeOut = Math.pow(1 - t, 1.85);
      const drawAlpha = p.alpha * fadeIn * fadeOut;
      const drawSize = p.size + p.grow * (1 - Math.pow(1 - t, 2));

      ctx.save();
      ctx.globalAlpha = drawAlpha;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.drawImage(p.sprite, -drawSize / 2, -drawSize / 2, drawSize, drawSize);
      ctx.restore();
    }

    if (particles.length > 0) {
      rafId = requestAnimationFrame(renderFrame);
    } else {
      rafId = null;
      lastTime = 0;
    }
  };

  const ensureLoop = () => {
    if (rafId === null) {
      lastTime = 0;
      rafId = requestAnimationFrame(renderFrame);
    }
  };

  document.addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType && event.pointerType !== "mouse" && event.pointerType !== "pen") {
        return;
      }

      const x = event.clientX;
      const y = event.clientY;

      if (lastX === null || lastY === null) {
        lastX = x;
        lastY = y;
        spawnPuff(x, y, 0, 0);
        ensureLoop();
        return;
      }

      const dx = x - lastX;
      const dy = y - lastY;
      const dist = Math.hypot(dx, dy);

      if (dist >= 4) {
        const steps = Math.min(Math.floor(dist / 10) + 1, 5);
        for (let s = 1; s <= steps; s += 1) {
          const ratio = s / steps;
          spawnPuff(lastX + dx * ratio, lastY + dy * ratio, dx / steps, dy / steps);
        }
        lastX = x;
        lastY = y;
        ensureLoop();
      }
    },
    { passive: true }
  );

  document.addEventListener(
    "pointerdown",
    (event) => {
      if (event.pointerType && event.pointerType !== "mouse" && event.pointerType !== "pen") {
        return;
      }
      for (let i = 0; i < 6; i += 1) {
        spawnPuff(event.clientX, event.clientY, 0, 0, true);
      }
      ensureLoop();
    },
    { passive: true }
  );

  document.addEventListener("pointerleave", () => {
    lastX = null;
    lastY = null;
  });

  window.addEventListener("blur", () => {
    lastX = null;
    lastY = null;
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      particles.length = 0;
      ctx.clearRect(0, 0, width, height);
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      lastX = null;
      lastY = null;
    }
  });
}

function initDelegatedClicks() {
  document.addEventListener("click", (event) => {
    const copyBtn = event.target.closest?.("[data-copy]");
    if (copyBtn) {
      copyToClipboard(copyBtn.dataset.copy, copyBtn.dataset.copyLabel || "Copied to clipboard.");
      return;
    }

    const socialPlaceholder = event.target.closest?.("[data-placeholder-social]");
    if (socialPlaceholder) {
      const name = socialPlaceholder.dataset.placeholderSocial;
      showToast(`${name} link placeholder — add your ${name} URL inside script.js (portfolioData.socialLinks).`);
    }
  });
}

function initContactForm() {
  const form = document.getElementById("contactForm");
  const statusBox = document.getElementById("formStatus");
  if (!form || !statusBox) return;

  const fields = {
    name: { input: document.getElementById("senderName"), error: document.getElementById("errorName") },
    email: { input: document.getElementById("senderEmail"), error: document.getElementById("errorEmail") },
    subject: { input: document.getElementById("senderSubject"), error: document.getElementById("errorSubject") },
    message: { input: document.getElementById("senderMessage"), error: document.getElementById("errorMessage") }
  };

  const clearErrors = () => {
    Object.values(fields).forEach(({ input, error }) => {
      input?.classList.remove("is-invalid");
      if (error) error.textContent = "";
    });
  };

  const setFieldError = (fieldKey, message) => {
    const field = fields[fieldKey];
    if (!field) return;
    field.input?.classList.add("is-invalid");
    if (field.error) field.error.textContent = message;
  };

  form.addEventListener("reset", () => {
    clearErrors();
    statusBox.classList.remove("is-visible");
    statusBox.innerHTML = "";
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    clearErrors();

    const values = {
      name: fields.name.input.value.trim(),
      email: fields.email.input.value.trim(),
      subject: fields.subject.input.value.trim(),
      message: fields.message.input.value.trim()
    };

    let hasError = false;
    if (values.name.length < 2) {
      setFieldError("name", "Please enter your name.");
      hasError = true;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      setFieldError("email", "Please enter a valid email address.");
      hasError = true;
    }
    if (values.subject.length < 3) {
      setFieldError("subject", "Please enter a brief subject.");
      hasError = true;
    }
    if (values.message.length < 10) {
      setFieldError("message", "Please enter a message of at least 10 characters.");
      hasError = true;
    }

    if (hasError) {
      statusBox.classList.remove("is-visible");
      return;
    }

    const endpoint = portfolioData.contact.formEndpoint;

    // If a real backend endpoint is configured later, submit to it
    if (isValidUrl(endpoint)) {
      const submitBtn = document.getElementById("formSubmitBtn");
      if (submitBtn) submitBtn.disabled = true;

      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(values)
        });

        if (!response.ok) throw new Error("Request failed");

        statusBox.innerHTML = `<strong>Message sent successfully.</strong> Thank you for reaching out!`;
        statusBox.classList.add("is-visible");
        form.reset();
        showToast("Message sent.");
      } catch {
        statusBox.innerHTML = `<strong>Could not send message.</strong> Please try again or email directly at ${escapeHtml(portfolioData.contact.email)}.`;
        statusBox.classList.add("is-visible");
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
      return;
    }

    // Honest static fallback — never pretend a message was delivered
    const composedBody = `From: ${values.name} (${values.email})\n\n${values.message}`;
    const mailtoHref = `mailto:${portfolioData.contact.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(composedBody)}`;

    statusBox.innerHTML = `
      <div>
        <strong>No form backend is configured yet — your message has not been sent.</strong>
        You can send this exact message using your email client or copy it below.
      </div>
      <div class="form-status-actions">
        <a href="${escapeHtml(mailtoHref)}" class="btn btn-primary">
          ${ICONS.mail}
          <span>Open in Email App</span>
        </a>
        <button type="button" class="btn btn-secondary" id="copyPreparedMsgBtn">
          ${ICONS.copy}
          <span>Copy Message</span>
        </button>
      </div>
    `;
    statusBox.classList.add("is-visible");

    document.getElementById("copyPreparedMsgBtn")?.addEventListener("click", () => {
      copyToClipboard(
        `To: ${portfolioData.contact.email}\nSubject: ${values.subject}\n\n${composedBody}`,
        "Prepared message copied to clipboard."
      );
    });

    showToast("Message prepared — no backend connected yet.");
  });
}

/* ==========================================================================
   Bootstrap Application
   ========================================================================== */
function initPortfolio() {
  renderNavigation();
  renderHero();
  renderAbout();
  renderSkills();
  renderProjects();
  renderEducation();
  renderCertifications();
  renderAchievements();
  renderContact();
  renderFooter();

  initProfileImageFallbacks();
  initNavigation();
  initTypingEffect();
  initScrollReveal();
  initAchievementCounter();
  initBackToTop();
  initPointerEffects();
  initSmokyCursor();
  initDelegatedClicks();
  initContactForm();
  initPageLoader();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initPortfolio);
} else {
  initPortfolio();
}
