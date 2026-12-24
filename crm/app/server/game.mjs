export const GROWTH_LEVELS = ["Seed", "Sprout", "Sapling", "Tree", "Ancient Tree"];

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

export const XP_RULES = {
  newContact: 10,
  messageSent: 15,
  replyReceived: 25,
  meetingHeld: 50,
  followUpOnTime: 10,
  followUpOverdue: -5,
};

export function todayISO(now = new Date()) {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function levelFromXp(xp) {
  const safe = Math.max(0, xp);
  const level = Math.floor(safe / 200) + 1;
  const into = safe % 200;
  const title = LEVEL_TITLES[Math.min(level - 1, LEVEL_TITLES.length - 1)];
  return { level, title, into, next: 200, xp: safe };
}

export function xpForInteraction(type, { overdue = false } = {}) {
  switch (type) {
    case "Message sent":
      return XP_RULES.messageSent;
    case "Reply received":
      return XP_RULES.replyReceived;
    case "Meeting held":
      return XP_RULES.meetingHeld;
    case "Follow-up":
      return overdue ? XP_RULES.followUpOverdue : XP_RULES.followUpOnTime;
    default:
      return 0;
  }
}

export function growthAfterInteraction(current, type) {
  const order = GROWTH_LEVELS;
  const idx = Math.max(0, order.indexOf(current));
  let target = idx;
  if (type === "Message sent") target = Math.max(target, 1);
  if (type === "Reply received") target = Math.max(target, 2);
  if (type === "Meeting held") target = Math.max(target, 3);
  if (type === "Follow-up" && idx >= 3) target = Math.max(target, 3);
  return order[target];
}

export function isMeaningful(action) {
  return [
    "new-contact",
    "message-sent",
    "reply-received",
    "meeting-held",
    "follow-up",
    "opportunity-moved",
  ].includes(action);
}

export function applyQuest(progress, action, now = new Date()) {
  const today = todayISO(now);
  const next = { ...progress };
  if (next.questDate !== today) {
    const yesterday = new Date(now);
    yesterday.setDate(yesterday.getDate() - 1);
    const yISO = todayISO(yesterday);
    if (next.lastQuestDate === yISO && next.questCount >= 3) {
      next.streak = (next.streak || 0) + 1;
    } else if (next.questDate && next.questDate !== today && next.questCount < 3) {
      next.streak = 0;
    }
    next.questDate = today;
    next.questCount = 0;
  }
  let questJustCompleted = false;
  if (isMeaningful(action)) {
    const before = next.questCount;
    next.questCount = Math.min(3, next.questCount + 1);
    if (before < 3 && next.questCount >= 3) {
      next.lastQuestDate = today;
      questJustCompleted = true;
      if (!next.streak) next.streak = 1;
    }
  }
  return { progress: next, questJustCompleted };
}

export function isOverdue(dateStr, today = todayISO()) {
  return Boolean(dateStr) && dateStr < today;
}

export function isDueToday(dateStr, today = todayISO()) {
  return dateStr === today;
}
