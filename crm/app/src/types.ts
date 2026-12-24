export type GrowthLevel = "Seed" | "Sprout" | "Sapling" | "Tree" | "Ancient Tree";

export type Contact = {
  id: string;
  name: string;
  company: string;
  role: string;
  stage: string;
  growthLevel: GrowthLevel | string;
  lastContact: string;
  nextFollowUp: string;
  source: string;
  notes: string;
};

export type Opportunity = {
  id: string;
  name: string;
  company: string;
  stage: string;
  deadline: string;
  linkedContactIds: string[];
  notes: string;
};

export type Interaction = {
  id: string;
  date: string;
  contactId: string;
  type: string;
  summary: string;
  xpEarned: number;
};

export type Progress = {
  xp: number;
  streak: number;
  lastQuestDate: string;
  questDate: string;
  questCount: number;
  keeperName: string;
};

export type Bootstrap = {
  mode: "demo" | "notion";
  contacts: Contact[];
  opportunities: Opportunity[];
  interactions: Interaction[];
  progress: Progress;
  error: string | null;
};

export type View = "grove" | "contacts" | "pipeline" | "journal" | "settings";
