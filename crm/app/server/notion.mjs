const NOTION_VERSION = "2022-06-28";

function token() {
  return process.env.NOTION_TOKEN?.trim() ?? "";
}

export function notionConfigured() {
  return Boolean(
    token() &&
      process.env.NOTION_CONTACTS_DATABASE_ID?.trim() &&
      process.env.NOTION_OPPORTUNITIES_DATABASE_ID?.trim() &&
      process.env.NOTION_INTERACTIONS_DATABASE_ID?.trim(),
  );
}

async function notion(path, { method = "GET", body } = {}) {
  const res = await fetch(`https://api.notion.com/v1${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${token()}`,
      "Notion-Version": NOTION_VERSION,
      "Content-Type": "application/json",
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const message = data?.message || `Notion request failed (${res.status})`;
    const error = new Error(message);
    error.status = res.status;
    throw error;
  }
  return data;
}

function plain(prop) {
  if (!prop) return "";
  if (prop.type === "title") return (prop.title || []).map((t) => t.plain_text).join("");
  if (prop.type === "rich_text") return (prop.rich_text || []).map((t) => t.plain_text).join("");
  if (prop.type === "select") return prop.select?.name || "";
  if (prop.type === "status") return prop.status?.name || "";
  if (prop.type === "date") return prop.date?.start || "";
  if (prop.type === "number") return prop.number ?? 0;
  if (prop.type === "relation") return (prop.relation || []).map((r) => r.id);
  return "";
}

function titleProp(value) {
  return { title: [{ type: "text", text: { content: String(value || "").slice(0, 2000) } }] };
}
function textProp(value) {
  return { rich_text: [{ type: "text", text: { content: String(value || "").slice(0, 2000) } }] };
}
function selectProp(value) {
  return value ? { select: { name: value } } : { select: null };
}
function dateProp(value) {
  return value ? { date: { start: value } } : { date: null };
}

async function queryAll(databaseId) {
  const rows = [];
  let cursor;
  do {
    const page = await notion(`/databases/${databaseId}/query`, {
      method: "POST",
      body: { start_cursor: cursor, page_size: 100 },
    });
    rows.push(...(page.results || []));
    cursor = page.has_more ? page.next_cursor : undefined;
  } while (cursor);
  return rows.filter((row) => !row.archived && !row.in_trash);
}

function mapContact(row) {
  const p = row.properties || {};
  return {
    id: row.id,
    name: plain(p.Name) || "Untitled",
    company: plain(p.Company),
    role: plain(p.Role),
    stage: plain(p.Stage) || "New",
    growthLevel: plain(p["Growth Level"]) || "Seed",
    lastContact: plain(p["Last Contact"]),
    nextFollowUp: plain(p["Next Follow-up"]),
    source: plain(p.Source),
    notes: plain(p.Notes),
  };
}

function mapOpportunity(row) {
  const p = row.properties || {};
  return {
    id: row.id,
    name: plain(p.Name) || "Untitled",
    company: plain(p.Company),
    stage: plain(p.Stage) || "Sprouting",
    deadline: plain(p.Deadline),
    linkedContactIds: plain(p["Linked Contacts"]) || [],
    notes: plain(p.Notes),
  };
}

function mapInteraction(row) {
  const p = row.properties || {};
  const contactIds = plain(p.Contact);
  return {
    id: row.id,
    date: plain(p.Date),
    contactId: Array.isArray(contactIds) ? contactIds[0] || "" : "",
    type: plain(p.Type) || "Note",
    summary: plain(p.Summary) || plain(p.Name),
    xpEarned: Number(plain(p["XP Earned"]) || 0),
  };
}

export async function loadNotionCrm() {
  const [contacts, opportunities, interactions] = await Promise.all([
    queryAll(process.env.NOTION_CONTACTS_DATABASE_ID.trim()),
    queryAll(process.env.NOTION_OPPORTUNITIES_DATABASE_ID.trim()),
    queryAll(process.env.NOTION_INTERACTIONS_DATABASE_ID.trim()),
  ]);
  return {
    contacts: contacts.map(mapContact),
    opportunities: opportunities.map(mapOpportunity),
    interactions: interactions.map(mapInteraction),
  };
}

export async function createNotionContact(contact) {
  const page = await notion("/pages", {
    method: "POST",
    body: {
      parent: { database_id: process.env.NOTION_CONTACTS_DATABASE_ID.trim() },
      properties: contactProperties(contact),
    },
  });
  return mapContact(page);
}

export async function updateNotionContact(id, contact) {
  const page = await notion(`/pages/${id}`, {
    method: "PATCH",
    body: { properties: contactProperties(contact) },
  });
  return mapContact(page);
}

export async function archiveNotionPage(id) {
  await notion(`/pages/${id}`, { method: "PATCH", body: { archived: true } });
}

export async function createNotionOpportunity(opportunity) {
  const page = await notion("/pages", {
    method: "POST",
    body: {
      parent: { database_id: process.env.NOTION_OPPORTUNITIES_DATABASE_ID.trim() },
      properties: opportunityProperties(opportunity),
    },
  });
  return mapOpportunity(page);
}

export async function updateNotionOpportunity(id, opportunity) {
  const page = await notion(`/pages/${id}`, {
    method: "PATCH",
    body: { properties: opportunityProperties(opportunity) },
  });
  return mapOpportunity(page);
}

export async function createNotionInteraction(interaction) {
  const page = await notion("/pages", {
    method: "POST",
    body: {
      parent: { database_id: process.env.NOTION_INTERACTIONS_DATABASE_ID.trim() },
      properties: {
        Summary: titleProp(interaction.summary || interaction.type),
        Date: dateProp(interaction.date),
        Contact: { relation: interaction.contactId ? [{ id: interaction.contactId }] : [] },
        Type: selectProp(interaction.type),
        "XP Earned": { number: Number(interaction.xpEarned) || 0 },
      },
    },
  });
  return mapInteraction(page);
}

function contactProperties(contact) {
  return {
    Name: titleProp(contact.name),
    Company: textProp(contact.company),
    Role: textProp(contact.role),
    Stage: selectProp(contact.stage),
    "Growth Level": selectProp(contact.growthLevel),
    "Last Contact": dateProp(contact.lastContact),
    "Next Follow-up": dateProp(contact.nextFollowUp),
    Source: textProp(contact.source),
    Notes: textProp(contact.notes),
  };
}

function opportunityProperties(opportunity) {
  return {
    Name: titleProp(opportunity.name),
    Company: textProp(opportunity.company),
    Stage: selectProp(opportunity.stage),
    Deadline: dateProp(opportunity.deadline),
    "Linked Contacts": {
      relation: (opportunity.linkedContactIds || []).map((id) => ({ id })),
    },
    Notes: textProp(opportunity.notes),
  };
}
