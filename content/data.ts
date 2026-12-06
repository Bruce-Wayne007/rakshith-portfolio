export interface HeroStat {
  label: string;
  value: string;
  note?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  status?: "shipped" | "in-progress";
  /** Set to false to keep a project hidden until you are ready to publish it. */
  enabled?: boolean;
  problem: string;
  whatIBuilt: string;
  techStack: string[];
  result: string;
  liveUrl: string;
  githubUrl: string;
}

export interface TimelineEntry {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialUrl: string;
  note: string;
}

export interface EventItem {
  id: string;
  title: string;
  role: string;
  date: string;
  summary: string;
  imageSrc: string;
  imageAlt: string;
  caption: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface PortfolioData {
  meta: {
    siteTitle: string;
    description: string;
    siteUrl: string;
    ogTitle: string;
    ogSubtitle: string;
  };
  nav: {
    brand: string;
    availabilityLabel: string;
    items: Array<{
      number: string;
      label: string;
      href: string;
    }>;
  };
  hero: {
    eyebrow: string;
    name: string;
    pitch: string;
    portrait: {
      src: string;
      alt: string;
      width: number;
      height: number;
    };
    primaryCta: {
      label: string;
      href: string;
    };
    secondaryCta: {
      label: string;
      href: string;
    };
    stats: HeroStat[];
  };
  builds: {
    sectionNumber: string;
    title: string;
    subtitle: string;
    projects: ProjectItem[];
  };
  learning: {
    sectionNumber: string;
    title: string;
    subtitle: string;
    internships: TimelineEntry[];
    certifications: CertificationItem[];
  };
  events: {
    sectionNumber: string;
    title: string;
    subtitle: string;
    items: EventItem[];
  };
  about: {
    sectionNumber: string;
    title: string;
    subtitle: string;
    story: string[];
    lookingFor: string;
    skills: SkillGroup[];
  };
  contact: {
    sectionNumber: string;
    title: string;
    subtitle: string;
    availabilityNote: string;
    email: string;
    linkedinUrl: string;
    linkedinLabel: string;
    githubUrl: string;
    githubLabel: string;
    location: string;
  };
  footer: {
    year: string;
    copyrightName: string;
    note: string;
  };
}

export const portfolioData: PortfolioData = {
  meta: {
    siteTitle: "A. J. Rakshith Kumar — Data Science & ML Portfolio",
    description:
      "Portfolio of A. J. Rakshith Kumar, a Data Science & ML student seeking internships and real-time projects.",
    siteUrl: "https://example.vercel.app", // [TODO] Replace with your deployed Vercel URL
    ogTitle: "A. J. RAKSHITH KUMAR",
    ogSubtitle: "Data Science & ML Student · Internships & Real-Time Projects",
  },

  nav: {
    brand: "AJRK",
    availabilityLabel: "Open to ML / DS Internships",
    items: [
      { number: "01", label: "Hero", href: "#hero" },
      { number: "02", label: "Builds", href: "#builds" },
      { number: "03", label: "Internship", href: "#learning" },
      { number: "04", label: "Events", href: "#events" },
      { number: "05", label: "About", href: "#about" },
      { number: "06", label: "Contact", href: "#contact" },
    ],
  },

  hero: {
    eyebrow: "01 / DATA SCIENCE & MACHINE LEARNING STUDENT",
    name: "A. J. Rakshith Kumar",
    pitch:
      "Data science and machine learning student building practical models and real-time systems—looking for internships and hands-on engineering work.",
    portrait: {
      src: "/images/profile.jpg",
      alt: "Portrait of A. J. Rakshith Kumar",
      width: 1367,
      height: 1538,
    },
    primaryCta: {
      label: "See my work",
      href: "#builds",
    },
    secondaryCta: {
      label: "Contact",
      href: "#contact",
    },
    stats: [
      {
        label: "Internship",
        value: "IDEAS-TIH",
        note: "ISI Kolkata · Data Science",
      },
      {
        label: "Featured Builds",
        value: "03",
        note: "RedLine · AirSense · DBMS HMS",
      },
      {
        label: "Degree",
        value: "B.Tech CSE",
        note: "Class of 2029",
      },
    ],
  },

  builds: {
    sectionNumber: "02",
    title: "Builds",
    subtitle:
      "Selected engineering and data projects. Replace [TODO] fields in /content/data.ts with your exact stack, metrics, and links.",
    projects: [
      {
        id: "redline",
        title: "RedLine",
        status: "shipped",
        enabled: true,
        problem:
          "Indian city bus timings are unreliable and buses are often too crowded to board, leaving commuters with no way to check delay or occupancy before leaving.",
        whatIBuilt:
          "A Hyderabad bus delay and crowd predictor using real TGSRTC GTFS routes, Open-Meteo weather, SQLite warehouse, LightGBM regression + crowd classification, SHAP plain-English explanations, FastAPI endpoints, and a Leaflet/Plotly dashboard with commuter reporting.",
        techStack: [
          "Python",
          "FastAPI",
          "LightGBM",
          "SHAP",
          "SQLite",
          "HTML / CSS / JS",
          "Leaflet",
          "Plotly.js",
        ],
        result:
          "LightGBM reached 2.86 min MAE on delay (vs 3.04 min linear baseline) and 89.3% crowd accuracy across 447,468 chronological test rows (simulated delay/crowd logs on real GTFS & weather data).",
        liveUrl: "https://red-line-eoka-eight.vercel.app/",
        githubUrl: "https://github.com/Bruce-Wayne007/RedLine",
      },
      {
        id: "airsense",
        title: "AirSense",
        status: "shipped",
        enabled: true,
        problem:
          "[TODO: Describe the air-quality / sensing problem AirSense addresses.]",
        whatIBuilt:
          "[TODO: Describe the AirSense workflow, forecasting/monitoring logic, and interface.]",
        techStack: ["[TODO: Python / ML]", "[TODO: Data Source / API]", "[TODO: Visualization]"],
        result: "[TODO: Add one verified outcome or metric for AirSense.]",
        liveUrl: "", // [TODO] Add live deployment URL
        githubUrl: "", // [TODO] Add GitHub repo URL
      },
      {
        id: "dbms-hotel-management",
        title: "DBMS Hotel Management System",
        status: "shipped",
        enabled: true,
        problem:
          "[TODO: Describe the operational/booking/schema problem this DBMS project solves.]",
        whatIBuilt:
          "[TODO: Describe the relational schema, queries/transactions, and user interface you built.]",
        techStack: ["[TODO: SQL / RDBMS]", "[TODO: Backend]", "[TODO: Frontend]"],
        result: "[TODO: Add one verified outcome, e.g., normalized tables, query scope, or demo status.]",
        liveUrl: "", // [TODO] Add live deployment URL (or leave empty if local-only)
        githubUrl: "", // [TODO] Add GitHub repo URL
      },
      {
        id: "shadow-rival",
        title: "Shadow Rival (in progress)",
        status: "in-progress",
        // Flip `enabled` to `true` when you are ready to display Shadow Rival on your portfolio.
        enabled: false,
        problem: "[TODO: Problem statement for Shadow Rival.]",
        whatIBuilt: "[TODO: What you are currently building.]",
        techStack: ["[TODO: Tech 1]", "[TODO: Tech 2]"],
        result: "[TODO: Current milestone or early benchmark.]",
        liveUrl: "",
        githubUrl: "",
      },
    ],
  },

  learning: {
    sectionNumber: "03",
    title: "Internship & Learning",
    subtitle:
      "Applied data science training and focused certifications.",
    internships: [
      {
        id: "ideas-tih",
        role: "Data Science Intern",
        organization: "IDEAS-TIH (ISI Kolkata)",
        period: "[TODO: Month Year – Month Year]",
        location: "[TODO: Kolkata / Remote]",
        summary:
          "[TODO: One-sentence summary of your internship scope at IDEAS-TIH, Indian Statistical Institute Kolkata.]",
        highlights: [
          "[TODO: Dataset, preprocessing, or exploratory analysis task you completed.]",
          "[TODO: Model, evaluation, or deliverable you contributed to.]",
          "[TODO: Key takeaway or engineering habit learned during the internship.]",
        ],
      },
    ],
    certifications: [
      {
        id: "hp-life",
        title: "HP LIFE Certification",
        issuer: "HP LIFE",
        date: "[TODO: Month Year]",
        credentialUrl: "", // [TODO] Add certificate verification URL
        note: "[TODO: Add exact HP LIFE course name and one-line summary.]",
      },
      {
        id: "freedom-with-ai",
        title: "Freedom with AI Masterclass",
        issuer: "Freedom with AI",
        date: "[TODO: Month Year]",
        credentialUrl: "", // [TODO] Add certificate URL if available
        note: "[TODO: Add key AI workflow or prompting topics covered.]",
      },
    ],
  },

  events: {
    sectionNumber: "04",
    title: "Events & Teamwork",
    subtitle:
      "Competitions, workshops, and collaborative builds outside the classroom.",
    items: [
      {
        id: "google-prompt-wars",
        title: "Google Prompt Wars",
        role: "[TODO: Participant / Team Member]",
        date: "[TODO: Month Year]",
        summary:
          "[TODO: Describe what your team tackled at Google Prompt Wars and how you collaborated under time constraints.]",
        imageSrc: "/images/event-google-prompt-wars.svg",
        imageAlt:
          "Placeholder graphic for Google Prompt Wars event photo — replace with actual event photo",
        caption: "[TODO: Replace /public/images/event-google-prompt-wars.svg with your event photo and caption.]",
      },
      {
        id: "teamwork-activity-2",
        title: "[TODO: Add Another Event or Team Activity]",
        role: "[TODO: Your Role]",
        date: "[TODO: Month Year]",
        summary:
          "[TODO: Describe another hackathon, student club activity, or team project here.]",
        imageSrc: "/images/event-teamwork-placeholder.svg",
        imageAlt:
          "Placeholder graphic for teamwork and event activity photo — replace with actual photo",
        caption: "[TODO: Replace /public/images/event-teamwork-placeholder.svg with your real photo.]",
      },
    ],
  },

  about: {
    sectionNumber: "05",
    title: "About",
    subtitle: "Background, focus, and core technical toolkit.",
    story: [
      "I am A. J. Rakshith Kumar, a data science and machine learning student interested in turning messy data into clear, working software.",
      "[TODO: Add 2–3 sentences about your academic path, why you got into ML/data science, and how you approach building projects.]",
    ],
    lookingFor:
      "Currently looking for Data Science / Machine Learning internships and real-time project collaborations.",
    skills: [
      {
        category: "Data Science & ML",
        items: [
          "[TODO: Python]",
          "[TODO: Pandas / NumPy]",
          "[TODO: Scikit-learn]",
          "[TODO: Model Evaluation]",
        ],
      },
      {
        category: "Data & Databases",
        items: [
          "[TODO: SQL]",
          "[TODO: Relational Schema Design]",
          "[TODO: Data Cleaning & EDA]",
        ],
      },
      {
        category: "Web & Tooling",
        items: [
          "[TODO: Git & GitHub]",
          "[TODO: Next.js / TypeScript]",
          "[TODO: Linux / CLI]",
        ],
      },
    ],
  },

  contact: {
    sectionNumber: "06",
    title: "Contact",
    subtitle:
      "Best way to reach me for internship roles, real-time ML projects, or collaborations.",
    availabilityNote:
      "[TODO: Add preferred start date, location preference (remote / hybrid / city), or response time.]",
    email: "[TODO: your.email@example.com]",
    linkedinUrl: "", // [TODO] e.g. "https://www.linkedin.com/in/your-handle"
    linkedinLabel: "[TODO: linkedin.com/in/your-handle]",
    githubUrl: "", // [TODO] e.g. "https://github.com/your-handle"
    githubLabel: "[TODO: github.com/your-handle]",
    location: "[TODO: City, India]",
  },

  footer: {
    year: "2026",
    copyrightName: "A. J. Rakshith Kumar",
    note: "Built with Next.js, TypeScript, and Tailwind CSS. Edit all text in /content/data.ts.",
  },
};
