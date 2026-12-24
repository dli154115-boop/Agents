import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  DEMO_CONTACTS,
  DEMO_INTERACTIONS,
  DEMO_OPPORTUNITIES,
  DEMO_PROGRESS,
} from "./demo-data.mjs";
import {
  applyQuest,
  growthAfterInteraction,
  isOverdue,
  todayISO,
  xpForInteraction,
  XP_RULES,
} from "./game.mjs";
import {
  archiveNotionPage,
  createNotionContact,
  createNotionInteraction,
  createNotionOpportunity,
  loadNotionCrm,
  notionConfigured,
  updateNotionContact,
  updateNotionOpportunity,
} from "./notion.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dataDir = join(root, ".data");
const demoPath = join(dataDir, "demo.json");
const progressPath = join(dataDir, "progress.json");

function uid(prefix) {
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
}

async function readJson(path, fallback) {
  try {
    return JSON.parse(await readFile(path, "utf8"));
  } catch {
    return fallback;
  }
}

async function writeJson(path, value) {
  await mkdir(dataDir, { recursive: true });
  await writeFile(path, JSON.stringify(value, null, 2));
}

async function loadDemo() {
  const existing = await readJson(demoPath, null);
  if (existing?.contacts) return existing;
  const seed = {
    contacts: DEMO_CONTACTS,
    opportunities: DEMO_OPPORTUNITIES,
    interactions: DEMO_INTERACTIONS,
  };
  await writeJson(demoPath, seed);
  return seed;
}

async function saveDemo(data) {
  await writeJson(demoPath, data);
}

async function loadProgress() {
  const existing = await readJson(progressPath, null);
  if (existing) return existing;
  await writeJson(progressPath, DEMO_PROGRESS);
  return { ...DEMO_PROGRESS };
}

async function saveProgress(progress) {
  await writeJson(progressPath, progress);
}

export function currentMode() {
  return notionConfigured() ? "notion" : "demo";
}

export async function getBootstrap() {
  const mode = currentMode();
  const progress = await loadProgress();
  if (mode === "notion") {
    try {
      const crm = await loadNotionCrm();
      return { mode, ...crm, progress, error: null };
    } catch (error) {
      const demo = await loadDemo();
      return {
        mode: "demo",
        ...demo,
        progress,
        error: `Notion could not be reached (${error.message}). Showing sample data instead.`,
      };
    }
  }
  const demo = await loadDemo();
  return { mode: "demo", ...demo, progress, error: null };
}

function findContact(data, id) {
  return data.contacts.find((c) => c.id === id);
}

export async function createContact(input) {
  const contact = {
    name: String(input.name || "").trim(),
    company: String(input.company || "").trim(),
    role: String(input.role || "").trim(),
    stage: input.stage || "New",
    growthLevel: input.growthLevel || "Seed",
    lastContact: input.lastContact || "",
    nextFollowUp: input.nextFollowUp || "",
    source: String(input.source || "").trim(),
    notes: String(input.notes || "").trim(),
  };
  if (!contact.name) {
    const error = new Error("Name is required");
    error.status = 400;
    throw error;
  }
  let saved;
  if (currentMode() === "notion") {
    saved = await createNotionContact(contact);
  } else {
    const data = await loadDemo();
    saved = { id: uid("c"), ...contact };
    data.contacts.unshift(saved);
    await saveDemo(data);
  }
  const awarded = await award(XP_RULES.newContact, "new-contact");
  return {
    contact: saved,
    progress: awarded.progress,
    questJustCompleted: awarded.questJustCompleted,
    levelUp: awarded.levelUp,
    xpGained: XP_RULES.newContact,
  };
}

export async function updateContact(id, input) {
  const patch = {
    name: String(input.name || "").trim(),
    company: String(input.company || "").trim(),
    role: String(input.role || "").trim(),
    stage: input.stage || "New",
    growthLevel: input.growthLevel || "Seed",
    lastContact: input.lastContact || "",
    nextFollowUp: input.nextFollowUp || "",
    source: String(input.source || "").trim(),
    notes: String(input.notes || "").trim(),
  };
  if (!patch.name) {
    const error = new Error("Name is required");
    error.status = 400;
    throw error;
  }
  if (currentMode() === "notion") {
    return { contact: await updateNotionContact(id, patch) };
  }
  const data = await loadDemo();
  const idx = data.contacts.findIndex((c) => c.id === id);
  if (idx < 0) {
    const error = new Error("Contact not found");
    error.status = 404;
    throw error;
  }
  data.contacts[idx] = { ...data.contacts[idx], ...patch, id };
  await saveDemo(data);
  return { contact: data.contacts[idx] };
}

export async function deleteContact(id, confirm) {
  if (confirm !== true) {
    const error = new Error("Delete requires confirmation");
    error.status = 400;
    throw error;
  }
  if (currentMode() === "notion") {
    await archiveNotionPage(id);
    return { ok: true };
  }
  const data = await loadDemo();
  data.contacts = data.contacts.filter((c) => c.id !== id);
  data.interactions = data.interactions.filter((i) => i.contactId !== id);
  data.opportunities = data.opportunities.map((o) => ({
    ...o,
    linkedContactIds: (o.linkedContactIds || []).filter((cid) => cid !== id),
  }));
  await saveDemo(data);
  return { ok: true };
}

export async function createOpportunity(input) {
  const opportunity = {
    name: String(input.name || "").trim(),
    company: String(input.company || "").trim(),
    stage: input.stage || "Sprouting",
    deadline: input.deadline || "",
    linkedContactIds: Array.isArray(input.linkedContactIds) ? input.linkedContactIds : [],
    notes: String(input.notes || "").trim(),
  };
  if (!opportunity.name) {
    const error = new Error("Name is required");
    error.status = 400;
    throw error;
  }
  if (currentMode() === "notion") {
    return { opportunity: await createNotionOpportunity(opportunity) };
  }
  const data = await loadDemo();
  const saved = { id: uid("o"), ...opportunity };
  data.opportunities.unshift(saved);
  await saveDemo(data);
  return { opportunity: saved };
}

export async function updateOpportunity(id, input) {
  const patch = {
    name: String(input.name || "").trim(),
    company: String(input.company || "").trim(),
    stage: input.stage || "Sprouting",
    deadline: input.deadline || "",
    linkedContactIds: Array.isArray(input.linkedContactIds) ? input.linkedContactIds : [],
    notes: String(input.notes || "").trim(),
  };
  let saved;
  let moved = false;
  if (currentMode() === "notion") {
    const before = (await loadNotionCrm()).opportunities.find((o) => o.id === id);
    saved = await updateNotionOpportunity(id, patch);
    moved = Boolean(before && before.stage !== saved.stage);
  } else {
    const data = await loadDemo();
    const idx = data.opportunities.findIndex((o) => o.id === id);
    if (idx < 0) {
      const error = new Error("Opportunity not found");
      error.status = 404;
      throw error;
    }
    moved = data.opportunities[idx].stage !== patch.stage;
    data.opportunities[idx] = { ...data.opportunities[idx], ...patch, id };
    await saveDemo(data);
    saved = data.opportunities[idx];
  }
  let progress = await loadProgress();
  let questJustCompleted = false;
  if (moved) {
    const result = applyQuest(progress, "opportunity-moved");
    progress = result.progress;
    questJustCompleted = result.questJustCompleted;
    await saveProgress(progress);
  }
  return { opportunity: saved, progress, questJustCompleted, moved };
}

export async function deleteOpportunity(id, confirm) {
  if (confirm !== true) {
    const error = new Error("Delete requires confirmation");
    error.status = 400;
    throw error;
  }
  if (currentMode() === "notion") {
    await archiveNotionPage(id);
    return { ok: true };
  }
  const data = await loadDemo();
  data.opportunities = data.opportunities.filter((o) => o.id !== id);
  await saveDemo(data);
  return { ok: true };
}

export async function createInteraction(input) {
  const type = input.type || "Note";
  const date = input.date || todayISO();
  const contactId = input.contactId;
  if (!contactId) {
    const error = new Error("Contact is required");
    error.status = 400;
    throw error;
  }
  const bootstrap = await getBootstrap();
  const contact = findContact(bootstrap, contactId);
  if (!contact) {
    const error = new Error("Contact not found");
    error.status = 404;
    throw error;
  }
  const overdue = type === "Follow-up" && isOverdue(contact.nextFollowUp, date);
  const xpEarned = xpForInteraction(type, { overdue });
  const interaction = {
    date,
    contactId,
    type,
    summary: String(input.summary || "").trim() || type,
    xpEarned,
  };
  let saved;
  const nextGrowth = growthAfterInteraction(contact.growthLevel, type);
  const contactPatch = {
    ...contact,
    growthLevel: nextGrowth,
    lastContact: date,
    nextFollowUp: input.nextFollowUp || contact.nextFollowUp,
  };
  if (currentMode() === "notion") {
    saved = await createNotionInteraction(interaction);
    await updateNotionContact(contactId, contactPatch);
  } else {
    const data = await loadDemo();
    saved = { id: uid("i"), ...interaction };
    data.interactions.unshift(saved);
    const idx = data.contacts.findIndex((c) => c.id === contactId);
    data.contacts[idx] = { ...data.contacts[idx], ...contactPatch };
    await saveDemo(data);
  }
  const action =
    type === "Message sent"
      ? "message-sent"
      : type === "Reply received"
        ? "reply-received"
        : type === "Meeting held"
          ? "meeting-held"
          : type === "Follow-up"
            ? "follow-up"
            : "note";
  const progress = await award(xpEarned, action);
  return {
    interaction: saved,
    contact: contactPatch,
    progress: progress.progress,
    questJustCompleted: progress.questJustCompleted,
    levelUp: progress.levelUp,
    xpGained: xpEarned,
  };
}

export async function deleteInteraction(id, confirm) {
  if (confirm !== true) {
    const error = new Error("Delete requires confirmation");
    error.status = 400;
    throw error;
  }
  if (currentMode() === "notion") {
    await archiveNotionPage(id);
    return { ok: true };
  }
  const data = await loadDemo();
  data.interactions = data.interactions.filter((i) => i.id !== id);
  await saveDemo(data);
  return { ok: true };
}

async function award(amount, action) {
  const { levelFromXp } = await import("./game.mjs");
  let progress = await loadProgress();
  const before = levelFromXp(progress.xp).level;
  progress.xp = Math.max(0, (progress.xp || 0) + amount);
  const quest = applyQuest(progress, action);
  progress = quest.progress;
  await saveProgress(progress);
  const after = levelFromXp(progress.xp).level;
  return {
    progress,
    questJustCompleted: quest.questJustCompleted,
    levelUp: after > before,
  };
}

export async function updateKeeperName(name) {
  const progress = await loadProgress();
  progress.keeperName = String(name || "Grove keeper").slice(0, 40);
  await saveProgress(progress);
  return progress;
}
