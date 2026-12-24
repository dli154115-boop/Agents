import "dotenv/config";
import express from "express";
import { createServer as createHttpServer } from "node:http";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  createContact,
  createInteraction,
  createOpportunity,
  currentMode,
  deleteContact,
  deleteInteraction,
  deleteOpportunity,
  getBootstrap,
  updateContact,
  updateKeeperName,
  updateOpportunity,
} from "./store.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const port = Number(process.env.PORT || 5173);
const isProd = process.env.NODE_ENV === "production";

const app = express();
app.disable("x-powered-by");
app.use(express.json({ limit: "200kb" }));

function sendError(res, error) {
  const status = error.status || 500;
  res.status(status).json({ error: error.message || "Something went wrong" });
}

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, mode: currentMode() });
});

app.get("/api/bootstrap", async (_req, res) => {
  try {
    res.json(await getBootstrap());
  } catch (error) {
    sendError(res, error);
  }
});

app.post("/api/contacts", async (req, res) => {
  try {
    res.json(await createContact(req.body || {}));
  } catch (error) {
    sendError(res, error);
  }
});

app.patch("/api/contacts/:id", async (req, res) => {
  try {
    res.json(await updateContact(req.params.id, req.body || {}));
  } catch (error) {
    sendError(res, error);
  }
});

app.delete("/api/contacts/:id", async (req, res) => {
  try {
    res.json(await deleteContact(req.params.id, req.body?.confirm === true));
  } catch (error) {
    sendError(res, error);
  }
});

app.post("/api/opportunities", async (req, res) => {
  try {
    res.json(await createOpportunity(req.body || {}));
  } catch (error) {
    sendError(res, error);
  }
});

app.patch("/api/opportunities/:id", async (req, res) => {
  try {
    res.json(await updateOpportunity(req.params.id, req.body || {}));
  } catch (error) {
    sendError(res, error);
  }
});

app.delete("/api/opportunities/:id", async (req, res) => {
  try {
    res.json(await deleteOpportunity(req.params.id, req.body?.confirm === true));
  } catch (error) {
    sendError(res, error);
  }
});

app.post("/api/interactions", async (req, res) => {
  try {
    res.json(await createInteraction(req.body || {}));
  } catch (error) {
    sendError(res, error);
  }
});

app.delete("/api/interactions/:id", async (req, res) => {
  try {
    res.json(await deleteInteraction(req.params.id, req.body?.confirm === true));
  } catch (error) {
    sendError(res, error);
  }
});

app.patch("/api/progress", async (req, res) => {
  try {
    res.json(await updateKeeperName(req.body?.keeperName));
  } catch (error) {
    sendError(res, error);
  }
});

const httpServer = createHttpServer(app);

if (isProd) {
  app.use(express.static(join(root, "dist")));
  app.get("*", (_req, res) => {
    res.sendFile(join(root, "dist", "index.html"));
  });
} else {
  const { createServer } = await import("vite");
  const vite = await createServer({
    root,
    server: { middlewareMode: true, hmr: { server: httpServer } },
    appType: "spa",
  });
  app.use(vite.middlewares);
}

httpServer.listen(port, "0.0.0.0", () => {
  console.log(`Grove CRM running at http://127.0.0.1:${port} (${currentMode()} mode)`);
});
