import "./styles.css";
import { api } from "./api";
import { characterBubbles, groveReport, levelFromXp, questLabel, todayISO } from "./game";
import { GroveScene } from "./grove";
import type { Bootstrap, Contact, Opportunity, View } from "./types";

const GROWTH = ["Seed", "Sprout", "Sapling", "Tree", "Ancient Tree"];
const CONTACT_STAGES = ["New", "Active", "Waiting", "Ally", "Resting"];
const OPP_STAGES = ["Sprouting", "Growing", "Interviewing", "Offer", "Resting"];
const INTERACTION_TYPES = ["Message sent", "Reply received", "Meeting held", "Follow-up", "Note", "Research"];

const app = document.querySelector<HTMLDivElement>("#app")!;
app.innerHTML = `
  <canvas class="grove-canvas" id="grove"></canvas>
  <div class="hud">
    <div class="brand">
      <h1>Grove CRM</h1>
      <p id="keeper-line">A quiet garden for your people</p>
    </div>
    <div class="stat">
      <div class="stat-row"><span id="level-label">Level 1 Wanderer</span><span id="xp-label">0 XP</span></div>
      <div class="xp-track"><div class="xp-fill" id="xp-fill"></div></div>
    </div>
    <div class="quest"><strong>Daily quest</strong><span id="quest-label">0 / 3</span></div>
    <div class="quest"><strong>Streak</strong><span id="streak-label">0 days</span></div>
    <div class="mode-pill"><strong>Mode</strong><span id="mode-label">Demo</span></div>
  </div>
  <div class="today" id="today"></div>
  <div class="bubble" id="bubble-pip"></div>
  <div class="bubble" id="bubble-moss"></div>
  <div class="bubble" id="bubble-bramble"></div>
  <div class="bubble" id="bubble-fern"></div>
  <aside class="panel" id="panel">
    <header><h2 id="panel-title">Contacts</h2><button class="ghost" id="panel-close">Close</button></header>
    <div class="body" id="panel-body"></div>
  </aside>
  <nav class="dock">
    <button data-view="grove" class="active">Grove</button>
    <button data-view="contacts">Contacts</button>
    <button data-view="pipeline">Pipeline</button>
    <button data-view="journal">Journal</button>
    <button data-view="settings">Setup</button>
    <button id="add-contact" class="primary">Plant a seed</button>
  </nav>
  <div class="toast" id="toast"></div>
  <div class="banner" id="banner"></div>
  <div class="fps" id="fps"></div>
  <div class="celebrate" id="celebrate"><div class="card-pop"><h2 id="celebrate-title">Level up</h2><p id="celebrate-body"></p><button class="primary" id="celebrate-close">Continue</button></div></div>
  <div class="modal" id="modal"><div class="sheet" id="modal-sheet"></div></div>
`;

const canvas = document.querySelector<HTMLCanvasElement>("#grove")!;
const scene = new GroveScene(canvas);
scene.bubbleEls = {
  pip: document.querySelector("#bubble-pip"),
  moss: document.querySelector("#bubble-moss"),
  bramble: document.querySelector("#bubble-bramble"),
  fern: document.querySelector("#bubble-fern"),
};

let state: Bootstrap | null = null;
let view: View = "grove";
let selectedContactId: string | null = null;
let lastAction = "";
let showFps = new URLSearchParams(location.search).has("fps");

function $(id: string) {
  return document.getElementById(id)!;
}

function toast(message: string) {
  const el = $("toast");
  el.textContent = message;
  el.classList.add("show");
  window.setTimeout(() => el.classList.remove("show"), 1800);
}

function celebrate(title: string, body: string) {
  $("celebrate-title").textContent = title;
  $("celebrate-body").textContent = body;
  $("celebrate").classList.add("show");
}

function confirmDelete(label: string) {
  return new Promise<boolean>((resolve) => {
    const modal = $("modal");
    $("modal-sheet").innerHTML = `
      <h2>Remove this row?</h2>
      <p>${label} This asks first, and Notion rows are archived rather than silently erased.</p>
      <div class="actions">
        <button class="danger" id="confirm-yes">Yes, remove</button>
        <button class="ghost" id="confirm-no">Keep it</button>
      </div>`;
    modal.classList.add("show");
    $("confirm-yes").onclick = () => {
      modal.classList.remove("show");
      resolve(true);
    };
    $("confirm-no").onclick = () => {
      modal.classList.remove("show");
      resolve(false);
    };
  });
}

function plantSrc(level: string) {
  const key = level === "Ancient Tree" ? "ancient" : level.toLowerCase();
  return `/art/plant-${key}.png`;
}

function contactName(id: string) {
  return state?.contacts.find((c) => c.id === id)?.name || "Unknown";
}

function shortName(name: string) {
  const parts = name.trim().split(/\s+/);
  if (parts.length > 1 && /^(sample|demo)$/i.test(parts[0])) return parts[1];
  return parts[0] || name;
}

function renderHud() {
  if (!state) return;
  const level = levelFromXp(state.progress.xp);
  $("keeper-line").textContent = `${state.progress.keeperName || "Grove keeper"} · ${state.contacts.length} plants growing`;
  $("level-label").textContent = `Level ${level.level} ${level.title}`;
  $("xp-label").textContent = `${state.progress.xp} XP`;
  ($("xp-fill") as HTMLDivElement).style.width = `${(level.into / level.next) * 100}%`;
  $("quest-label").textContent = questLabel(state.progress);
  $("streak-label").textContent = `${state.progress.streak || 0} day${state.progress.streak === 1 ? "" : "s"}`;
  $("mode-label").textContent = state.mode === "notion" ? "Notion" : "Demo sample";
  const banner = $("banner");
  if (state.error) {
    banner.textContent = state.error;
    banner.classList.add("show");
  } else banner.classList.remove("show");
}

function renderBubbles() {
  if (!state) return;
  const bubbles = characterBubbles(state.contacts, state.opportunities, lastAction);
  $("bubble-pip").textContent = bubbles.pip;
  $("bubble-moss").textContent = bubbles.moss;
  $("bubble-bramble").textContent = bubbles.bramble;
  $("bubble-fern").textContent = bubbles.fern;
}

function renderToday() {
  if (!state) return;
  const report = groveReport(state.contacts, state.opportunities);
  $("today").innerHTML = `
    <h2>Today in the grove</h2>
    <table>
      ${report.rows
        .map(
          (row) => `<tr><td><strong>${escapeHtml(row.contact.name)}</strong><br>${escapeHtml(row.why)}</td><td>${escapeHtml(row.action)}</td></tr>`,
        )
        .join("")}
    </table>`;
  $("today").classList.toggle("hidden", view !== "grove");
}

function setView(next: View) {
  view = next;
  document.querySelectorAll(".dock [data-view]").forEach((btn) => {
    btn.classList.toggle("active", (btn as HTMLElement).dataset.view === next);
  });
  $("today").classList.toggle("hidden", next !== "grove");
  const panel = $("panel");
  if (next === "grove") {
    panel.classList.remove("open");
    return;
  }
  panel.classList.add("open");
  renderPanel();
}

function renderPanel() {
  if (!state) return;
  const body = $("panel-body");
  if (view === "contacts") {
    $("panel-title").textContent = selectedContactId ? "Contact" : "Contacts";
    const selected = state.contacts.find((c) => c.id === selectedContactId);
    body.innerHTML = selected ? contactDetail(selected) : contactList();
    bindContactPanel();
  } else if (view === "pipeline") {
    $("panel-title").textContent = "Opportunity path";
    body.innerHTML = pipelineView();
    bindPipeline();
  } else if (view === "journal") {
    $("panel-title").textContent = "Grove journal";
    body.innerHTML = journalView();
    bindJournal();
  } else if (view === "settings") {
    $("panel-title").textContent = "Setup";
    body.innerHTML = settingsView();
    bindSettings();
  }
}

function contactList() {
  if (!state) return "";
  return `<div class="list">${state.contacts
    .map(
      (c) => `<article class="card">
        <img src="${plantSrc(c.growthLevel)}" alt="" />
        <button class="linkish" data-open="${escapeAttr(c.id)}"><strong>${escapeHtml(c.name)}</strong><span>${escapeHtml(c.company)} · ${escapeHtml(c.growthLevel)}</span></button>
      </article>`,
    )
    .join("")}</div>
    <div class="actions"><button class="primary" id="new-contact">Add contact</button></div>`;
}

function contactDetail(contact: Contact) {
  const notes = state?.interactions.filter((i) => i.contactId === contact.id) || [];
  return `
    <form class="stack" id="contact-form">
      <label>Name<input name="name" value="${escapeAttr(contact.name)}" required /></label>
      <div class="row">
        <label>Company<input name="company" value="${escapeAttr(contact.company)}" /></label>
        <label>Role<input name="role" value="${escapeAttr(contact.role)}" /></label>
      </div>
      <div class="row">
        <label>Stage<select name="stage">${CONTACT_STAGES.map((s) => `<option ${s === contact.stage ? "selected" : ""}>${s}</option>`).join("")}</select></label>
        <label>Growth<select name="growthLevel">${GROWTH.map((s) => `<option ${s === contact.growthLevel ? "selected" : ""}>${s}</option>`).join("")}</select></label>
      </div>
      <div class="row">
        <label>Last contact<input type="date" name="lastContact" value="${contact.lastContact || ""}" /></label>
        <label>Next follow-up<input type="date" name="nextFollowUp" value="${contact.nextFollowUp || ""}" /></label>
      </div>
      <label>Source<input name="source" value="${escapeAttr(contact.source)}" /></label>
      <label>Notes<textarea name="notes">${escapeHtml(contact.notes)}</textarea></label>
      <div class="actions">
        <button class="primary" type="submit">Save</button>
        <button class="ghost" type="button" id="log-here">Log interaction</button>
        <button class="danger" type="button" id="delete-contact">Remove</button>
        <button class="ghost" type="button" id="back-list">Back</button>
      </div>
    </form>
    <h3>Recent notes</h3>
    <div class="list">${notes
      .map((n) => `<article class="card"><div><strong>${escapeHtml(n.type)}</strong><span>${escapeHtml(n.date)} · ${escapeHtml(n.summary)}</span></div></article>`)
      .join("")}</div>`;
}

function pipelineView() {
  if (!state) return "";
  return `<div class="kanban">${OPP_STAGES.map((stage) => {
    const items = state!.opportunities.filter((o) => o.stage === stage);
    return `<section class="lane"><h3>${stage}</h3>${items
      .map(
        (o) => `<article class="card opp-card"><div><strong>${escapeHtml(o.name)}</strong><span>${escapeHtml(o.company)}${o.deadline ? " · " + escapeHtml(o.deadline) : ""}</span>
        ${o.notes ? `<span>${escapeHtml(o.notes)}</span>` : ""}
        ${(o.linkedContactIds || []).length ? `<span>With ${o.linkedContactIds.map((id) => escapeHtml(contactName(id))).join(", ")}</span>` : ""}</div>
        <div class="opp-actions"><select data-move="${escapeAttr(o.id)}">${OPP_STAGES.map((s) => `<option ${s === o.stage ? "selected" : ""}>${s}</option>`).join("")}</select>
        <button class="ghost" type="button" data-del-opp="${escapeAttr(o.id)}">Remove</button></div></article>`,
      )
      .join("")}</section>`;
  }).join("")}</div>
  <form class="stack" id="opp-form" style="margin-top:12px">
    <label>New opportunity<input name="name" required /></label>
    <label>Company<input name="company" /></label>
    <label>Deadline<input type="date" name="deadline" /></label>
    <label>Linked contact<select name="linkedContactId"><option value="">None</option>${state.contacts.map((c) => `<option value="${escapeAttr(c.id)}">${escapeHtml(c.name)}</option>`).join("")}</select></label>
    <label>Notes<textarea name="notes"></textarea></label>
    <button class="primary" type="submit">Add to pipeline</button>
  </form>`;
}

function journalView() {
  if (!state) return "";
  return `<form class="stack" id="journal-form">
      <label>Contact<select name="contactId">${state.contacts.map((c) => `<option value="${escapeAttr(c.id)}">${escapeHtml(c.name)}</option>`).join("")}</select></label>
      <label>Type<select name="type">${INTERACTION_TYPES.map((t) => `<option>${t}</option>`).join("")}</select></label>
      <label>Date<input type="date" name="date" value="${todayISO()}" /></label>
      <label>Summary<textarea name="summary" placeholder="What happened?"></textarea></label>
      <label>Next follow-up<input type="date" name="nextFollowUp" /></label>
      <button class="primary" type="submit">Log interaction</button>
    </form>
    <div class="list" style="margin-top:12px">${state.interactions
      .map(
        (i) => `<article class="card"><div style="flex:1"><strong>${escapeHtml(contactName(i.contactId))} · ${escapeHtml(i.type)}</strong><span>${escapeHtml(i.date)} · ${escapeHtml(i.summary)} · ${i.xpEarned} XP</span></div>
        <button class="ghost" data-del-int="${escapeAttr(i.id)}">Remove</button></article>`,
      )
      .join("")}</div>`;
}

function settingsView() {
  return `<div class="stack">
    <p>Demo mode uses clearly fake sample people so you can try the grove without Notion. Connect Notion when you are ready; the token stays on the server.</p>
    <p><strong>Current mode:</strong> ${state?.mode === "notion" ? "Notion" : "Demo sample data"}</p>
    <ol>
      <li>Create a Notion integration and copy the token.</li>
      <li>Share a parent page with that integration.</li>
      <li>Copy <code>.env.example</code> to <code>.env</code> and add the token plus page ID.</li>
      <li>Run <code>npm run setup:notion</code> and paste the printed database IDs into <code>.env</code>.</li>
      <li>Restart with <code>npm run dev</code>.</li>
    </ol>
    <label>Show FPS overlay <input type="checkbox" id="fps-toggle" ${showFps ? "checked" : ""} /></label>
    <p>Press F to toggle the overlay. Motion eases if your system asks for reduced motion.</p>
  </div>`;
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]!);
}
function escapeAttr(value: string) {
  return escapeHtml(value);
}

function formData(form: HTMLFormElement) {
  return Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
}

function bindContactPanel() {
  document.querySelectorAll<HTMLButtonElement>("[data-open]").forEach((btn) => {
    btn.onclick = () => {
      selectedContactId = btn.dataset.open || null;
      renderPanel();
    };
  });
  $("new-contact")?.addEventListener("click", () => openNewContact());
  $("back-list")?.addEventListener("click", () => {
    selectedContactId = null;
    renderPanel();
  });
  $("log-here")?.addEventListener("click", () => {
    setView("journal");
    const select = document.querySelector<HTMLSelectElement>("#journal-form [name=contactId]");
    if (select && selectedContactId) select.value = selectedContactId;
  });
  $("contact-form")?.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!selectedContactId) return;
    const body = formData(event.target as HTMLFormElement);
    await api.updateContact(selectedContactId, body);
    lastAction = `fern:Fern: Updated notes for ${body.name} 🦉`;
    await refresh();
    toast("Contact saved");
  });
  $("delete-contact")?.addEventListener("click", async () => {
    if (!selectedContactId) return;
    const ok = await confirmDelete("Remove this contact from the grove?");
    if (!ok) return;
    await api.deleteContact(selectedContactId);
    selectedContactId = null;
    lastAction = "";
    await refresh();
  });
}

function bindPipeline() {
  document.querySelectorAll<HTMLSelectElement>("[data-move]").forEach((select) => {
    select.onchange = async () => {
      const opp = state?.opportunities.find((o) => o.id === select.dataset.move);
      if (!opp) return;
      const result = await api.updateOpportunity(opp.id, { ...opp, stage: select.value });
      lastAction = `bramble:Bramble: Moving ${opp.company || opp.name} to ${select.value} 🏮`;
      await refresh(result.progress);
      toast(`Moved to ${select.value}`);
      if (result.questJustCompleted) celebrate("Daily quest complete", "Three meaningful actions. The grove feels tended.");
    };
  });
  $("opp-form")?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const body = formData(event.target as HTMLFormElement);
    await api.createOpportunity({
      name: body.name,
      company: body.company,
      deadline: body.deadline,
      notes: body.notes,
      linkedContactIds: body.linkedContactId ? [body.linkedContactId] : [],
    });
    lastAction = "bramble:Bramble: Hung a new lantern on the path 🏮";
    await refresh();
    toast("Lantern added");
  });
  document.querySelectorAll<HTMLButtonElement>("[data-del-opp]").forEach((btn) => {
    btn.onclick = async () => {
      const ok = await confirmDelete("Remove this opportunity from the path?");
      if (!ok || !btn.dataset.delOpp) return;
      await api.deleteOpportunity(btn.dataset.delOpp);
      await refresh();
    };
  });
}

function bindJournal() {
  $("journal-form")?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const body = formData(event.target as HTMLFormElement);
    const result = await api.createInteraction(body);
    const first = shortName(contactName(body.contactId));
    if (body.type === "Message sent") lastAction = `pip:Pip: Flying a draft to ${first} ✉️`;
    else if (body.type === "Follow-up") lastAction = `moss:Moss: Watered ${first}'s plant 🌱`;
    else if (body.type === "Meeting held") lastAction = `bramble:Bramble: A meeting lantern for ${first} 🏮`;
    else if (body.type === "Reply received") lastAction = `pip:Pip: ${first} wrote back ✉️`;
    else lastAction = `fern:Fern: Wrote a note about ${first} 🦉`;
    await refresh(result.progress);
    toast(`${result.xpGained >= 0 ? "+" : ""}${result.xpGained} XP`);
    if (result.levelUp) celebrate("Level up", `You are now ${levelFromXp(result.progress.xp).title}.`);
    else if (result.questJustCompleted) celebrate("Daily quest complete", "Three meaningful actions. The grove feels tended.");
  });
  document.querySelectorAll<HTMLButtonElement>("[data-del-int]").forEach((btn) => {
    btn.onclick = async () => {
      const ok = await confirmDelete("Remove this journal entry?");
      if (!ok || !btn.dataset.delInt) return;
      await api.deleteInteraction(btn.dataset.delInt);
      await refresh();
    };
  });
}

function bindSettings() {
  $("fps-toggle")?.addEventListener("change", (event) => {
    showFps = (event.target as HTMLInputElement).checked;
    $("fps").classList.toggle("show", showFps);
    scene.setFpsVisible(showFps, $("fps"));
  });
}

function openNewContact() {
  selectedContactId = null;
  setView("contacts");
  $("panel-title").textContent = "Plant a seed";
  $("panel-body").innerHTML = `
    <form class="stack" id="new-contact-form">
      <label>Name<input name="name" required /></label>
      <div class="row">
        <label>Company<input name="company" /></label>
        <label>Role<input name="role" /></label>
      </div>
      <label>Source<input name="source" /></label>
      <label>Next follow-up<input type="date" name="nextFollowUp" /></label>
      <label>Notes<textarea name="notes"></textarea></label>
      <div class="actions"><button class="primary" type="submit">Plant seed</button></div>
    </form>`;
  $("new-contact-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const result = await api.createContact({
      ...formData(event.target as HTMLFormElement),
      growthLevel: "Seed",
      stage: "New",
    });
    lastAction = `pip:Pip: A new seed for ${shortName(result.contact.name)} ✉️`;
    selectedContactId = result.contact.id;
    await refresh(result.progress);
    toast(`+${result.xpGained} XP`);
    if (result.levelUp) celebrate("Level up", `You are now ${levelFromXp(result.progress.xp).title}.`);
    else if (result.questJustCompleted) celebrate("Daily quest complete", "Three meaningful actions. The grove feels tended.");
  });
}

async function refresh(progress?: Bootstrap["progress"]) {
  const next = await api.bootstrap();
  if (progress && typeof progress.xp === "number") next.progress = progress;
  state = next;
  scene.setContacts(state.contacts);
  renderHud();
  renderBubbles();
  renderToday();
  if (view !== "grove") renderPanel();
}

async function boot() {
  await scene.load();
  scene.start();
  scene.setFpsVisible(showFps, $("fps"));
  $("fps").classList.toggle("show", showFps);
  await refresh();
  setView("grove");
}

document.querySelectorAll<HTMLButtonElement>(".dock [data-view]").forEach((btn) => {
  btn.onclick = () => setView((btn.dataset.view || "grove") as View);
});
$("add-contact").onclick = () => openNewContact();
$("panel-close").onclick = () => setView("grove");
$("celebrate-close").onclick = () => $("celebrate").classList.remove("show");

window.addEventListener("resize", () => scene.resize());
window.addEventListener("pointermove", (event) => {
  scene.setPointer(event.clientX / window.innerWidth, event.clientY / window.innerHeight);
});
canvas.addEventListener("click", (event) => {
  const contact = scene.hitPlant(event.clientX, event.clientY);
  if (!contact) return;
  selectedContactId = contact.id;
  setView("contacts");
});
window.addEventListener("keydown", (event) => {
  const target = event.target as HTMLElement | null;
  if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT" || target.isContentEditable)) {
    return;
  }
  if (event.key === "f" || event.key === "F") {
    showFps = !showFps;
    $("fps").classList.toggle("show", showFps);
    scene.setFpsVisible(showFps, $("fps"));
  }
});

boot().catch((error) => {
  $("banner").textContent = error.message;
  $("banner").classList.add("show");
});
