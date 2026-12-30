import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  ArrowUpRight,
  Bot,
  Clock,
  FileBarChart2,
  Handshake,
  Link2,
  Sparkles,
  Trophy,
  X,
} from "lucide-react";
import { portfolioData, type ProjectItem } from "../data/portfolio";

const accentConfig: Record<
  ProjectItem["visualAccent"],
  { gradient: string; badge: string; icon: typeof Handshake }
> = {
  sponsorship: {
    gradient: "from-emerald-900 via-teal-800 to-sky-800",
    badge: "5+ Sponsors · 15+ Prospects",
    icon: Handshake,
  },
  hackathon: {
    gradient: "from-sky-900 via-indigo-800 to-blue-700",
    badge: "Live Pitch · Growth Plan",
    icon: Trophy,
  },
  cases: {
    gradient: "from-slate-900 via-blue-900 to-cyan-800",
    badge: "10+ Cases · ThinkCell 2026",
    icon: FileBarChart2,
  },
  agents: {
    gradient: "from-indigo-950 via-slate-900 to-teal-900",
    badge: "Claude · Cursor · Agents",
    icon: Bot,
  },
  content: {
    gradient: "from-amber-800 via-rose-800 to-slate-900",
    badge: "JellyJelly · Upcoming",
    icon: Sparkles,
  },
};

export function LevelGlassFloor() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );

  useEffect(() => {
    if (!selectedProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedProject]);

  const featured = portfolioData.projects.filter(
    (p) => p.status === "featured",
  );
  const upcoming = portfolioData.projects.filter(
    (p) => p.status === "upcoming",
  );

  return (
    <section
      id="glass-floor"
      className="relative py-24 lg:py-32"
    >
      <div className="mx-auto w-full max-w-5xl px-5 sm:px-8 lg:pr-36 xl:pr-24">
        {/* Glass Floor Header + Architectural Pane Framing */}
        <div className="reveal-card max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-slate-950/30 px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-sky-100 backdrop-blur-md">
            <span>Level 2 · 342m · The Glass Floor</span>
          </div>
          <h2 className="mt-4 font-display text-4xl leading-[1.06] text-white sm:text-5xl">
            Look down at what I&apos;ve built.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-sky-100/90 sm:text-lg">
            Standing 342 meters above Toronto—concrete proof of pitching
            sponsors, building growth plans, shipping executive decks, and
            automating outreach with AI agents.
          </p>
        </div>

        {/* Glass Floor Grid Frame */}
        <div className="glass-floor-grid mt-12 rounded-[2rem] border border-white/25 bg-white/8 p-4 backdrop-blur-xs sm:p-6">
          <div className="grid gap-6 md:grid-cols-2">
            {featured.map((project, idx) => {
              const accent = accentConfig[project.visualAccent];
              const Icon = accent.icon;

              return (
                <article
                  key={project.id}
                  className="glass-floor-panel reveal-card group flex flex-col overflow-hidden rounded-3xl text-slate-900 transition-all duration-300 hover:-translate-y-1"
                  style={{ transitionDelay: `${idx * 80}ms` }}
                >
                  {/* Visual Preview / Placeholder Banner */}
                  <div className="relative h-44 w-full overflow-hidden">
                    {project.imageUrl ? (
                      <img
                        src={project.imageUrl}
                        alt={project.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div
                        className={`relative flex h-full w-full flex-col justify-between bg-gradient-to-br ${accent.gradient} p-5 text-white`}
                      >
                        <div
                          aria-hidden="true"
                          className="glass-floor-grid pointer-events-none absolute inset-0 opacity-30"
                        />
                        <div className="relative flex items-center justify-between">
                          <span className="rounded-full border border-white/25 bg-white/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-white/90">
                            Project {project.number}
                          </span>
                          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-amber-200">
                            <Icon className="h-4 w-4" />
                          </span>
                        </div>

                        <div className="relative">
                          <p className="font-mono text-[11px] uppercase tracking-wider text-sky-200/90">
                            {project.context}
                          </p>
                          <p className="mt-1 text-sm font-semibold text-white">
                            {accent.badge}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-sky-900">
                        {project.role}
                      </p>
                      <h3 className="mt-1.5 font-display text-3xl leading-tight text-slate-950">
                        {project.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-slate-700">
                        {project.description}
                      </p>

                      {/* Measurable Outcome Strip */}
                      <div className="mt-4 rounded-xl border border-sky-900/15 bg-sky-950/5 px-3.5 py-2.5 text-xs">
                        <span className="font-mono font-semibold uppercase tracking-wider text-sky-900">
                          Outcome:
                        </span>{" "}
                        <span className="font-medium text-slate-800">
                          {project.result ?? project.outcome}
                        </span>
                        {!project.result && project.resultPlaceholder && (
                          <span className="mt-1 block font-mono text-[11px] text-amber-800">
                            Draft note: {project.resultPlaceholder}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Action Footer */}
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-900/10 pt-4">
                      {project.href ? (
                        <a
                          href={project.href}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-900 hover:text-sky-700"
                        >
                          {project.linkLabel}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-500">
                          <Link2 className="h-3.5 w-3.5 text-amber-700" />
                          Link slot ready
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1 rounded-full bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-slate-800"
                      >
                        More Details
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Upcoming Slot #5: Content for JellyJelly */}
          {upcoming.map((project) => (
            <div
              key={project.id}
              className="glass-floor-panel reveal-card mt-6 flex flex-col justify-between gap-4 rounded-2xl border-dashed p-5 text-slate-900 sm:flex-row sm:items-center sm:p-6"
            >
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-900">
                  <Clock className="h-3 w-3" />
                  Up Next · Slot 05 Ready
                </div>
                <h3 className="mt-2 font-display text-2xl text-slate-950">
                  {project.title}
                </h3>
                <p className="mt-1 max-w-2xl text-sm text-slate-700">
                  {project.description}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                className="shrink-0 self-start rounded-full border border-slate-900/15 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 sm:self-center"
              >
                Preview Slot
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Project Detail Modal — portaled to body so backdrop covers navbar & meter */}
      {selectedProject &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
            onClick={() => setSelectedProject(null)}
          >
            <div
              className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-white/20 bg-white p-7 text-slate-900 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-sky-900">
                    {selectedProject.context} · {selectedProject.role}
                  </span>
                  <h3 className="mt-1 font-display text-3xl text-slate-950">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="rounded-xl border border-slate-200 p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                  aria-label="Close project details"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-700">
                {selectedProject.description}
              </p>

              <div className="mt-5 space-y-2.5">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Highlights &amp; Context
                </p>
                <ul className="space-y-2">
                  {selectedProject.details.map((line, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-700" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 rounded-2xl border border-dashed border-amber-700/35 bg-amber-50/80 p-4 text-xs leading-relaxed text-slate-700">
                <p className="font-mono font-semibold uppercase tracking-wider text-amber-900">
                  Link &amp; Logistics
                </p>
                {selectedProject.href ? (
                  <a
                    href={selectedProject.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1.5 font-semibold text-sky-900 underline"
                  >
                    Open {selectedProject.linkLabel}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <p className="mt-1">
                    {selectedProject.linkPlaceholder}. Update{" "}
                    <code className="font-mono text-slate-900">
                      src/data/portfolio.ts
                    </code>{" "}
                    when your doc, slides, or repo is ready.
                  </p>
                )}
              </div>
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
}
