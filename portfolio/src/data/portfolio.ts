export type TowerLevelId =
  | "roots"
  | "badminton"
  | "work"
  | "how-i-think"
  | "who-i-am"
  | "say-hi";

export type DeckMood = "energy" | "peace";

export interface TowerLevel {
  id: TowerLevelId;
  navLabel: string;
  title: string;
  meters: number;
  meterLabel: string;
}

export interface PhotoFrame {
  id: string;
  /** Drop an image into portfolio/public/ and set e.g. "/badminton-1.jpg" */
  url: string | null;
  alt: string;
  caption?: string;
}

export interface WorkCardItem {
  id: string;
  title: string;
  summary: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  context: string;
  role: string;
  description: string;
  highlights: string[];
  details: string[];
  /** Optional external link when ready */
  href: string | null;
  linkLabel: string;
  /** Set to true once ready to show on the site */
  published: boolean;
}

export interface QuietActivity {
  id: "hiking" | "cooking" | "gym" | "music" | "ai";
  label: string;
}

export const TOWER_LEVELS: TowerLevel[] = [
  {
    id: "roots",
    navLabel: "Roots",
    title: "Roots",
    meters: 0,
    meterLabel: "0m",
  },
  {
    id: "badminton",
    navLabel: "Badminton",
    title: "Badminton",
    meters: 100,
    meterLabel: "100m",
  },
  {
    id: "work",
    navLabel: "Work",
    title: "Work so far",
    meters: 200,
    meterLabel: "200m",
  },
  {
    id: "how-i-think",
    navLabel: "How I Think",
    title: "How I think",
    meters: 342,
    meterLabel: "342m",
  },
  {
    id: "who-i-am",
    navLabel: "Who I Am",
    title: "Who I am",
    meters: 447,
    meterLabel: "447m",
  },
  {
    id: "say-hi",
    navLabel: "Say Hi",
    title: "Say hi",
    meters: 553,
    meterLabel: "553m",
  },
];

export const portfolioData = {
  site: {
    name: "Daniel Li",
    title: "Daniel Li | 0m to 553m",
    description:
      "Hi, I'm Daniel. From Guangzhou to Toronto, take a ride up the CN Tower to get to know me.",
  },

  roots: {
    headline: "Hi, I'm Daniel.",
    copy: "My roots are in Guangzhou, China. Today, Toronto is home. I speak English, Mandarin, Cantonese and Hakka, which means more people to talk to and more stories to hear.",
    languages: ["English", "Mandarin", "Cantonese", "Hakka"],
    ctaLabel: "Going up",
    /** Optional portrait photo in portfolio/public/. Leave null to hide. */
    photoUrl: null as string | null,
    photoAlt: "Daniel Li",
  },

  badminton: {
    heading: "Badminton",
    lead: "I picked up a racket at 8 years old and never really put it down.",
    body: "I competed for Team Canada at the Jr. Pan American Games from 2017 to 2023 and won gold at the 2023 Ontario Winter Games. These days I captain TMU's varsity team and still coach on weekends.",
    highlights: [
      "Team Canada, 2017 to 2023",
      "Ontario Winter Games Gold, 2023",
      "TMU Varsity Captain",
      "Weekend Coach",
    ],
    /**
     * Swap in up to 3 photos from portfolio/public/ (e.g. "/badminton-1.jpg").
     * Any frame with url: null stays hidden.
     */
    photos: [
      {
        id: "badminton-1",
        url: null,
        alt: "Daniel playing badminton",
        caption: "On court",
      },
      {
        id: "badminton-2",
        url: null,
        alt: "Team Canada badminton",
        caption: "Team Canada",
      },
      {
        id: "badminton-3",
        url: null,
        alt: "TMU varsity badminton and coaching",
        caption: "TMU Varsity",
      },
    ] satisfies PhotoFrame[],
  },

  work: {
    heading: "Work so far",
    cards: [
      {
        id: "financial-services",
        title: "Financial services",
        summary:
          "Frontline at TD Bank, working directly with people every day and helping them sort out what they needed.",
      },
      {
        id: "sales",
        title: "Sales",
        summary:
          "Reaching out to new people, having honest conversations, and pitching partnerships and sponsorships.",
      },
      {
        id: "consulting",
        title: "Consulting",
        summary:
          "Helping teams work through data governance, compliance, and model validation.",
      },
    ] satisfies WorkCardItem[],
  },

  howIThink: {
    heading: "How I think",
    copy: "I like solving problems. I break them into smaller pieces, look at each one from different perspectives, then step back to see the big picture.",
    pieces: [
      { id: "break", label: "Break it down", note: "Split the whole into parts" },
      { id: "angles", label: "Different angles", note: "Look from every side" },
      { id: "connect", label: "Find the thread", note: "See how pieces link" },
      { id: "picture", label: "Big picture", note: "Step back and see clearly" },
    ],
    projectsHeading: "Things I've worked on",
    projects: [
      {
        id: "tmu-csa-sponsorships",
        title: "Corporate Sponsorships",
        context: "TMU Chinese Student Association",
        role: "Sponsorships & Pitching",
        description:
          "Landed 5+ sponsors from 15+ prospects with tailored pitch decks to fund large student events.",
        highlights: ["5+ sponsors", "15+ prospects", "Tailored pitch decks"],
        details: [
          "Built a targeted list of 15+ prospects across local Toronto businesses and brands.",
          "Put together custom pitch decks tailored to what each sponsor cared about.",
          "Closed 5+ sponsors to fund large TMU Chinese Student Association events.",
        ],
        href: null,
        linkLabel: "View deck",
        published: true,
      },
      {
        id: "blueprint-hackathon",
        title: "First Hackathon: Blueprint",
        context: "Blueprint",
        role: "Pitch, Growth & Partnerships",
        description:
          'Built and pitched on the spot, then wrote an inter-university "Blueprint Games" growth plan and a partnerships plan for ag-tech companies.',
        highlights: ["Live pitch", "Blueprint Games plan", "Ag-tech partnerships"],
        details: [
          "Built and pitched live during my first hackathon.",
          'Followed up with a growth plan for an inter-university "Blueprint Games".',
          "Wrote a partnerships plan aimed at bringing ag-tech companies on board.",
        ],
        href: null,
        linkLabel: "View pitch doc",
        published: true,
      },
      {
        id: "case-competitions",
        title: "Case Competitions",
        context: "Business Cases & ThinkCell 2026",
        role: "Analysis & Presentations",
        description:
          "Analyzed 10+ cases and built recommendation decks, including a ThinkCell 2026 deck on Duolingo.",
        highlights: ["10+ cases", "ThinkCell 2026", "Duolingo deck"],
        details: [
          "Worked through 10+ business cases across different industries.",
          "Turned analysis into clear, structured recommendation decks.",
          "Built a ThinkCell 2026 deck focused on Duolingo.",
        ],
        href: null,
        linkLabel: "View slides",
        published: true,
      },
      {
        id: "ai-agent-team",
        title: "AI Agent Team",
        context: "Personal Project",
        role: "AI Workflows",
        description:
          "A small set of AI agents I'm building to scout internships, draft outreach, and review my week.",
        highlights: ["Internship scout", "Outreach drafts", "Weekly review"],
        details: [
          "Building a small set of personal AI agents with Claude, ChatGPT, and Cursor.",
          "Helps scout internships, draft outreach, and review my week.",
        ],
        href: null,
        linkLabel: "View repo",
        published: true,
      },
      {
        id: "jellyjelly-content",
        title: "Content for JellyJelly",
        context: "JellyJelly",
        role: "Content",
        description: "Short-form content pieces for JellyJelly.",
        highlights: ["Content"],
        details: ["Add published links and view counts once live."],
        href: null,
        linkLabel: "View posts",
        published: false,
      },
    ] satisfies ProjectItem[],
  },

  whoIAm: {
    heading: "Who I am",
    moods: {
      energy: {
        label: "Full energy",
        copy: "I'm very extroverted. I love meeting new people and learning their stories. My friends would say I'm full of energy.",
      },
      peace: {
        label: "Peace and quiet",
        copy: "I like my quiet time too.",
        activities: [
          { id: "hiking", label: "Hiking" },
          { id: "cooking", label: "Cooking" },
          { id: "gym", label: "Gym" },
          { id: "music", label: "Music" },
          { id: "ai", label: "Learning about AI" },
        ] satisfies QuietActivity[],
      },
    },
  },

  sayHi: {
    heading: "Say hi",
    copy: "That's the view from up here. If you have a story, I'd love to hear it.",
    email: "daniel1.li@torontomu.ca",
    linkedin: {
      label: "LinkedIn",
      handle: "linkedin.com/in/daniel312",
      href: "https://linkedin.com/in/daniel312",
    },
    github: {
      label: "GitHub",
      handle: "github.com/dli154115",
      href: "https://github.com/dli154115",
    },
    /**
     * Drop your resume PDF in portfolio/public/Daniel-Li-Resume.pdf and set
     * this to "/Daniel-Li-Resume.pdf".
     */
    resumeUrl: null as string | null,
    resumeFilename: "Daniel-Li-Resume.pdf",
  },
};
