import type { Contact } from "./types";

type Sprite = HTMLImageElement;

type CharacterId = "pip" | "moss" | "bramble" | "fern";

type Character = {
  id: CharacterId;
  x: number;
  y: number;
  tx: number;
  ty: number;
  homeX: number;
  homeY: number;
  scale: number;
  bob: number;
  sprite: Sprite | null;
};

type Mote = { x: number; y: number; r: number; vx: number; vy: number; a: number; tw: number };

type PlantSpot = { contact: Contact; x: number; y: number; scale: number };

const PLANT_SRC: Record<string, string> = {
  Seed: "/art/plant-seed.png",
  Sprout: "/art/plant-sprout.png",
  Sapling: "/art/plant-sapling.png",
  Tree: "/art/plant-tree.png",
  "Ancient Tree": "/art/plant-ancient.png",
};

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load ${src}`));
    img.src = src;
  });
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

export class GroveScene {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  private day: Sprite | null = null;
  private dusk: Sprite | null = null;
  private plants = new Map<string, Sprite>();
  private characters: Character[] = [];
  private motes: Mote[] = [];
  private spots: PlantSpot[] = [];
  private contacts: Contact[] = [];
  private raf = 0;
  private last = 0;
  private time = 0;
  private width = 0;
  private height = 0;
  private dpr = 1;
  private pointerX = 0.5;
  private pointerY = 0.5;
  private reduced = false;
  private running = false;
  private fpsEl: HTMLElement | null = null;
  private showFps = false;
  private frames = 0;
  private fpsWindow = 0;
  private frameTimes: number[] = [];
  private workTimes: number[] = [];
  onPlantClick: ((contact: Contact) => void) | null = null;
  bubbleEls: Record<CharacterId, HTMLElement | null> = {
    pip: null,
    moss: null,
    bramble: null,
    fern: null,
  };

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const ctx = canvas.getContext("2d", { alpha: false, desynchronized: true });
    if (!ctx) throw new Error("Canvas unsupported");
    this.ctx = ctx;
    this.reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  async load() {
    const [day, dusk, pip, moss, bramble, fern, ...plantImgs] = await Promise.all([
      loadImage("/art/grove-day.webp"),
      loadImage("/art/grove-dusk.webp"),
      loadImage("/art/pip.png"),
      loadImage("/art/moss.png"),
      loadImage("/art/bramble.png"),
      loadImage("/art/fern.png"),
      loadImage("/art/plant-seed.png"),
      loadImage("/art/plant-sprout.png"),
      loadImage("/art/plant-sapling.png"),
      loadImage("/art/plant-tree.png"),
      loadImage("/art/plant-ancient.png"),
    ]);
    this.day = day;
    this.dusk = dusk;
    this.plants.set("Seed", plantImgs[0]);
    this.plants.set("Sprout", plantImgs[1]);
    this.plants.set("Sapling", plantImgs[2]);
    this.plants.set("Tree", plantImgs[3]);
    this.plants.set("Ancient Tree", plantImgs[4]);
    this.characters = [
      { id: "pip", x: 0.2, y: 0.5, tx: 0.2, ty: 0.5, homeX: 0.2, homeY: 0.5, scale: 0.18, bob: 0, sprite: pip },
      { id: "moss", x: 0.14, y: 0.8, tx: 0.14, ty: 0.8, homeX: 0.14, homeY: 0.8, scale: 0.2, bob: 1.2, sprite: moss },
      { id: "bramble", x: 0.8, y: 0.76, tx: 0.8, ty: 0.76, homeX: 0.8, homeY: 0.76, scale: 0.24, bob: 2.1, sprite: bramble },
      { id: "fern", x: 0.78, y: 0.48, tx: 0.78, ty: 0.48, homeX: 0.78, homeY: 0.48, scale: 0.2, bob: 0.6, sprite: fern },
    ];
    this.motes = Array.from({ length: 46 }, () => this.makeMote(true));
  }

  setContacts(contacts: Contact[]) {
    this.contacts = contacts;
    this.layoutPlants();
    this.assignWork();
  }

  setFpsVisible(visible: boolean, el: HTMLElement | null) {
    this.showFps = visible;
    this.fpsEl = el;
  }

  getPerf() {
    const samples = this.frameTimes.slice(-240);
    const work = this.workTimes.slice(-240);
    if (!samples.length) return { fps: 0, avgMs: 0, p95Ms: 0, maxMs: 0, workAvgMs: 0, workP95Ms: 0 };
    const avg = samples.reduce((a, b) => a + b, 0) / samples.length;
    const sorted = [...samples].sort((a, b) => a - b);
    const p95 = sorted[Math.floor(sorted.length * 0.95)] || 0;
    const workAvg = work.reduce((a, b) => a + b, 0) / Math.max(1, work.length);
    const workSorted = [...work].sort((a, b) => a - b);
    return {
      fps: avg > 0 ? 1000 / avg : 0,
      avgMs: avg,
      p95Ms: p95,
      maxMs: sorted[sorted.length - 1] || 0,
      workAvgMs: workAvg,
      workP95Ms: workSorted[Math.floor(workSorted.length * 0.95)] || 0,
      workMaxMs: workSorted[workSorted.length - 1] || 0,
      samples: samples.length,
    };
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.resize();
    this.last = performance.now();
    const loop = (now: number) => {
      if (!this.running) return;
      const dt = Math.min(0.05, (now - this.last) / 1000);
      this.last = now;
      this.time += dt;
      this.frameTimes.push(dt * 1000);
      if (this.frameTimes.length > 360) this.frameTimes.shift();
      const workStart = performance.now();
      this.update(dt);
      this.draw();
      this.workTimes.push(performance.now() - workStart);
      if (this.workTimes.length > 360) this.workTimes.shift();
      this.tickFps(dt);
      this.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
  }

  stop() {
    this.running = false;
    cancelAnimationFrame(this.raf);
  }

  resize() {
    const rect = this.canvas.getBoundingClientRect();
    this.width = Math.max(1, rect.width);
    this.height = Math.max(1, rect.height);
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.round(this.width * this.dpr);
    this.canvas.height = Math.round(this.height * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.layoutPlants();
  }

  setPointer(nx: number, ny: number) {
    this.pointerX = nx;
    this.pointerY = ny;
  }

  hitPlant(clientX: number, clientY: number) {
    const rect = this.canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    for (let i = this.spots.length - 1; i >= 0; i--) {
      const spot = this.spots[i];
      const img = this.plants.get(spot.contact.growthLevel) || this.plants.get("Seed");
      if (!img) continue;
      const h = this.height * 0.16 * spot.scale;
      const w = (img.width / img.height) * h;
      if (x >= spot.x - w / 2 && x <= spot.x + w / 2 && y >= spot.y - h && y <= spot.y + 8) {
        return spot.contact;
      }
    }
    return null;
  }

  private makeMote(anywhere: boolean): Mote {
    return {
      x: Math.random(),
      y: anywhere ? Math.random() : 1.05,
      r: 0.8 + Math.random() * 2.2,
      vx: (Math.random() - 0.5) * 0.02,
      vy: -0.015 - Math.random() * 0.03,
      a: 0.25 + Math.random() * 0.55,
      tw: Math.random() * Math.PI * 2,
    };
  }

  private layoutPlants() {
    const n = this.contacts.length;
    this.spots = this.contacts.map((contact, i) => {
      const t = n === 1 ? 0.5 : i / Math.max(1, n - 1);
      const x = 0.3 + t * 0.4;
      const row = i % 2;
      const y = 0.78 + row * 0.08;
      const scale =
        contact.growthLevel === "Ancient Tree"
          ? 1.25
          : contact.growthLevel === "Tree"
            ? 1.1
            : contact.growthLevel === "Sapling"
              ? 0.95
              : contact.growthLevel === "Sprout"
                ? 0.8
                : 0.7;
      return { contact, x: x * this.width, y: y * this.height, scale };
    });
  }

  private assignWork() {
    const due = this.contacts.find((c) => c.nextFollowUp && c.nextFollowUp <= new Date().toISOString().slice(0, 10));
    const seed = this.contacts.find((c) => !c.lastContact) || this.contacts[0];
    const spotFor = (contact?: Contact) => this.spots.find((s) => s.contact.id === contact?.id);
    const mossSpot = spotFor(due) || spotFor(seed);
    const pipSpot = spotFor(seed);
    const fernSpot = this.spots[Math.min(2, this.spots.length - 1)];
    const brambleSpot = this.spots[Math.max(0, this.spots.length - 2)];
    for (const ch of this.characters) {
      if (ch.id === "moss" && mossSpot) {
        ch.tx = Math.max(0.12, mossSpot.x / this.width - 0.07);
        ch.ty = Math.min(0.84, mossSpot.y / this.height + 0.01);
      } else if (ch.id === "pip" && pipSpot) {
        ch.tx = Math.max(0.16, pipSpot.x / this.width - 0.04);
        ch.ty = Math.max(0.46, pipSpot.y / this.height - 0.24);
      } else if (ch.id === "fern" && fernSpot) {
        ch.tx = Math.min(0.82, fernSpot.x / this.width + 0.1);
        ch.ty = 0.48;
      } else if (ch.id === "bramble" && brambleSpot) {
        ch.tx = Math.min(0.82, brambleSpot.x / this.width + 0.08);
        ch.ty = Math.min(0.78, brambleSpot.y / this.height);
      } else {
        ch.tx = ch.homeX;
        ch.ty = ch.homeY;
      }
    }
  }

  private update(dt: number) {
    const follow = this.reduced ? 1 : 1 - Math.exp(-dt * 2.4);
    for (const ch of this.characters) {
      ch.x = lerp(ch.x, ch.tx, follow);
      ch.y = lerp(ch.y, ch.ty, follow);
    }
    if (this.reduced) return;
    for (const mote of this.motes) {
      mote.x += mote.vx * dt * 8;
      mote.y += mote.vy * dt * 8;
      mote.tw += dt * 2.2;
      if (mote.y < -0.05 || mote.x < -0.05 || mote.x > 1.05) Object.assign(mote, this.makeMote(false));
    }
  }

  private duskAmount() {
    const hour = new Date().getHours() + new Date().getMinutes() / 60;
    if (hour >= 19 || hour < 6) return 1;
    if (hour >= 17) return (hour - 17) / 2;
    if (hour < 8) return 1 - (hour - 6) / 2;
    return 0;
  }

  private drawCover(img: Sprite, ox: number, oy: number) {
    const scale = Math.max(this.width / img.width, this.height / img.height) * 1.08;
    const w = img.width * scale;
    const h = img.height * scale;
    const x = (this.width - w) / 2 + ox;
    const y = (this.height - h) / 2 + oy;
    this.ctx.drawImage(img, x, y, w, h);
  }

  private draw() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);
    const px = this.reduced ? 0 : (this.pointerX - 0.5) * 18;
    const py = this.reduced ? 0 : (this.pointerY - 0.5) * 10;
    if (this.day) this.drawCover(this.day, px * 0.4, py * 0.4);
    const dusk = this.duskAmount();
    if (this.dusk && dusk > 0.01) {
      ctx.save();
      ctx.globalAlpha = dusk;
      this.drawCover(this.dusk, px * 0.4, py * 0.4);
      ctx.restore();
    }

    for (const spot of this.spots) {
      const img = this.plants.get(spot.contact.growthLevel) || this.plants.get("Seed");
      if (!img) continue;
      const sway = this.reduced ? 0 : Math.sin(this.time * 1.3 + spot.x * 0.01) * 0.03;
      const h = this.height * 0.2 * spot.scale;
      const w = (img.width / img.height) * h;
      ctx.save();
      ctx.translate(spot.x + px * 0.8, spot.y + py * 0.5);
      ctx.fillStyle = "rgba(40, 48, 24, 0.22)";
      ctx.beginPath();
      ctx.ellipse(0, 2, w * 0.38, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.rotate(sway);
      ctx.drawImage(img, -w / 2, -h, w, h);
      ctx.restore();
    }

    if (!this.reduced) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (const mote of this.motes) {
        const tw = 0.55 + Math.sin(mote.tw) * 0.45;
        ctx.fillStyle = `rgba(255, 214, 140, ${mote.a * tw})`;
        ctx.beginPath();
        ctx.arc(mote.x * this.width, mote.y * this.height, mote.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    for (const ch of this.characters) {
      if (!ch.sprite) continue;
      const bob = this.reduced ? 0 : Math.sin(this.time * (ch.id === "pip" ? 3.2 : 1.6) + ch.bob) * (ch.id === "pip" ? 8 : 4);
      const h = this.height * ch.scale;
      const w = (ch.sprite.width / ch.sprite.height) * h;
      const x = ch.x * this.width + px * (ch.id === "pip" || ch.id === "fern" ? 1.2 : 0.7);
      const y = ch.y * this.height + bob + py * 0.6;
      if (ch.id === "moss" || ch.id === "bramble") {
        ctx.fillStyle = "rgba(40, 48, 24, 0.2)";
        ctx.beginPath();
        ctx.ellipse(x, y + 2, w * 0.32, 8, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.drawImage(ch.sprite, x - w / 2, y - h, w, h);
      const bubble = this.bubbleEls[ch.id];
      if (bubble) {
        const side = ch.id === "bramble" || ch.id === "fern" ? -1 : 1;
        let bx = clamp(x + side * 18, 110, this.width - 110);
        let by = clamp(y - h - 10, 108, this.height - 150);
        if (this.width > 860 && bx < 360 && by < 460) {
          bx = clamp(Math.max(x + 90, 390), 390, this.width - 110);
          by = clamp(ch.id === "moss" ? y - h - 18 : y - h * 0.35, 120, this.height - 150);
        }
        bubble.style.transform = `translate3d(${bx}px, ${by}px, 0) translate(-50%, -100%)`;
      }
    }
  }

  private tickFps(dt: number) {
    this.frames += 1;
    this.fpsWindow += dt;
    if (this.fpsWindow >= 0.4) {
      const fps = this.frames / this.fpsWindow;
      const perf = this.getPerf();
      (window as unknown as { __grovePerf?: unknown }).__grovePerf = {
        ...perf,
        instantFps: fps,
        reducedMotion: this.reduced,
      };
      if (this.showFps && this.fpsEl) {
        this.fpsEl.textContent = `${fps.toFixed(0)} fps · ${perf.avgMs.toFixed(2)} ms`;
      }
      this.frames = 0;
      this.fpsWindow = 0;
    }
  }
}
