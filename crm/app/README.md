# Grove CRM

Grove CRM is a cozy garden for your contacts. People grow as plants, four original grove characters tell you what needs care, and your notes can live in Notion.

This app starts in **demo mode** with clearly fake sample names, so you can try it before connecting Notion.

## What you need

- [Node.js](https://nodejs.org/) 20 or newer
- A terminal

## Run it on your computer

1. Open a terminal.
2. Go into this folder:

```bash
cd crm/app
```

3. Install the app once:

```bash
npm install
```

4. Start it:

```bash
npm run dev
```

5. Open [http://127.0.0.1:5173](http://127.0.0.1:5173) in your browser.

You should see the grove, the four characters, and sample plants. Demo changes are saved on your computer in a local `.data` folder.

To see the frame-rate overlay, add `?fps=1` to the address, or press **F**.

## Connect Notion (optional)

Notion stays the source of truth. The secret token is used only by the small server in this folder. It is never sent to the browser.

1. In Notion, open [My integrations](https://www.notion.so/my-integrations) and create an internal integration. Copy the token.
2. Create an empty Notion page, for example **Grove CRM**.
3. Open that page, click **•••**, then **Connections**, and add your integration.
4. Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

5. Paste the token into `NOTION_TOKEN`.
6. Paste the page ID into `NOTION_PARENT_PAGE_ID`. The ID is the long string at the end of the page URL.
7. Create the three databases:

```bash
npm run setup:notion
```

8. Copy the three printed IDs into `.env`.
9. Restart the app with `npm run dev`.

The databases use these fields:

- **Contacts:** Name, Company, Role, Stage, Growth Level, Last Contact, Next Follow-up, Source, Notes
- **Opportunities:** Name, Company, Stage, Deadline, Linked Contacts, Notes
- **Interactions:** Date, Contact, Type, Summary, XP Earned

If you already have databases, share them with the integration and put their IDs in `.env` instead of running the setup script. Keep the same field names.

## Everyday use

- **Grove:** see plants, character bubbles, XP, the daily quest, and today's list
- **Contacts:** add, edit, or open a person
- **Pipeline:** move opportunities between stages
- **Journal:** log a message, reply, meeting, or follow-up
- **Plant a seed:** add a new contact

The app never sends a message for you. Removing a row always asks first.

## XP rules

- New contact: +10
- Message sent: +15
- Reply received: +25
- Meeting held: +50
- Follow-up on time: +10
- Overdue follow-up: -5
- A new level every 200 XP
- Daily quest: 3 meaningful actions

## Production build

```bash
npm run build
npm start
```
