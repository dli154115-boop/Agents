import { useState } from "react";
import {
  Award,
  BarChart3,
  Bot,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Compass,
  Medal,
  Quote,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { portfolioData } from "../data/portfolio";

type DeckTabId = "what-i-do" | "beyond-work" | "credibility";

const DECK_TABS: {
  id: DeckTabId;
  label: string;
  angle: number;
  bearing: string;
}[] = [
  { id: "what-i-do", label: "What I Do", angle: 0, bearing: "000° · GTM & Skills" },
  {
    id: "beyond-work",
    label: "Beyond Work",
    angle: 120,
    bearing: "120° · Sports, Languages & AI",
  },
  {
    id: "credibility",
    label: "Testimonials & Highlights",
    angle: 240,
    bearing: "240° · Proof & Voices",
  },
];

const skillIcons: Record<string, typeof Briefcase> = {
  GTM: Briefcase,
  Analysis: BarChart3,
  AI: Bot,
  Domain: ShieldCheck,
};

export function LevelDeck360() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeTab = DECK_TABS[activeIndex];
  const { whatIDo, beyondWork, credibility } = portfolioData.deck360;

  const rotateDeck = (delta: number) => {
    setActiveIndex(
      (prev) => (prev + delta + DECK_TABS.length) % DECK_TABS.length,
    );
  };

  return (
    <section id="deck-360" className="relative py-24 lg:py-32">
      <div className="mx-auto w-full max-w-5xl px-5 sm:px-8 lg:pr-36 xl:pr-24">
        {/* Header + 360° Radial Observation Compass Motif */}
        <div className="reveal-card flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-200/35 bg-[#121B33]/55 px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-amber-200 backdrop-blur-md">
              <Compass className="h-3.5 w-3.5" />
              <span>Level 3 · 351m – 447m · 360° Observation Deck</span>
            </div>
            <h2 className="mt-4 font-display text-4xl leading-[1.06] text-white sm:text-5xl">
              Who I am today — the full 360° view.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-amber-50/85">
              Rotate the panoramic deck to see how I work, what drives me off
              the clock, and the track record behind me.
            </p>
          </div>

          {/* Subtle Radial 360° Observation Deck Compass Widget */}
          <div className="flex items-center gap-4 self-start md:self-auto">
            <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-amber-200/30 bg-[#0F1830]/65 backdrop-blur-xl">
              {/* Outer degree ticks */}
              <svg
                viewBox="0 0 100 100"
                className="h-full w-full transition-transform duration-700 ease-out"
                style={{ transform: `rotate(-${activeTab.angle}deg)` }}
                aria-hidden="true"
              >
                <circle
                  cx="50"
                  cy="50"
                  r="44"
                  fill="none"
                  stroke="rgba(254, 215, 170, 0.25)"
                  strokeWidth="1"
                  strokeDasharray="3 4"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="30"
                  fill="none"
                  stroke="rgba(255, 255, 255, 0.14)"
                  strokeWidth="1"
                />
                {/* 3 panoramic sector markers */}
                <circle cx="50" cy="6" r="3.2" fill="#FCD34D" />
                <circle cx="88" cy="72" r="2.5" fill="rgba(255,255,255,0.45)" />
                <circle cx="12" cy="72" r="2.5" fill="rgba(255,255,255,0.45)" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="font-mono text-sm font-semibold tabular-nums text-amber-200">
                  {activeTab.angle}°
                </span>
                <span className="font-mono text-[9px] uppercase tracking-widest text-white/60">
                  360°
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-[10px] uppercase tracking-wider text-amber-100/80">
                Rotate View
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => rotateDeck(-1)}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-white/20"
                  aria-label="Previous 360 degree panel"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => rotateDeck(1)}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-white/20"
                  aria-label="Next 360 degree panel"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Panoramic Multi-Tab Frosted Dusk Card */}
        <div className="glass-dusk reveal-card mt-10 rounded-[2rem] p-6 text-white sm:p-8 lg:p-10">
          {/* Tab Strip */}
          <div
            role="tablist"
            aria-label="360 Observation Deck Views"
            className="flex flex-wrap items-center gap-2 border-b border-white/15 pb-6"
          >
            {DECK_TABS.map((tab, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveIndex(idx)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                    selected
                      ? "bg-amber-200 text-slate-950 shadow-md"
                      : "border border-white/15 bg-white/5 text-white/80 hover:bg-white/12 hover:text-white"
                  }`}
                >
                  <span className="font-mono text-[10px] opacity-75">
                    {tab.angle}°
                  </span>
                  <span>{tab.label}</span>
                </button>
              );
            })}
            <span className="ml-auto hidden font-mono text-[11px] text-amber-200/80 md:inline-block">
              {activeTab.bearing}
            </span>
          </div>

          {/* TAB 1: WHAT I DO */}
          {activeTab.id === "what-i-do" && (
            <div className="mt-7 space-y-8">
              <div className="grid gap-6 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <h3 className="font-display text-3xl leading-tight text-white sm:text-4xl">
                    {whatIDo.headline}
                  </h3>
                </div>
                <div className="space-y-4 text-sm leading-[1.8] text-slate-200 sm:text-[0.97rem] lg:col-span-7">
                  {whatIDo.bio.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="border-t border-white/15 pt-7">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-amber-200/90">
                  Skills &amp; Tools
                </p>
                <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {whatIDo.skills.map((group) => {
                    const Icon = skillIcons[group.category] ?? Briefcase;
                    return (
                      <div
                        key={group.category}
                        className="rounded-2xl border border-white/12 bg-white/6 p-5"
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-200/15 text-amber-200">
                            <Icon className="h-4 w-4" />
                          </span>
                          <div>
                            <h4 className="text-sm font-semibold text-white">
                              {group.category}
                            </h4>
                            <p className="text-[11px] text-white/60">
                              {group.tagline}
                            </p>
                          </div>
                        </div>
                        <ul className="mt-4 flex flex-wrap gap-1.5">
                          {group.items.map((item) => (
                            <li
                              key={item}
                              className="rounded-full border border-white/12 bg-white/8 px-2.5 py-1 text-[11px] font-medium text-slate-100"
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: BEYOND WORK */}
          {activeTab.id === "beyond-work" && (
            <div className="mt-7 space-y-8">
              <div className="max-w-3xl">
                <h3 className="font-display text-3xl leading-tight text-white sm:text-4xl">
                  {beyondWork.headline}
                </h3>
                <p className="mt-4 text-sm leading-[1.8] text-slate-200 sm:text-base">
                  {beyondWork.intro}
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {beyondWork.cards.map((card) => (
                  <div
                    key={card.title}
                    className="rounded-2xl border border-white/12 bg-white/6 p-5"
                  >
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-amber-200">
                      {card.label}
                    </span>
                    <h4 className="mt-1.5 text-lg font-semibold text-white">
                      {card.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-200/90">
                      {card.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: TESTIMONIALS & HIGHLIGHTS */}
          {activeTab.id === "credibility" && (
            <div className="mt-7 space-y-8">
              {/* Organization Logos */}
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-amber-200/90">
                  Organizations &amp; Affiliations
                </p>
                <div className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
                  {credibility.logos.map((org) => (
                    <div
                      key={org.id}
                      className="flex flex-col items-center justify-center rounded-2xl border border-white/12 bg-white/6 px-4 py-4 text-center"
                    >
                      {org.logoUrl ? (
                        <img
                          src={org.logoUrl}
                          alt={org.name}
                          className="max-h-9 object-contain"
                        />
                      ) : (
                        <>
                          <span className="font-display text-2xl text-white">
                            {org.name}
                          </span>
                          <span className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-white/60">
                            {org.sublabel}
                          </span>
                        </>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Highlights */}
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-amber-200/90">
                  Highlights &amp; Certificates
                </p>
                <div className="mt-3 grid gap-4 md:grid-cols-3">
                  {credibility.highlights.map((item) => {
                    const Icon =
                      item.id === "ontario-winter-games"
                        ? Medal
                        : item.category === "athletics"
                          ? Award
                          : Sparkles;
                    return (
                      <div
                        key={item.id}
                        className="rounded-2xl border border-white/12 bg-white/6 p-5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-200/15 text-amber-200">
                            <Icon className="h-4 w-4" />
                          </span>
                          <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[10px] text-amber-100">
                            {item.period}
                          </span>
                        </div>
                        <h4 className="mt-4 text-sm font-semibold text-white">
                          {item.title}
                        </h4>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-200/85">
                          {item.detail}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Testimonials */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-amber-200/90">
                    Testimonials
                  </p>
                  <span className="font-mono text-[11px] text-white/60">
                    2–3 one-sentence quotes from leaders I&apos;ve worked with
                  </span>
                </div>
                <div className="mt-3 grid gap-4 md:grid-cols-3">
                  {credibility.testimonials.map((t) => {
                    const hasQuote = Boolean(t.quote);
                    return (
                      <figure
                        key={t.id}
                        className={`flex flex-col justify-between rounded-2xl p-5 ${
                          hasQuote
                            ? "border border-white/15 bg-white/8"
                            : "border border-dashed border-amber-200/30 bg-white/4"
                        }`}
                      >
                        <div>
                          <Quote className="h-4 w-4 text-amber-200/80" />
                          {hasQuote ? (
                            <blockquote className="mt-3 text-xs leading-relaxed text-white sm:text-sm">
                              &ldquo;{t.quote}&rdquo;
                            </blockquote>
                          ) : (
                            <div className="mt-3">
                              <span className="inline-block rounded-full bg-amber-200/15 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-amber-200">
                                Quote slot
                              </span>
                              <p className="mt-2 text-xs leading-relaxed text-slate-300 italic">
                                {t.placeholderPrompt}
                              </p>
                            </div>
                          )}
                        </div>
                        <figcaption className="mt-4 border-t border-white/12 pt-3">
                          <p className="text-xs font-semibold text-white">
                            {t.authorName ?? `[Name — ${t.organization}]`}
                          </p>
                          <p className="text-[11px] text-white/60">
                            {t.role}, {t.organization}
                          </p>
                        </figcaption>
                      </figure>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
