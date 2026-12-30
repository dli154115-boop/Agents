export type TowerLevelId =
  | "base"
  | "foundations"
  | "glass-floor"
  | "deck-360"
  | "contact";

export interface TowerLevel {
  id: TowerLevelId;
  levelTag: string;
  navLabel: string;
  title: string;
  subtitle: string;
  meters: number;
  meterLabel: string;
}

export interface MilestoneItem {
  id: string;
  elevation: string;
  period: string;
  title: string;
  organization: string;
  summary: string;
  tags: string[];
}

export interface SkillGroup {
  category: string;
  tagline: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  role: string;
  context: string;
  description: string;
  outcome: string;
  result: string | null;
  resultPlaceholder?: string;
  highlights: string[];
  details: string[];
  /** Drop a screenshot/deck cover into public/ and set path here */
  imageUrl: string | null;
  visualAccent: "sponsorship" | "hackathon" | "cases" | "agents" | "content";
  href: string | null;
  linkLabel: string;
  linkPlaceholder: string;
  status: "featured" | "upcoming";
}

export interface HighlightItem {
  id: string;
  title: string;
  detail: string;
  period: string;
  category: "athletics" | "credentials";
}

export interface AffiliationLogo {
  id: string;
  name: string;
  sublabel: string;
  logoUrl?: string | null;
}

export interface TestimonialItem {
  id: string;
  quote: string | null;
  placeholderPrompt: string;
  authorName: string | null;
  role: string;
  organization: string;
}

export interface LogisticsTask {
  id: string;
  section: string;
  label: string;
  howToUpdate: string;
  done: boolean;
}

export const TOWER_LEVELS: TowerLevel[] = [
  {
    id: "base",
    levelTag: "Level 0",
    navLabel: "Base",
    title: "The Base",
    subtitle: "Grassroots",
    meters: 0,
    meterLabel: "0m",
  },
  {
    id: "foundations",
    levelTag: "Level 1",
    navLabel: "Foundations",
    title: "The Shaft",
    subtitle: "Foundations & Growth",
    meters: 175,
    meterLabel: "100m – 250m",
  },
  {
    id: "glass-floor",
    levelTag: "Level 2",
    navLabel: "Glass Floor",
    title: "The Glass Floor",
    subtitle: "Proof & Projects",
    meters: 342,
    meterLabel: "342m",
  },
  {
    id: "deck-360",
    levelTag: "Level 3",
    navLabel: "360° View",
    title: "360° Observation Deck",
    subtitle: "Who I Am Today",
    meters: 400,
    meterLabel: "351m – 447m",
  },
  {
    id: "contact",
    levelTag: "Summit",
    navLabel: "Contact",
    title: "The Antenna",
    subtitle: "What's Next & Contact",
    meters: 553,
    meterLabel: "553m",
  },
];

export const portfolioData = {
  /**
   * Flip to `false` once you've dropped in your photo, links, testimonials,
   * and resume PDF so the draft logistics button disappears.
   */
  showDraftChecklist: true,

  hero: {
    name: "Daniel Li",
    title: "AML Consultant turned GTM Builder",
    tagline:
      "AML consultant turned GTM builder. I like finding the right people and starting the right conversations.",
    location: "Toronto, ON · 0m Street Level",
    originIntro:
      "Hi, I'm Daniel — a Business Management student at TMU in Toronto. From competing on the badminton court for Team Canada to validating data governance for a crypto fintech, every step taught me how to stay composed, earn trust, and connect with people across cultures and industries.",
    primaryCta: "Begin the Ascent",
    secondaryCta: "Get in Touch",
    /**
     * Save your photo to `portfolio/public/daniel-photo.jpg` and set this
     * to `"/daniel-photo.jpg"`. Works great with either a clean friendly
     * headshot or a badminton action shot.
     */
    photoUrl: null as string | null,
    photoAlt: "Daniel Li portrait",
    photoHint:
      "Clean, friendly headshot — or a badminton action shot to stand out",
    quickRoots: [
      { label: "Home Base", value: "Toronto, Canada" },
      { label: "Education", value: "Business Management, TMU" },
      { label: "Languages", value: "English · Mandarin · Cantonese · Hakka" },
    ],
  },

  foundations: {
    heading: "Climbing from analytical rigor to people-first growth.",
    subheading:
      "Every 100 meters up the shaft represents a chapter that shaped how I think, pitch, and execute.",
    milestones: [
      {
        id: "athletics-roots",
        elevation: "100m",
        period: "2017 – Present",
        title: "Team Canada Badminton & Community Leadership",
        organization: "Team Canada · TMU Varsity · KC Badminton",
        summary:
          "Competed internationally for Team Canada at the Jr. Pan American Games (2017–2023) and won Ontario Winter Games Gold (2023). Today I captain TMU's varsity team and coach on weekends—building resilience, calm execution, and team leadership.",
        tags: ["Team Canada", "Varsity Captain", "4 Languages", "Weekend Coach"],
      },
      {
        id: "aml-rigor",
        elevation: "175m",
        period: "Current Role",
        title: "AML Consulting, Data Governance & Analytics",
        organization: "Crypto Fintech · TD Bank · Cloud Science Labs",
        summary:
          "Working as an AML consultant for a crypto fintech, supporting data governance and model validation. Paired with Excel, SQL, Power BI, and Tableau, it taught me how regulated buyers evaluate risk, trust, and software.",
        tags: ["AML/KYC", "Data Governance", "SQL & BI", "Regulated Buyers"],
      },
      {
        id: "gtm-pivot",
        elevation: "250m",
        period: "Turning Point",
        title: "The Pivot into GTM, Partnerships & AI Agents",
        organization: "Early-Stage Startups · Moonshot (YC S26) · TMU CSA",
        summary:
          "I realized my favourite part of any job is the people side: pitching, building relationships, and figuring out what someone actually needs. Now I'm pairing sponsorship & partnership pitching with Anthropic and OpenAI certified AI workflows.",
        tags: ["Cold Outreach", "Discovery Calls", "Partnerships", "AI Agents"],
      },
    ] satisfies MilestoneItem[],
  },

  projects: [
    {
      id: "tmu-csa-sponsorships",
      number: "01",
      title: "Corporate Sponsorships",
      role: "Sponsorships & Pitching",
      context: "TMU Chinese Student Association",
      description:
        "Landed 5+ sponsors from 15+ prospects with tailored pitch decks to fund large student events.",
      outcome: "5+ sponsors closed from 15+ prospects",
      result: null,
      resultPlaceholder: "Add event names or total dollar amount raised",
      highlights: ["5+ sponsors landed", "15+ prospects", "Tailored decks"],
      details: [
        "Researched local Toronto businesses and student-focused brands to build a targeted outreach list of 15+ prospects.",
        "Built customized sponsorship decks showing clear audience reach, brand placement, and ROI for each partner.",
        "Negotiated packages and closed 5+ sponsors to fund major TMU CSA student events.",
      ],
      imageUrl: null,
      visualAccent: "sponsorship",
      href: null,
      linkLabel: "Pitch deck / recap",
      linkPlaceholder: "Add event names, $ raised, or sample deck link",
      status: "featured",
    },
    {
      id: "blueprint-hackathon",
      number: "02",
      title: "First Hackathon: Blueprint",
      role: "Pitch, Growth & Partnerships",
      context: "Blueprint Hackathon",
      description:
        'Built and pitched on the spot, then wrote a growth plan (an inter-university "Blueprint Games") and a partnerships plan for ag-tech companies.',
      outcome: 'Live pitch + "Blueprint Games" & ag-tech plans',
      result: null,
      highlights: ["Live pitch", "Blueprint Games plan", "Ag-tech partnerships"],
      details: [
        "Collaborated under hackathon time pressure to build and deliver an on-the-spot live pitch.",
        'Authored a scalable growth strategy proposing an inter-university "Blueprint Games" competition format.',
        "Mapped out a targeted partnerships plan focused on onboarding ag-tech companies as sponsors and challenge hosts.",
      ],
      imageUrl: null,
      visualAccent: "hackathon",
      href: null,
      linkLabel: "Pitch doc / slides",
      linkPlaceholder: "Add Blueprint pitch doc or slides URL",
      status: "featured",
    },
    {
      id: "case-competitions",
      number: "03",
      title: "Case Competitions",
      role: "Strategy & Executive Presentations",
      context: "ThinkCell 2026 & 10+ Business Cases",
      description:
        "Analyzed 10+ cases and built recommendation decks, including a ThinkCell 2026 deck on Duolingo.",
      outcome: "10+ cases analyzed · ThinkCell 2026 (Duolingo)",
      result: null,
      highlights: ["10+ cases", "ThinkCell 2026", "Duolingo strategy deck"],
      details: [
        "Diagnosed growth, market-entry, and monetization problems across 10+ competitive business cases.",
        "Built clear, data-backed executive recommendation decks using structured storytelling and financial framing.",
        "Created a ThinkCell 2026 recommendation deck analyzing Duolingo's growth levers and retention economics.",
      ],
      imageUrl: null,
      visualAccent: "cases",
      href: null,
      linkLabel: "View slides",
      linkPlaceholder: "Add ThinkCell 2026 / case deck URL",
      status: "featured",
    },
    {
      id: "ai-agent-team",
      number: "04",
      title: "AI Agent Team",
      role: "Builder · Prompt Engineering & Agents",
      context: "Personal GTM & Job Search Stack",
      description:
        "A small set of AI agents I'm building to scout internships, draft outreach and review my week.",
      outcome: "3-agent workflow: scout, outreach, weekly review",
      result: null,
      highlights: ["Internship scout", "Outreach drafter", "Weekly review"],
      details: [
        "Designing a small fleet of specialized agents using Claude, ChatGPT, and Cursor to accelerate my startup job search.",
        "Automates finding relevant early-stage GTM/BD roles, drafting tailored outreach notes, and running structured weekly reflections.",
        "Applies prompt engineering and agent workflow concepts from Anthropic and OpenAI certifications.",
      ],
      imageUrl: null,
      visualAccent: "agents",
      href: null,
      linkLabel: "GitHub repo",
      linkPlaceholder: "Add GitHub repo link once ready to share",
      status: "featured",
    },
    {
      id: "jellyjelly-content",
      number: "05",
      title: "Content for JellyJelly",
      role: "Creator & Distribution",
      context: "JellyJelly · Upcoming Slot",
      description:
        "Upcoming creator content pieces for JellyJelly — ready to feature published links and view counts as soon as the first pieces go live.",
      outcome: "Ready for links & view counts",
      result: null,
      resultPlaceholder: "Add post links and view counts once published",
      highlights: ["First pieces queued", "View metrics slot"],
      details: [
        "Slot reserved for your first published JellyJelly content pieces.",
        "Once posted, drop in the URLs and view counts in src/data/portfolio.ts and flip status to featured.",
      ],
      imageUrl: null,
      visualAccent: "content",
      href: null,
      linkLabel: "Published posts",
      linkPlaceholder: "Add JellyJelly post links & view counts once live",
      status: "upcoming",
    },
  ] satisfies ProjectItem[],

  deck360: {
    whatIDo: {
      headline: "Bridging regulated credibility with early-stage GTM hustle.",
      bio: [
        "Right now I work as an AML consultant for a crypto fintech, helping with data governance and model validation. It taught me how regulated companies think.",
        "But I've realized my favourite part of any job is the people side: pitching, building relationships and figuring out what someone actually needs. So I'm pivoting into GTM, business development and partnerships at early-stage startups.",
      ],
      skills: [
        {
          category: "GTM",
          tagline: "Pipeline, pitches & relationships",
          items: [
            "Cold outreach",
            "Discovery calls",
            "Partnership pitching",
            "Sponsorship sales",
            "Pitch decks",
          ],
        },
        {
          category: "Analysis",
          tagline: "Data-backed sizing & reporting",
          items: ["Excel", "SQL", "Power BI", "Tableau", "Market research"],
        },
        {
          category: "AI",
          tagline: "Modern outbound & personal tooling",
          items: [
            "ChatGPT",
            "Claude",
            "Cursor",
            "Prompt engineering",
            "Agent workflows",
          ],
        },
        {
          category: "Domain",
          tagline: "How regulated companies think",
          items: ["AML/KYC", "Compliance", "Data governance"],
        },
      ] satisfies SkillGroup[],
    },

    beyondWork: {
      headline: "Athlete, coach, polyglot, and weekend AI builder.",
      intro:
        "Outside of work, I competed in badminton for Team Canada, and I still coach on weekends and captain TMU's varsity team. I speak English, Mandarin, Cantonese and Hakka, and lately I've been building AI agents to help with my job search.",
      cards: [
        {
          label: "National Team",
          title: "Team Canada Badminton",
          detail:
            "Represented Canada at the Jr. Pan American Games (2017–2023) and captured Gold at the 2023 Ontario Winter Games.",
        },
        {
          label: "Leadership",
          title: "TMU Varsity Captain & Weekend Coach",
          detail:
            "Leading TMU's varsity badminton roster while coaching developing players at KC Badminton on weekends.",
        },
        {
          label: "4 Languages",
          title: "English, Mandarin, Cantonese & Hakka",
          detail:
            "Comfortable building genuine relationships across diverse Toronto and international communities.",
        },
        {
          label: "Tinkering",
          title: "Building AI Agents",
          detail:
            "Shipping lightweight Claude & Cursor workflows to scout startups, draft outreach, and run weekly reviews.",
        },
      ],
    },

    credibility: {
      logos: [
        {
          id: "td-bank",
          name: "TD Bank",
          sublabel: "Financial Services",
          logoUrl: null,
        },
        {
          id: "cloud-science-labs",
          name: "Cloud Science Labs",
          sublabel: "Salesforce Partner",
          logoUrl: null,
        },
        {
          id: "moonshot",
          name: "Moonshot",
          sublabel: "YC S26",
          logoUrl: null,
        },
        {
          id: "tmu",
          name: "TMU",
          sublabel: "Toronto Metropolitan University",
          logoUrl: null,
        },
      ] satisfies AffiliationLogo[],

      highlights: [
        {
          id: "team-canada",
          title: "Team Canada — Jr. Pan American Games",
          detail: "Competed internationally representing Canada.",
          period: "2017 – 2023",
          category: "athletics",
        },
        {
          id: "ontario-winter-games",
          title: "Ontario Winter Games Gold",
          detail: "Gold medalist in provincial championship badminton.",
          period: "2023",
          category: "athletics",
        },
        {
          id: "ai-certificates",
          title: "Anthropic & OpenAI Certificates",
          detail: "Certified in prompt engineering and AI agent workflows.",
          period: "AI Credentials",
          category: "credentials",
        },
      ] satisfies HighlightItem[],

      testimonials: [
        {
          id: "kc-badminton",
          quote: null,
          placeholderPrompt:
            "Ask your KC Badminton boss for one sentence on your coaching, drive, and reliability.",
          authorName: null,
          role: "Boss / Director",
          organization: "KC Badminton",
        },
        {
          id: "csa-exec",
          quote: null,
          placeholderPrompt:
            "Ask a TMU CSA exec for one sentence on how you pitched and landed corporate sponsors.",
          authorName: null,
          role: "Executive Team",
          organization: "TMU Chinese Student Association",
        },
        {
          id: "zideas-manager",
          quote: null,
          placeholderPrompt:
            "Ask your Zideas manager for one sentence on working with you and how you connect with people.",
          authorName: null,
          role: "Manager",
          organization: "Zideas",
        },
      ] satisfies TestimonialItem[],
    },
  },

  contact: {
    heading: "Ready for the next chapter.",
    vision:
      "I'm looking to join an early-stage startup in GTM, Business Development, or Partnerships—somewhere I can get on the phone, run discovery, pitch creative partnerships, and use AI workflows to punch above my weight.",
    email: "daniel1.li@torontomu.ca",
    emailNote: "School email for now — consider swapping to Gmail before graduation",
    linkedin: {
      label: "linkedin.com/in/daniel312",
      href: "https://linkedin.com/in/daniel312",
    },
    github: {
      label: "github.com/dli154115",
      href: "https://github.com/dli154115",
      isPublicReady: false,
      draftNote: "Make visible once repo is public",
    },
    /**
     * Drop your resume PDF at `portfolio/public/Daniel-Li-Resume.pdf` and
     * update this to `"/Daniel-Li-Resume.pdf"`.
     */
    resumeUrl: null as string | null,
    resumeFilename: "Daniel-Li-Resume.pdf",
  },
};

export function getLogisticsChecklist(): LogisticsTask[] {
  const { hero, projects, deck360, contact } = portfolioData;
  return [
    {
      id: "photo",
      section: "Level 0 · Base",
      label: "Add headshot or badminton action shot",
      howToUpdate:
        "Save image to public/daniel-photo.jpg and set hero.photoUrl in src/data/portfolio.ts",
      done: Boolean(hero.photoUrl),
    },
    {
      id: "csa-result",
      section: "Level 2 · Glass Floor",
      label: "Fill in TMU CSA event names or $ raised",
      howToUpdate:
        "Set result on tmu-csa-sponsorships in src/data/portfolio.ts",
      done: Boolean(
        projects.find((p) => p.id === "tmu-csa-sponsorships")?.result,
      ),
    },
    {
      id: "blueprint-link",
      section: "Level 2 · Glass Floor",
      label: "Link Blueprint hackathon pitch doc or slides",
      howToUpdate:
        "Set href on blueprint-hackathon in src/data/portfolio.ts",
      done: Boolean(projects.find((p) => p.id === "blueprint-hackathon")?.href),
    },
    {
      id: "cases-link",
      section: "Level 2 · Glass Floor",
      label: "Link ThinkCell 2026 (Duolingo) / case slides",
      howToUpdate: "Set href on case-competitions in src/data/portfolio.ts",
      done: Boolean(projects.find((p) => p.id === "case-competitions")?.href),
    },
    {
      id: "agents-repo",
      section: "Level 2 · Glass Floor",
      label: "Make AI agent repo public & add GitHub link",
      howToUpdate:
        "Set href on ai-agent-team and contact.github.isPublicReady = true",
      done: Boolean(
        projects.find((p) => p.id === "ai-agent-team")?.href &&
          contact.github.isPublicReady,
      ),
    },
    {
      id: "jellyjelly",
      section: "Level 2 · Glass Floor",
      label: "Add JellyJelly posts & view counts once live",
      howToUpdate:
        'Update jellyjelly-content and flip status to "featured" when posted',
      done: Boolean(
        projects.find((p) => p.id === "jellyjelly-content")?.href &&
          projects.find((p) => p.id === "jellyjelly-content")?.status ===
            "featured",
      ),
    },
    {
      id: "testimonials",
      section: "Level 3 · 360° Deck",
      label: "Collect 2–3 one-sentence testimonials (KC Badminton, CSA, Zideas)",
      howToUpdate: "Fill quote & authorName in deck360.credibility.testimonials",
      done:
        deck360.credibility.testimonials.filter((t) => Boolean(t.quote))
          .length >= 2,
    },
    {
      id: "email-gmail",
      section: "Summit · Contact",
      label: "Consider switching TMU email to personal Gmail",
      howToUpdate: "Update contact.email in src/data/portfolio.ts",
      done: !contact.email.endsWith("@torontomu.ca"),
    },
    {
      id: "resume-pdf",
      section: "Summit · Contact",
      label: "Upload Resume PDF",
      howToUpdate:
        "Drop PDF in public/Daniel-Li-Resume.pdf and set contact.resumeUrl",
      done: Boolean(contact.resumeUrl),
    },
  ];
}
