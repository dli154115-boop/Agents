import type { Contact, Opportunity, Progress } from "./types";

export const LEVEL_TITLES = [
  "Wanderer",
  "Seedkeeper",
  "Gardener",
  "Pathfinder",
  "Grove Warden",
  "Lantern Sage",
  "Canopy Keeper",
  "Elder of the Grove",
];

export function prettyDate(iso: string) {
  if (!iso) return "";
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return new Date(y, m - 1, d).toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export function todayISO(now = new Date()) {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function levelFromXp(xp: number) {
  const safe = Math.max(0, xp);
  const level = Math.floor(safe / 200) + 1;
  const into = safe % 200;
  const title = LEVEL_TITLES[Math.min(level - 1, LEVEL_TITLES.length - 1)];
  return { level, title, into, next: 200 };
}

export function dueContacts(contacts: Contact[], today = todayISO()) {
  return contacts.filter((c) => c.nextFollowUp && c.nextFollowUp <= today);
}

export function groveReport(contacts: Contact[], opportunities: Opportunity[], today = todayISO()) {
  const rows: { contact: Contact; why: string; action: string }[] = [];
  for (const contact of contacts) {
    if (!contact.lastContact) {
      rows.push({ contact, why: "New seed, not contacted yet", action: "Send a short hello" });
    } else if (contact.nextFollowUp && contact.nextFollowUp < today) {
      rows.push({ contact, why: `Follow-up overdue since ${prettyDate(contact.nextFollowUp)}`, action: "Send a gentle follow-up" });
    } else if (contact.nextFollowUp === today) {
      rows.push({ contact, why: "Follow-up is due today", action: "Water this relationship" });
    } else if (contact.growthLevel === "Sapling") {
      rows.push({ contact, why: "They replied", action: "Suggest a short meeting" });
    }
  }
  const soon = opportunities
    .filter((o) => o.deadline && o.deadline <= today)
    .slice(0, 2);
  return { rows: rows.slice(0, 6), soon };
}

export function characterBubbles(
  contacts: Contact[],
  opportunities: Opportunity[],
  lastAction?: string,
) {
  const today = todayISO();
  const due = dueContacts(contacts, today);
  const overdue = due.filter((c) => c.nextFollowUp < today);
  const newest = [...contacts].sort((a, b) => (b.lastContact || "").localeCompare(a.lastContact || ""))[0];
  const short = (name: string) => {
    const parts = name.trim().split(/\s+/);
    if (parts.length > 1 && /^(sample|demo)$/i.test(parts[0])) return parts[1];
    return parts[0] || name;
  };
  const moving = opportunities.find((o) => o.stage === "Interviewing") || opportunities[0];
  const research = contacts.find((c) => c.growthLevel === "Seed") || contacts[0];

  const mossCount = due.length;
  return {
    pip: lastAction?.startsWith("pip:")
      ? lastAction.slice(4)
      : newest
        ? `Pip: Watching the path for a note to ${short(newest.name)} ✉️`
        : "Pip: The satchel is ready for a first letter ✉️",
    moss:
      mossCount > 0
        ? `Moss: ${mossCount} seed${mossCount === 1 ? "" : "s"} need watering today 🌱`
        : "Moss: Every plant looks watered for now 🌱",
    bramble: lastAction?.startsWith("bramble:")
      ? lastAction.slice(8)
      : moving
        ? `Bramble: ${moving.company || moving.name} is ${moving.stage} 🏮`
        : "Bramble: The lanterns are lit along the path 🏮",
    fern: lastAction?.startsWith("fern:")
      ? lastAction.slice(5)
      : research
        ? `Fern: Reading notes on ${research.company || research.name} 🦉`
        : "Fern: The notebook is open under the oak 🦉",
    overdue: overdue.length,
  };
}

export function questLabel(progress: Progress) {
  return `${Math.min(3, progress.questCount || 0)} / 3`;
}
