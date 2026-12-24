#!/usr/bin/env node
/**
 * Creates the three Grove CRM databases under a Notion page.
 *
 * 1. Create a Notion integration and copy its token.
 * 2. Share a parent page with that integration.
 * 3. Put NOTION_TOKEN and NOTION_PARENT_PAGE_ID in crm/app/.env
 * 4. Run: npm run setup:notion
 */
import "dotenv/config";

const NOTION_VERSION = "2022-06-28";
const token = process.env.NOTION_TOKEN?.trim();
const parent = process.env.NOTION_PARENT_PAGE_ID?.trim();

if (!token || !parent) {
  console.error("Missing NOTION_TOKEN or NOTION_PARENT_PAGE_ID in crm/app/.env");
  process.exit(1);
}

async function notion(path, body) {
  const res = await fetch(`https://api.notion.com/v1${path}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Notion-Version": NOTION_VERSION,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || `Notion error ${res.status}`);
  }
  return data;
}

function selectOptions(names) {
  return { select: { options: names.map((name) => ({ name })) } };
}

const contacts = await notion("/databases", {
  parent: { type: "page_id", page_id: parent },
  title: [{ type: "text", text: { content: "Grove Contacts" } }],
  properties: {
    Name: { title: {} },
    Company: { rich_text: {} },
    Role: { rich_text: {} },
    Stage: selectOptions(["New", "Active", "Waiting", "Ally", "Resting"]),
    "Growth Level": selectOptions(["Seed", "Sprout", "Sapling", "Tree", "Ancient Tree"]),
    "Last Contact": { date: {} },
    "Next Follow-up": { date: {} },
    Source: { rich_text: {} },
    Notes: { rich_text: {} },
  },
});

const opportunities = await notion("/databases", {
  parent: { type: "page_id", page_id: parent },
  title: [{ type: "text", text: { content: "Grove Opportunities" } }],
  properties: {
    Name: { title: {} },
    Company: { rich_text: {} },
    Stage: selectOptions(["Sprouting", "Growing", "Interviewing", "Offer", "Resting"]),
    Deadline: { date: {} },
    "Linked Contacts": {
      relation: { database_id: contacts.id, single_property: {} },
    },
    Notes: { rich_text: {} },
  },
});

const interactions = await notion("/databases", {
  parent: { type: "page_id", page_id: parent },
  title: [{ type: "text", text: { content: "Grove Interactions" } }],
  properties: {
    Summary: { title: {} },
    Date: { date: {} },
    Contact: { relation: { database_id: contacts.id, single_property: {} } },
    Type: selectOptions(["Message sent", "Reply received", "Meeting held", "Follow-up", "Note", "Research"]),
    "XP Earned": { number: { format: "number" } },
  },
});

console.log("Created Grove CRM databases. Add these to crm/app/.env:\n");
console.log(`NOTION_CONTACTS_DATABASE_ID=${contacts.id}`);
console.log(`NOTION_OPPORTUNITIES_DATABASE_ID=${opportunities.id}`);
console.log(`NOTION_INTERACTIONS_DATABASE_ID=${interactions.id}`);
console.log("\nThen restart the app with npm run dev.");
