import { ArrowUp } from "lucide-react";
import { portfolioData } from "../data/portfolio";

interface FloorRootsProps {
  sectionProgress: number;
  reducedMotion: boolean;
}

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

export function FloorRoots({
  sectionProgress,
  reducedMotion,
}: FloorRootsProps) {
  const { roots } = portfolioData;

  // Morph smoothly from Guangzhou (0) to Toronto (1) as the visitor begins scrolling
  const morph = reducedMotion ? 0 : clamp01(sectionProgress * 1.45);
  const gzOpacity = 1 - morph;
  const toOpacity = morph;
  const gzShift = Math.round(morph * -18);
  const toShift = Math.round((1 - morph) * 18);

  return (
    <section
      id="roots"
      className="relative flex min-h-screen items-center pt-24 pb-20 lg:pt-28 lg:pb-24"
    >
      <div className="mx-auto w-full max-w-5xl px-5 sm:px-8 lg:pr-36 xl:pr-24">
        <div className="glass-ground rounded-[2rem] p-7 text-slate-900 sm:p-10 lg:p-12">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className={roots.photoUrl ? "lg:col-span-7" : "lg:col-span-12"}>
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-900/10 bg-slate-900/5 px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-slate-700">
                <span>0m · Roots</span>
              </div>

              <h1 className="mt-5 font-display text-5xl leading-[1.02] text-slate-950 sm:text-6xl lg:text-7xl">
                {roots.headline}
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-[1.7] text-slate-700 sm:text-xl">
                {roots.copy}
              </p>

              {/* Four Languages as Animated Chips */}
              <div
                className="mt-7 flex flex-wrap items-center gap-2.5"
                aria-label="Languages spoken"
              >
                {roots.languages.map((language, idx) => (
                  <span
                    key={language}
                    className="animate-chip inline-flex items-center gap-2 rounded-full border border-amber-900/15 bg-white/85 px-4 py-1.5 text-sm font-medium text-slate-800 shadow-xs transition-transform duration-200 hover:-translate-y-0.5"
                    style={{ animationDelay: `${260 + idx * 95}ms` }}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-600" />
                    {language}
                  </span>
                ))}
              </div>

              <div className="mt-9">
                <a
                  href="#badminton"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-slate-950 px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-slate-800 hover:shadow-lg"
                >
                  <span>{roots.ctaLabel}</span>
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-amber-300/20 text-amber-200 transition-transform group-hover:-translate-y-0.5">
                    <ArrowUp className="h-3.5 w-3.5" />
                  </span>
                </a>
              </div>
            </div>

            {roots.photoUrl && (
              <div className="lg:col-span-5">
                <div className="relative mx-auto aspect-[4/5] max-w-sm overflow-hidden rounded-3xl border border-slate-900/10 shadow-md">
                  <img
                    src={roots.photoUrl}
                    alt={roots.photoAlt}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Signature Animation: Guangzhou (Canton Tower) morphing into Toronto (CN Tower) */}
          <div className="mt-10 overflow-hidden rounded-2xl border border-slate-900/10 bg-gradient-to-b from-[#23324B] via-[#5F5468] to-[#D6966C] px-4 pt-5 pb-3 text-white">
            <div className="mb-2 flex items-center justify-between px-1 font-mono text-[10px] uppercase tracking-[0.18em]">
              <span
                className="text-amber-100"
                style={{ opacity: Math.max(0.35, gzOpacity) }}
              >
                Guangzhou · Canton Tower
              </span>
              <span
                className="text-amber-100"
                style={{ opacity: Math.max(0.35, toOpacity) }}
              >
                Toronto · CN Tower
              </span>
            </div>

            <div className="relative h-32 w-full sm:h-40">
              {/* Guangzhou Skyline + Canton Tower */}
              <svg
                viewBox="0 0 800 180"
                className="absolute inset-0 h-full w-full"
                style={{
                  opacity: gzOpacity,
                  transform: `translate3d(0, ${gzShift}px, 0) scale(${1 - morph * 0.03})`,
                  willChange: "transform, opacity",
                }}
                preserveAspectRatio="xMidYMax meet"
                aria-label="Stylized Guangzhou skyline with Canton Tower"
              >
                {/* Pearl River shimmer */}
                <rect
                  x="0"
                  y="164"
                  width="800"
                  height="16"
                  fill="#182338"
                  opacity="0.65"
                />
                {/* Guangzhou buildings */}
                <path
                  d="M0 164 L0 132 L46 132 L46 112 L88 112 L88 136 L136 136 L136 92 L180 92 L180 128 L235 128 L235 78 L272 78 L272 124 L318 124 L318 140 L482 140 L482 118 L528 118 L528 74 L568 74 L568 124 L615 124 L615 102 L660 102 L660 132 L718 132 L718 118 L764 118 L764 142 L800 142 L800 164 Z"
                  fill="#162033"
                />
                {/* Canton Tower hyperboloid waist & spire */}
                <g fill="none" stroke="#FDE68A" strokeLinecap="round">
                  <line x1="400" y1="10" x2="400" y2="50" strokeWidth="2.2" />
                  <path
                    d="M386 164 Q395 102 390 50 L410 50 Q405 102 414 164 Z"
                    fill="#162033"
                    stroke="#FDE68A"
                    strokeWidth="2"
                  />
                  {/* Diagonal lattice hints */}
                  <line x1="391" y1="64" x2="409" y2="88" strokeWidth="1.1" opacity="0.7" />
                  <line x1="409" y1="64" x2="391" y2="88" strokeWidth="1.1" opacity="0.7" />
                  <line x1="392" y1="92" x2="409" y2="118" strokeWidth="1.1" opacity="0.7" />
                  <line x1="408" y1="92" x2="391" y2="118" strokeWidth="1.1" opacity="0.7" />
                  <line x1="390" y1="122" x2="412" y2="152" strokeWidth="1.1" opacity="0.7" />
                  <line x1="410" y1="122" x2="388" y2="152" strokeWidth="1.1" opacity="0.7" />
                  <circle cx="400" cy="10" r="3" fill="#FEF3C7" stroke="none" />
                </g>
              </svg>

              {/* Toronto Skyline + CN Tower */}
              <svg
                viewBox="0 0 800 180"
                className="absolute inset-0 h-full w-full"
                style={{
                  opacity: toOpacity,
                  transform: `translate3d(0, ${toShift}px, 0) scale(${0.97 + morph * 0.03})`,
                  willChange: "transform, opacity",
                }}
                preserveAspectRatio="xMidYMax meet"
                aria-label="Stylized Toronto skyline with CN Tower"
              >
                {/* Lake Ontario edge */}
                <rect
                  x="0"
                  y="164"
                  width="800"
                  height="16"
                  fill="#121D33"
                  opacity="0.7"
                />
                {/* Toronto skyline + Rogers Centre dome beside CN Tower */}
                <path
                  d="M0 164 L0 136 L58 136 L58 118 L108 118 L108 138 L155 138 L155 96 L205 96 L205 126 L252 126 L252 84 L298 84 L298 136 L320 136 Q348 116 376 136 L376 164 L424 164 L424 128 L468 128 L468 82 L516 82 L516 116 L562 116 L562 92 L608 92 L608 128 L668 128 L668 112 L724 112 L724 138 L800 138 L800 164 Z"
                  fill="#121D33"
                />
                {/* CN Tower */}
                <g>
                  <path
                    d="M394 164 L397 66 L386 60 L386 52 L397 48 L398.5 34 L395 32 L395 28 L398.8 26 L400 8 L401.2 26 L405 28 L405 32 L401.5 34 L403 48 L414 52 L414 60 L403 66 L406 164 Z"
                    fill="#121D33"
                    stroke="#FDE68A"
                    strokeWidth="1.6"
                  />
                  <line
                    x1="387"
                    y1="56"
                    x2="413"
                    y2="56"
                    stroke="#FDE68A"
                    strokeWidth="2"
                  />
                  <circle cx="400" cy="8" r="3" fill="#FEF3C7" />
                </g>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
