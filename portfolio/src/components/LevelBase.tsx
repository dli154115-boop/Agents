import { ArrowUp, Camera, MapPin } from "lucide-react";
import { portfolioData } from "../data/portfolio";

export function LevelBase() {
  const { hero } = portfolioData;

  return (
    <section
      id="base"
      className="relative flex min-h-screen items-center pt-24 pb-20 lg:pt-28 lg:pb-24"
    >
      <div className="mx-auto w-full max-w-5xl px-5 sm:px-8 lg:pr-36 xl:pr-24">
        <div className="glass-light reveal-card is-visible rounded-[2rem] p-7 text-slate-900 sm:p-10 lg:p-12">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Identity, Headline, Origin Story & Ascent CTA */}
            <div className="lg:col-span-7">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-slate-900/10 bg-slate-900/5 px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-slate-700">
                <MapPin className="h-3.5 w-3.5 text-amber-700" />
                <span>Level 0 · 0m · Grassroots · Toronto</span>
              </div>

              <h1 className="mt-5 font-display text-5xl leading-[1.03] text-slate-950 sm:text-6xl lg:text-[4.25rem]">
                {hero.name}
                <span className="mt-1 block text-3xl text-amber-800 italic sm:text-4xl">
                  {hero.title}
                </span>
              </h1>

              <p className="mt-5 text-lg leading-relaxed font-medium text-slate-800 sm:text-xl">
                {hero.tagline}
              </p>

              <p className="mt-4 text-sm leading-[1.75] text-slate-600 sm:text-[0.97rem]">
                {hero.originIntro}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#foundations"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-slate-950 px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-slate-800 hover:shadow-lg"
                >
                  <span>{hero.primaryCta}</span>
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-amber-300/20 text-amber-200 transition-transform group-hover:-translate-y-0.5">
                    <ArrowUp className="h-3.5 w-3.5" />
                  </span>
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-900/15 bg-white/75 px-6 py-3.5 text-sm font-semibold text-slate-900 transition-colors hover:bg-white"
                >
                  {hero.secondaryCta}
                </a>
              </div>

              <dl className="mt-8 grid gap-4 border-t border-slate-900/10 pt-6 sm:grid-cols-3">
                {hero.quickRoots.map((item) => (
                  <div key={item.label}>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">
                      {item.label}
                    </dt>
                    <dd className="mt-1 text-xs font-semibold text-slate-800 sm:text-[0.82rem]">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Right: Portrait / Badminton Action Shot Frame */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-sm lg:max-w-none">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-slate-900/10 bg-gradient-to-br from-amber-50 via-stone-100 to-slate-200 shadow-inner">
                  {hero.photoUrl ? (
                    <img
                      src={hero.photoUrl}
                      alt={hero.photoAlt}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col justify-between p-6">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-900/10 bg-white/85 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-slate-700">
                          <Camera className="h-3 w-3 text-amber-700" />
                          Photo Slot
                        </span>
                        <span className="font-mono text-[10px] text-slate-500">
                          0m Base
                        </span>
                      </div>

                      <div className="my-auto flex flex-col items-center text-center">
                        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-slate-900 font-serif text-4xl italic text-amber-100 shadow-lg">
                          DL
                        </div>
                        <p className="mt-4 font-display text-2xl text-slate-900">
                          Your photo goes here
                        </p>
                        <p className="mt-1.5 max-w-[230px] text-xs leading-relaxed text-slate-600">
                          {hero.photoHint}
                        </p>
                      </div>

                      <div className="rounded-xl border border-dashed border-amber-700/35 bg-white/80 px-3.5 py-2.5 text-[11px] leading-relaxed text-slate-600">
                        <span className="font-mono font-semibold text-amber-800">
                          Logistics:
                        </span>{" "}
                        Drop <code className="font-mono text-slate-900">daniel-photo.jpg</code>{" "}
                        in <code className="font-mono text-slate-900">public/</code>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
