#!/usr/bin/env node
/**
 * Measures grove frame timing in headless Chrome.
 * Usage: node scripts/measure-fps.mjs [url]
 */
import { spawn } from "node:child_process";
import { createServer } from "node:net";

const url = process.argv[2] || "http://127.0.0.1:5173/?fps=1";

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function freePort() {
  return new Promise((resolve, reject) => {
    const server = createServer();
    server.listen(0, "127.0.0.1", () => {
      const address = server.address();
      const port = typeof address === "object" && address ? address.port : 0;
      server.close(() => resolve(port));
    });
    server.on("error", reject);
  });
}

const port = await freePort();
const chrome = spawn(
  "google-chrome",
  [
    "--headless=new",
    "--disable-gpu-sandbox",
    "--disable-frame-rate-limit",
    "--disable-gpu-vsync",
    "--no-first-run",
    "--no-default-browser-check",
    `--remote-debugging-port=${port}`,
    "--window-size=1440,900",
    "about:blank",
  ],
  { stdio: "ignore" },
);

try {
  let version;
  for (let i = 0; i < 40; i++) {
    try {
      version = await fetch(`http://127.0.0.1:${port}/json/version`).then((r) => r.json());
      break;
    } catch {
      await wait(150);
    }
  }
  if (!version) throw new Error("Chrome debugger did not start");

  const page = await fetch(`http://127.0.0.1:${port}/json/new?${encodeURIComponent(url)}`, {
    method: "PUT",
  }).then((r) => r.json());

  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    ws.addEventListener("open", resolve);
    ws.addEventListener("error", reject);
  });

  let nextId = 0;
  const pending = new Map();
  ws.addEventListener("message", (event) => {
    const msg = JSON.parse(event.data);
    if (msg.id && pending.has(msg.id)) {
      pending.get(msg.id)(msg);
      pending.delete(msg.id);
    }
  });

  function send(method, params = {}) {
    const id = ++nextId;
    ws.send(JSON.stringify({ id, method, params }));
    return new Promise((resolve) => pending.set(id, resolve));
  }

  await send("Runtime.enable");
  await send("Page.enable");
  await wait(4000);
  const result = await send("Runtime.evaluate", {
    expression: "window.__grovePerf || null",
    returnByValue: true,
  });
  const perf = result.result?.result?.value;
  if (!perf) throw new Error("No frame timing was recorded");
  console.log(JSON.stringify({ url, ...perf }, null, 2));
  ws.close();
} finally {
  chrome.kill("SIGKILL");
}
