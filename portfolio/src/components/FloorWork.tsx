import { portfolioData } from "../data/portfolio";

export function FloorWork() {
  const { work } = portfolioData;

  return (
    <section
      id="work"
      className="relative flex min-h-[78vh] items-center py-24 lg:py-32"
    >
      <div className="mx-auto w-full max-w-5xl px-5 sm:px-8 lg:pr-36 xl:pr-24">
        <div className="reveal-card max-w-xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-slate-950/25 px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-white backdrop-blur-md">
            <span>200m · {work.heading}</span>
          </div>
          <h2 className="mt-4 font-display text-4xl leading-[1.06] text-white drop-shadow-xs sm:text-5xl">
            {work.heading}
          </h2>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {work.cards.map((card, idx) => (
            <article
              key={card.id}
              className="glass-day reveal-card rounded-3xl p-6 text-slate-900 transition-transform duration-300 hover:-translate-y-0.5 sm:p-7"
              style={{ transitionDelay: `${idx * 80}ms` }}
            >
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-sky-900">
                0{idx + 1}
              </span>
              <h3 className="mt-3 font-display text-3xl leading-tight text-slate-950">
                {card.title}
              </h3>
              <p className="mt-3 text-sm leading-[1.75] text-slate-700 sm:text-[0.96rem]">
                {card.summary}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
