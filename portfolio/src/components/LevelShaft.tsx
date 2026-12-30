import { ArrowUpRight } from "lucide-react";
import { portfolioData } from "../data/portfolio";

export function LevelShaft() {
  const { foundations } = portfolioData;

  return (
    <section
      id="foundations"
      className="relative py-24 lg:py-32"
    >
      <div className="mx-auto w-full max-w-5xl px-5 sm:px-8 lg:pr-36 xl:pr-24">
        {/* Section Header over Blue Sky */}
        <div className="reveal-card max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-slate-950/25 px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-white backdrop-blur-md">
            <span>Level 1 · 100m – 250m · The Shaft</span>
          </div>
          <h2 className="mt-4 font-display text-4xl leading-[1.06] text-white drop-shadow-xs sm:text-5xl">
            {foundations.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-white/90 sm:text-lg">
            {foundations.subheading}
          </p>
        </div>

        {/* Elevator Shaft Timeline */}
        <div className="relative mt-12">
          {/* Vertical Shaft Rail */}
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-5 w-px bg-gradient-to-b from-white/30 via-white/75 to-white/30 sm:left-7"
          />

          <div className="space-y-7">
            {foundations.milestones.map((milestone, index) => (
              <article
                key={milestone.id}
                className="reveal-card relative pl-14 sm:pl-20"
                style={{ transitionDelay: `${index * 90}ms` }}
              >
                {/* Elevation Node Badge on Shaft */}
                <div className="absolute top-6 left-0 flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-sky-900 font-mono text-[10px] font-semibold text-white shadow-lg sm:h-14 sm:w-14 sm:text-xs">
                  {milestone.elevation}
                </div>

                <div className="glass-sky rounded-3xl p-6 text-slate-900 transition-transform duration-300 hover:-translate-y-0.5 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-sky-900">
                      {milestone.organization}
                    </span>
                    <span className="rounded-full border border-sky-900/15 bg-sky-900/8 px-3 py-1 font-mono text-[11px] font-medium text-sky-950">
                      {milestone.period}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-3xl leading-tight text-slate-950">
                    {milestone.title}
                  </h3>

                  <p className="mt-3 text-sm leading-[1.75] text-slate-700 sm:text-[0.97rem]">
                    {milestone.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {milestone.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-slate-900/10 bg-white/80 px-3 py-1 font-mono text-[11px] font-medium text-slate-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-10 pl-14 sm:pl-20">
          <a
            href="#glass-floor"
            className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-slate-950/30 px-5 py-2.5 text-xs font-semibold text-white backdrop-blur-md transition-colors hover:bg-slate-950/45"
          >
            Continue to 342m · The Glass Floor
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
