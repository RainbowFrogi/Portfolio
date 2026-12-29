// ============================================================================
// PORTFOLIO DATA — Edit this file to update your portfolio content.
// ============================================================================

export interface SocialLink {
  platform: string;
  url: string;
}

export interface IntroData {
  name: string;
  title: string;
  bio: string;
  resumeUrl?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  contribution?: string;
  architecture?: [string, string][];
  mediaAlt?: string;
  media: string;
  mediaType: "video" | "gif" | "image";
  category: "featured-game" | "game-jam" | "miscellaneous";
  techStack: string[];
  duration?: string;
  liveUrl?: string;
  githubUrl?: string;
  itchUrl?: string;
}

export interface TimelineEntry {
  id: string;
  date: string;
  title: string;
  organization: string;
  location?: string;
  description: string;
}

export interface ContactInfo {
  email: string;
  location: string;
}

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------

export const socialLinks: SocialLink[] = [
  {
    platform: "GitHub",
    url: "https://github.com/RainbowFrogi",
  },
  {
    platform: "LinkedIn",
    url: "https://www.linkedin.com/in/anton-iljina",
  },
];

export const introData: IntroData = {
  name: "Anton Iljina",
  title: "Software & Game Developer",
  bio: "I'm a software and game developer studying IT engineering at Metropolia in Helsinki. I build games in Unity and C# and web applications with Python, SQL and JavaScript.",
  resumeUrl: "/CV_Anton_Iljina.pdf",
};

export const projects: Project[] = [
  {
    id: "featured-game-5",
    title: "OVERGROWN - 2026",
    description:
      "As Code Lead / Producer, I learned to turn the team's creative goals into clear priorities for programmers and artists. I coordinated code reviews and integration, and learned to explain technical trade-offs so we could decide together what to keep, simplify, or cut.",
    media: "/projects/garden-game.mp4",
    liveUrl: "https://rainbowfrogfin.itch.io/garden-game",
    mediaType: "video",
    category: "featured-game",
    techStack: ["Unity", "C#"],
  },
  {
    id: "guess-the-date",
    title: "Guess The Date",
    description:
      "Our four-person team at Metropolia built a browser game around historical photos. Players pick a country on a Leaflet map and use a slider to guess the year.",
    contribution:
      "I added the story behind each photo to the results. I updated the SQL setup script and query, extended the Python API to return the description, and wrote the JavaScript that reveals it beside the map after a guess. I also revised the scoring feedback to show how many years early or late the player was.",
    architecture: [
      ["JavaScript · Leaflet", "Send the photo ID, selected country and year."],
      ["Python · Flask", "Handle the guess and calculate the score."],
      ["MySQL", "Look up the correct country and year by photo ID."],
    ],
    media: "/projects/guess-the-date.webp",
    mediaAlt: "Guess The Date with the United States selected on the map and the year slider set to 2016",
    mediaType: "image",
    category: "featured-game",
    techStack: ["Python", "Flask", "SQL", "JavaScript", "Leaflet"],
    duration: "2 months",
    githubUrl: "https://github.com/RainbowFrogi/Date_Guesser",
  },
  {
    id: "featured-game-4",
    title: "Infinite Constellation Tower - 2026",
    description:
      "A Unity game created by a team of three coders and three artists.",
    media: "/projects/infinite-constellation-tower.mp4",
    mediaType: "video",
    category: "featured-game",
    duration: "2 months",
    techStack: ["Unity", "C#", "AI"],
    liveUrl: "https://skillzz123jj.itch.io/infinite-constellation-tower",
  },
  {
    id: "featured-game-1",
    title: "Chess Engine - 2026",
    description:
      "A C++ chess engine built from scratch. Implemented minimax with alpha-beta pruning, move ordering, and PeSTO move tables.",
    media: "/projects/chess-engine.gif",
    mediaType: "image",
    category: "featured-game",
    techStack: ["C++", "Algorithms", "Optimization", "Data Structures"],
    duration: "2 months",
    githubUrl: "https://github.com/skillzz123jj/Chessbot",
  },
  {
    id: "featured-game-3",
    title: "Tap Matchers - 2022",
    description:
      "A Candy Crush-style game where you tap matching sections of the same color. Made as a proof-of-skill project for Rovio Entertainment.",
    media: "/projects/tap-matchers.mp4",
    mediaType: "video",
    category: "featured-game",
    techStack: ["C#", "Unity", "Algorithms"],
    duration: "1 week",
    githubUrl: "https://github.com/RainbowFrogi/TapMatchersGame",
  },
  {
    id: "game-jam-1",
    title: "Spellsinger - 2025",
    description:
      "A writing game where you battle Kalevala-style monsters by crafting poems that damage your enemies.",
    media: "/projects/spellsinger.png",
    mediaType: "image",
    category: "game-jam",
    duration: "48-hour game jam",
    techStack: ["Unity", "C#"],
    githubUrl: "https://github.com/Aaroh4/FGJ2025",
    itchUrl: "https://rainbowfrogfin.itch.io/spellsinger"
  },
  {
    id: "game-jam-2",
    title: "Esa's Great Escape - 2025",
    description:
      "A side-scrolling, fast-paced puzzle game where Esa's space station has exploded, and he must collect the missing parts to make his way back to Earth.",
    media: "/projects/EsasGreatEscape.gif",
    mediaType: "gif",
    category: "game-jam",
    duration: "48-hour game jam",
    techStack: ["Unity", "C#", "Git"],
    githubUrl: "https://github.com/skillzz123jj/Spaceship-Game-Jam",
    itchUrl: "https://igor-vossotski.itch.io/esas-great-escape",
  },
  {
    id: "game-jam-3",
    title: "Masks Please - 2026",
    description:
      "A Papers, Please-style game where each day starts with new rules for which masks to allow or turn away. The game grows more difficult over time as pressure increases and rules become more complex.",
    media: "/projects/masks-please.gif",
    mediaType: "gif",
    category: "game-jam",
    duration: "48-hour game jam",
    techStack: ["Unity", "C#", "AI"],
    githubUrl: "https://github.com/RainbowFrogi/MaskBouncer",
    liveUrl: "https://rainbowfrogfin.itch.io/masks-please",
  },
  {
    id: "miscellaneous-1",
    title: "HRV(Heart Rate Variability) Monitor - 2025",
    description:
      "A Python application that connects to a heart rate monitor and visualizes heart rate variability in real time. It uses a Raspberry Pi Pico and a heart rate sensor to collect data, which is then processed and visualized using either Kubios Cloud or local calculations.",
    media: "/projects/hrv-monitor.jpg",
    mediaType: "image",
    category: "miscellaneous",
    techStack: ["MicroPython", "Sensor Integration", "Kubios", "Raspberry Pi"],
    githubUrl: "https://github.com/RainbowFrogi/HRV_Monitor_project",
  },
];

export const skills: string[] = [
  "C#",
  "C++",
  "Unity",
  "Python",
  "Lua",
  "JavaScript",
  "HTML / CSS",
  "SQL",
  "Git",
  "Blender",
  "DirectX",
  "3D Modeling",
  "Linux",
  "Jira",
];

export const experience: TimelineEntry[] = [
  {
    id: "playstation",
    date: "Summer 2026",
    title: "Development Lead · PlayStation couch co-op game",
    organization: "Metropolia UAS · Paid project",
    description:
      "As team lead and lead programmer, I built the local multiplayer input and game state systems in Unity and C#. I separated those systems so teammates could develop features in parallel, clarified who owned each system and introduced AI agents to help check integrations.",
  },
  {
    id: "exp-1",
    date: "2023 — Present",
    title: "Demo Corner Lead (Volunteer)",
    organization: "IGDA Finland · Helsinki chapter",
    location: "Helsinki, Finland",
    description:
      "I lead Demo Corner at IGDA Helsinki’s monthly meetups, where developers show their games to hundreds of players. I review applications with the organising team, help select the demos, and coordinate setup and event logistics with exhibitors.",
  },  
  {
    id: "exp-2",
    date: "Jul 2023 — Mar 2024",
    title: "Research Assistant",
    organization: "Finnish Defence Forces - Naval Academy",
    location: "Finland",
    description:
      "During my military service, I worked on Monte Carlo simulation tools with a Python front end and a Lua API.",
  },
  {
    id: "exp-3",
    date: "Jan 2023 — May 2023",
    title: "Angry Birds Friends Developer Intern",
    organization: "Rovio Entertainment — Angry Birds Friends Team",
    location: "Espoo, Finland",
    description:
      "Contributed to the live-ops development of Angry Birds Friends. Fixed bugs and implemented new UX solutions within a large multilingual team.",
  },
  {
    id: "exp-4",
    date: "Jan 2021 — Mar 2021",
    title: "Technical Support Engineer Intern",
    organization: "Gigantti Forum",
    location: "Helsinki, Finland",
    description:
      "Provided technical support to customers, troubleshooting hardware and software issues.",
  },
];

export const education: TimelineEntry[] = [
  {
    id: "edu-1",
    date: "2024 — Present",
    title: "B.Eng. Information Technology",
    organization: "Metropolia University of Applied Sciences",
    location: "Helsinki, Finland",
    description:
      "Majoring in Video Game Development. Studying game design, engine programming, and interactive systems.",
  },
  {
    id: "edu-2",
    date: "2020 — 2023",
    title: "Vocational Qualification in ICT — Game Development",
    organization: "Helsinki Business College",
    location: "Helsinki, Finland",
    description:
      "Three-year programme focused on game development. Learned Unity, C#, Git, and SQLite. Completed 5 game projects.",
  },
];

export const contactInfo: ContactInfo = {
  email: "anton.iljina@outlook.com",
  location: "Helsinki, Finland",
};
