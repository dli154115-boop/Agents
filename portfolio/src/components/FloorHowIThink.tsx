import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, X } from "lucide-react";
import { portfolioData, type ProjectItem } from "../data/portfolio";

interface FloorHowIThinkProps {
  sectionProgress: number;
  reducedMotion: boolean;
}

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

export function FloorHowIThink({
  sectionProgress,
  reducedMotion,
}: FloorHowIThinkProps) {
  const { howIThink } = portfolioData;
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );

  const visibleProjects = howIThink.projects.filter((p) => p.published);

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

  // Signature animation tied cleanly to scroll (reverses smoothly when scrolling up):
  // 0.00 - 0.18: unified glass panel
  // 0.18 - 0.45: panel splits into 4 pieces
  // 0.32 - 0.70: each piece lights up in sequence
  // 0.70 - 0.96: pieces join again and turn clear to reveal the city below
  const t = reducedMotion ? 0.85 : clamp01(sectionProgress);
  const splitOut = clamp01((t - 0.16) / 0.28);
  const joinBack = clamp01((t - 0.68) / 0.24);
  const separation = splitOut * (1 - joinBack);
  const gapX = Math.round(separation * 16);
  const gapY = Math.round(separation * 14);
  const cityReveal = clamp01((t - 0.62) / 0.3);

  const quadrantOffsets: [number, number][] = [
    [-gapX, -gapY],
    [gapX, -gapY],
    [-gapX, gapY],
    [gapX, gapY],
  ];

  const pieceGlow = (index: number) => {
    if (reducedMotion) return 0.75;
    const peakCenter = 0.36 + index * 0.1;
    const dist = Math.abs(t - peakCenter);
    return clamp01(1 - dist / 0.16);
  };

  return (
    <section
      id="how-i-think"
      className="relative py-24 lg:py-32"
    >
      <div className="mx-auto w-full max-w-5xl px-5 sm:px-8 lg:pr-36 xl:pr-24">
        <div className="reveal-card max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-slate-950/30 px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-sky-100 backdrop-blur-md">
            <span>342m · Glass Floor</span>
          </div>
          <h2 className="mt-4 font-display text-4xl leading-[1.06] text-white sm:text-5xl">
            {howIThink.heading}
          </h2>
          <p className="mt-4 text-base leading-[1.8] text-sky-50/95 sm:text-lg">
            {howIThink.copy}
          </p>
        </div>

        {/* Signature Animation: Glass panel splits -> pieces light up -> rejoin to reveal Toronto below */}
        <div
          id="glass-panel-stage"
          className="relative mt-10 overflow-hidden rounded-[2rem] border border-white/30 bg-[#0B2040]/70 p-5 shadow-2xl sm:p-8"
        >
          {/* City Street Grid & Harbour Below the Glass Floor */}
          <svg
            aria-hidden="true"
            viewBox="0 0 800 340"
            preserveAspectRatio="xMidYMid slice"
            className="pointer-events-none absolute inset-0 h-full w-full"
            style={{
              opacity: 0.25 + cityReveal * 0.75,
              transform: `scale(${1.06 - cityReveal * 0.06})`,
              willChange: "transform, opacity",
            }}
          >
            {/* Aerial city blocks & glowing Toronto street grid */}
            <rect width="800" height="340" fill="#0B1D36" />
            <g stroke="#38BDF8" strokeOpacity="0.28" strokeWidth="1.2">
              <line x1="0" y1="68" x2="800" y2="68" />
              <line x1="0" y1="136" x2="800" y2="136" />
              <line x1="0" y1="204" x2="800" y2="204" />
              <line x1="0" y1="272" x2="800" y2="272" />
              <line x1="110" y1="0" x2="110" y2="340" />
              <line x1="230" y1="0" x2="230" y2="340" />
              <line x1="350" y1="0" x2="350" y2="340" />
              <line x1="470" y1="0" x2="470" y2="340" />
              <line x1="590" y1="0" x2="590" y2="340" />
              <line x1="710" y1="0" x2="710" y2="340" />
            </g>
            {/* Stylized rooftops from 342m above */}
            <g fill="#15325B" stroke="#7DD3FC" strokeOpacity="0.35">
              <rect x="130" y="84" width="80" height="38" rx="4" />
              <rect x="255" y="150" width="74" height="42" rx="4" />
              <rect x="372" y="82" width="76" height="40" rx="4" />
              <rect x="492" y="154" width="80" height="36" rx="4" />
              <rect x="612" y="86" width="78" height="38" rx="4" />
              <rect x="254" y="220" width="82" height="38" rx="4" />
              <rect x="492" y="218" width="76" height="40" rx="4" />
            </g>
            {/* Warm intersection & street lights */}
            <g fill="#FDE68A" opacity={0.35 + cityReveal * 0.65}>
              <circle cx="110" cy="68" r="3" />
              <circle cx="230" cy="136" r="3.5" />
              <circle cx="350" cy="204" r="3.5" />
              <circle cx="470" cy="136" r="3.5" />
              <circle cx="590" cy="204" r="3" />
              <circle cx="350" cy="68" r="3" />
              <circle cx="470" cy="272" r="3.5" />
              <circle cx="710" cy="136" r="3" />
            </g>
            {/* Harbourfront water hint */}
            <path
              d="M0 300 Q240 284 460 304 T800 292 L800 340 L0 340 Z"
              fill="#0E3B68"
              opacity="0.8"
            />
          </svg>

          {/* 4 Glass Floor Panes that split, light up, and join again */}
          <div className="relative z-10 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
            {howIThink.pieces.map((piece, idx) => {
              const [dx, dy] = quadrantOffsets[idx];
              const glow = pieceGlow(idx);
              const frostedOpacity = 0.88 - cityReveal * 0.64;
              const isClearGlass = cityReveal > 0.45;

              return (
                <div
                  key={piece.id}
                  className="rounded-2xl border p-5 transition-colors duration-200 sm:p-6"
                  style={{
                    transform: `translate3d(${dx}px, ${dy}px, 0)`,
                    backgroundColor: `rgba(255, 255, 255, ${frostedOpacity})`,
                    borderColor:
                      glow > 0.25
                        ? `rgba(253, 224, 71, ${0.45 + glow * 0.55})`
                        : isClearGlass
                          ? "rgba(255, 255, 255, 0.4)"
                          : "rgba(255, 255, 255, 0.72)",
                    boxShadow:
                      glow > 0.2
                        ? `0 0 ${Math.round(28 * glow)}px rgba(253, 224, 71, ${0.45 * glow})`
                        : "0 14px 32px -18px rgba(4, 18, 44, 0.45)",
                    willChange: "transform, opacity",
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-[11px] font-semibold uppercase tracking-wider ${
                        isClearGlass ? "text-amber-200" : "text-sky-900"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span
                      className="h-2.5 w-2.5 rounded-full bg-amber-400"
                      style={{
                        opacity: 0.25 + glow * 0.75,
                        transform: `scale(${0.85 + glow * 0.45})`,
                      }}
                    />
                  </div>
                  <p
                    className={`mt-3 font-display text-2xl sm:text-3xl ${
                      isClearGlass
                        ? "text-white drop-shadow-xs"
                        : "text-slate-950"
                    }`}
                  >
                    {piece.label}
                  </p>
                  <p
                    className={`mt-1 text-xs font-medium sm:text-sm ${
                      isClearGlass ? "text-sky-50" : "text-slate-700"
                    }`}
                  >
                    {piece.note}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="relative z-10 mt-5 flex items-center justify-between px-1 font-mono text-[11px] text-sky-100/90">
            <span>342m above Toronto</span>
            <span style={{ opacity: 0.4 + cityReveal * 0.6 }}>
              City view below
            </span>
          </div>
        </div>

        {/* Small "Things I've worked on" row underneath (finished projects only) */}
        <div className="mt-12">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-sky-100/90">
            {howIThink.projectsHeading}
          </p>

          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {visibleProjects.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => setSelectedProject(project)}
                className="glass-pane group flex flex-col justify-between rounded-2xl p-5 text-left text-slate-900 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-sky-900">
                    {project.context}
                  </p>
                  <h3 className="mt-2 font-display text-2xl leading-tight text-slate-950">
                    {project.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-700">
                    {project.description}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-sky-950">
                  Details
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Project Detail Modal (portaled to body, Escape + scroll lock, zero placeholders) */}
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

              <ul className="mt-5 space-y-2.5">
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

              <div className="mt-5 flex flex-wrap gap-2">
                {selectedProject.highlights.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-slate-100 px-3 py-1 font-mono text-[11px] font-medium text-slate-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {selectedProject.href && (
                <div className="mt-6 border-t border-slate-200 pt-4">
                  <a
                    href={selectedProject.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-slate-950 px-5 py-2.5 text-xs font-semibold text-white hover:bg-slate-800"
                  >
                    {selectedProject.linkLabel}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
}
