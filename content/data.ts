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
  images?: Array<{
    src: string;
    alt: string;
  }>;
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
    siteUrl: "https://rakshith-portfolio-nine.vercel.app",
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
        note: "RedLine · AirSense · Shadow Rival",
      },
      {
        label: "Degree",
        value: "B.Tech CSE",
        note: "ACE Engineering College · 2025–2029",
      },
    ],
  },

  builds: {
    sectionNumber: "02",
    title: "Builds",
    subtitle:
      "Selected engineering and data projects, from data pipelines and ML models to real-time interactive systems.",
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
          "City-wide air quality numbers hide large neighbourhood differences, making it hard to tell how polluted the air will be where you actually live, work, or travel.",
        whatIBuilt:
          "A hyperlocal 48-hour CPCB AQI and PM2.5 forecaster for 8 Indian cities (72 neighbourhoods), with offline LightGBM training, exported JSON trees, SHAP top-3 drivers, Neon Postgres, a daily Vercel cron refresh, and a Leaflet map & forecast UI.",
        techStack: [
          "Next.js",
          "TypeScript",
          "Tailwind CSS",
          "Python",
          "LightGBM",
          "SHAP",
          "Neon Postgres",
          "Leaflet",
        ],
        result:
          "LightGBM achieved 2.1 MAE at +1 h (96.5% category accuracy) and 28.1 MAE at +24 h vs 30.8 persistence baseline across 72 areas (modelled estimates from Open-Meteo CAMS data).",
        liveUrl: "https://airsense-rakshh1.vercel.app",
        githubUrl: "https://github.com/Bruce-Wayne007/AirSense",
      },
      {
        id: "shadow-rival",
        title: "Shadow Rival",
        status: "shipped",
        enabled: true,
        problem:
          "Solo shadowboxing gives no feedback and no opponent, so players repeat the same habits and stop improving.",
        whatIBuilt:
          "A browser-based webcam shadowboxing arena using MediaPipe Pose, 1D Kalman smoothing, and a 9-class kinematic classifier paired with online ML models (Frequency, Markov Chain, Thompson Sampling Bandit) that adapt to your punch habits, plus a Neon Postgres leaderboard.",
        techStack: [
          "Next.js",
          "TypeScript",
          "Tailwind CSS",
          "MediaPipe Pose",
          "Markov & Bandit AI",
          "Neon Postgres",
          "Vitest",
        ],
        result:
          "Classifies 9 moves client-side at 30+ FPS with zero video uploaded; in scripted combo simulations, Markov & Thompson Bandit reach ~67–68% prediction accuracy by Round 3 vs ~22% frequency baseline.",
        liveUrl: "https://shadow-rival.vercel.app",
        githubUrl: "https://github.com/Bruce-Wayne007/shadow-rival",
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
        organization: "IDEAS-TIH, Indian Statistical Institute Kolkata",
        period: "21 Sep 2026 – 18 Oct 2026",
        location: "Online",
        summary:
          "Completed the 4-Week Autumn Internship Programme in Data Science 2026 at IDEAS-TIH, ISI Kolkata, mentored by Dr. Chandan Biswas. Rated Excellent with 96/100.",
        highlights: [
          "Two weeks of training covering Python for data science, statistics, machine learning fundamentals, and an introduction to LLMs and agentic AI.",
          "Individually completed two weeks of project work on E-Commerce Customer Conversion Analytics, covering data collection, analysis, coding, and report writing.",
          "About 60 hours in total. Project assessment: 96 out of 100 (Excellent). Certificate issued 29 Oct 2026.",
        ],
      },
    ],
    certifications: [
      {
        id: "hp-life",
        title: "HP LIFE: Data Science & Analytics",
        issuer: "HP LIFE",
        date: "June 2025",
        credentialUrl: "", // TODO: add certificate verification URL
        note: "Certification in data science and analytics fundamentals.",
      },
      {
        id: "freedom-with-ai",
        title: "Freedom with AI Masterclass",
        issuer: "Freedom with AI",
        date: "May 2025",
        credentialUrl: "", // TODO: add certificate URL if available
        note: "Masterclass on practical AI workflows and tools.",
      },
    ],
  },

  events: {
    sectionNumber: "04",
    title: "Events & Teamwork",
    subtitle:
      "Competitions, tech fests, and large-scale events where I supported operations and teams.",
    items: [
      {
        id: "creators-growth-3",
        title: "Creators Growth 3.0",
        role: "POC of Crowd Management",
        date: "13 Dec 2026",
        summary:
          "Served as Point of Contact (POC) for Crowd Management at Creators Growth 3.0 in Hyderabad, a large regional creator and entrepreneurship summit bringing together hundreds of creators, speakers, and founders for sessions and networking.",
        imageSrc: "/images/event-creators-growth.jpg",
        imageAlt:
          "Organizing team on stage at Creators Growth 3.0 in Hyderabad",
        caption: "POC of Crowd Management at Creators Growth 3.0, Hyderabad.",
      },
      {
        id: "google-prompt-wars",
        title: "Google Prompt Wars",
        role: "Volunteer · Social Media, Tech Support & Design",
        date: "4 Dec 2026",
        summary:
          "Helped run Google Prompt Wars (PromptWars × InTheLoop) at ACE Engineering College: promoted the event through Instagram reels, supported the technical team on the event day, and designed posters.",
        imageSrc: "/images/event-google-prompt-wars-1.jpg",
        imageAlt:
          "Organizing team on stage at Google Hackathon PromptWars x InTheLoop, ACE Engineering College",
        images: [
          {
            src: "/images/event-google-prompt-wars-1.jpg",
            alt: "Organizing team on stage at Google Hackathon PromptWars x InTheLoop, ACE Engineering College",
          },
          {
            src: "/images/event-google-prompt-wars-2.jpg",
            alt: "Participants and organizers group photo at Google Hackathon PromptWars x InTheLoop, ACE Engineering College",
          },
        ],
        caption: "Volunteering at Google Prompt Wars (PromptWars × InTheLoop), ACE Engineering College.",
      },
      {
        id: "innovantage-26",
        title: "INNOVANTAGE'26",
        role: "Technical Support Team",
        date: "12–14 Oct 2025",
        summary:
          "Part of the technical support team across the three-day INNOVANTAGE'26 tech event at ACE Engineering College, handling technical setups and smooth on-ground operations during sessions.",
        imageSrc: "/images/event-innovantage-day1.jpg",
        imageAlt:
          "Technical support and organizing team on Day 1 of INNOVANTAGE'26 at ACE Engineering College",
        images: [
          {
            src: "/images/event-innovantage-day1.jpg",
            alt: "Day 1 organizing team photo at INNOVANTAGE'26, ACE Engineering College",
          },
          {
            src: "/images/event-innovantage-day2.jpg",
            alt: "Day 2 stage group photo at INNOVANTAGE'26, ACE Engineering College",
          },
          {
            src: "/images/event-innovantage-day3.jpg",
            alt: "Day 3 closing group photo at INNOVANTAGE'26, ACE Engineering College",
          },
        ],
        caption: "Technical Support Team at INNOVANTAGE'26, ACE Engineering College.",
      },
    ],
  },

  about: {
    sectionNumber: "05",
    title: "About",
    subtitle: "Background, focus, and core technical toolkit.",
    story: [
      "I am A. J. Rakshith Kumar, a data science and machine learning student interested in turning messy data into clear, working software.",
      "I am a B.Tech CSE student (2025–2029) at ACE Engineering College, Hyderabad. I learn by building end to end, from raw data and a database to a trained model and a deployed dashboard, as in RedLine, AirSense, and Shadow Rival.",
    ],
    lookingFor:
      "Currently looking for Data Science / Machine Learning internships and real-time project collaborations.",
    // Only list skills you can discuss confidently in an interview. Add or remove as needed.
    skills: [
      {
        category: "Data Science & ML",
        items: [
          "Python",
          "LightGBM",
          "SHAP explainability",
          "Model evaluation (MAE, accuracy, baselines)",
        ],
      },
      {
        category: "Data & Databases",
        items: [
          "SQL",
          "SQLite & Neon Postgres",
          "Relational schema design",
          "Data cleaning & EDA",
        ],
      },
      {
        category: "Web & Tooling",
        items: [
          "Git & GitHub",
          "FastAPI",
          "Next.js / TypeScript",
          "Leaflet & Plotly dashboards",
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
      "Looking for ML / data science internships and real-time projects. Email is the fastest way to reach me.",
    email: "rakshithsom978@gmail.com",
    linkedinUrl: "https://www.linkedin.com/in/rakshith-kumar-536a84382/",
    linkedinLabel: "linkedin.com/in/rakshith-kumar-536a84382",
    githubUrl: "https://github.com/Bruce-Wayne007",
    githubLabel: "github.com/Bruce-Wayne007",
    location: "Hyderabad, India",
  },

  footer: {
    year: "2026",
    copyrightName: "A. J. Rakshith Kumar",
    note: "Built with Next.js, TypeScript, and Tailwind CSS.",
  },
};