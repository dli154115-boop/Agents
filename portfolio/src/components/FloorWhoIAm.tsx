import { Sparkles, Sunset } from "lucide-react";
import {
  portfolioData,
  type DeckMood,
  type QuietActivity,
} from "../data/portfolio";

interface FloorWhoIAmProps {
  mood: DeckMood;
  onMoodChange: (mood: DeckMood) => void;
}

function ActivityIllustration({ id }: { id: QuietActivity["id"] }) {
  switch (id) {
    case "hiking":
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none" aria-hidden="true">
          <circle cx="34" cy="13" r="4.5" fill="#FCD34D" opacity="0.9" />
          <path
            d="M6 36 L19 16 L28 28 L34 21 L42 36 Z"
            fill="#FDE68A"
            fillOpacity="0.22"
            stroke="#FEF3C7"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M15 22 L19 25 L23 22"
            stroke="#FEF3C7"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "cooking":
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none" aria-hidden="true">
          <path
            d="M16 14 C16 11 18 11 18 8 M24 13 C24 10 26 10 26 7 M32 14 C32 11 34 11 34 8"
            stroke="#FCD34D"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M10 23 H36 V31 C36 35.5 32.5 38 28 38 H18 C13.5 38 10 35.5 10 31 Z"
            fill="#FDE68A"
            fillOpacity="0.2"
            stroke="#FEF3C7"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M36 26 H42"
            stroke="#FEF3C7"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case "gym":
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none" aria-hidden="true">
          <rect
            x="9"
            y="16"
            width="5"
            height="16"
            rx="2"
            fill="#FDE68A"
            fillOpacity="0.25"
            stroke="#FEF3C7"
            strokeWidth="2"
          />
          <rect
            x="34"
            y="16"
            width="5"
            height="16"
            rx="2"
            fill="#FDE68A"
            fillOpacity="0.25"
            stroke="#FEF3C7"
            strokeWidth="2"
          />
          <line
            x1="14"
            y1="24"
            x2="34"
            y2="24"
            stroke="#FCD34D"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <line
            x1="5"
            y1="24"
            x2="9"
            y2="24"
            stroke="#FEF3C7"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <line
            x1="39"
            y1="24"
            x2="43"
            y2="24"
            stroke="#FEF3C7"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case "music":
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none" aria-hidden="true">
          <path
            d="M20 33 V15 L36 11 V29"
            stroke="#FEF3C7"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle
            cx="16"
            cy="33"
            r="4"
            fill="#FCD34D"
            fillOpacity="0.35"
            stroke="#FEF3C7"
            strokeWidth="2"
          />
          <circle
            cx="32"
            cy="29"
            r="4"
            fill="#FCD34D"
            fillOpacity="0.35"
            stroke="#FEF3C7"
            strokeWidth="2"
          />
        </svg>
      );
    case "ai":
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none" aria-hidden="true">
          <path
            d="M24 9 L27.5 20.5 L39 24 L27.5 27.5 L24 39 L20.5 27.5 L9 24 L20.5 20.5 Z"
            fill="#FCD34D"
            fillOpacity="0.28"
            stroke="#FEF3C7"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="36" cy="12" r="2.2" fill="#FCD34D" />
          <circle cx="12" cy="36" r="1.8" fill="#FEF3C7" />
        </svg>
      );
  }
}

export function FloorWhoIAm({ mood, onMoodChange }: FloorWhoIAmProps) {
  const { whoIAm } = portfolioData;
  const isEnergy = mood === "energy";

  return (
    <section
      id="who-i-am"
      className="relative flex min-h-[86vh] items-center py-24 lg:py-32"
    >
      <div className="mx-auto w-full max-w-5xl px-5 sm:px-8 lg:pr-36 xl:pr-24">
        <div className="glass-twilight reveal-card relative overflow-hidden rounded-[2rem] p-7 text-white sm:p-10 lg:p-12">
          {/* Subtle 360° Observation Deck Circular Ring Motif tucked cleanly in bottom-right */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -bottom-28 h-64 w-64 rounded-full border border-amber-200/18 transition-transform duration-700"
            style={{
              transform: isEnergy ? "rotate(0deg)" : "rotate(180deg)",
            }}
          >
            <span className="absolute top-5 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-amber-300/80 shadow-[0_0_10px_rgba(253,224,71,0.85)]" />
          </div>

          <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-200/30 bg-white/8 px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-amber-200">
                <span>447m · 360° Deck</span>
              </div>
              <h2 className="mt-4 font-display text-4xl leading-[1.06] text-white sm:text-5xl">
                {whoIAm.heading}
              </h2>
            </div>

            {/* Two Mood Switch */}
            <div
              role="tablist"
              aria-label="Choose a mood"
              className="inline-flex self-start rounded-full border border-white/18 bg-white/8 p-1 sm:self-auto"
            >
              <button
                type="button"
                role="tab"
                aria-selected={isEnergy}
                onClick={() => onMoodChange("energy")}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  isEnergy
                    ? "bg-amber-200 text-slate-950 shadow-sm"
                    : "text-white/80 hover:text-white"
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                {whoIAm.moods.energy.label}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={!isEnergy}
                onClick={() => onMoodChange("peace")}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  !isEnergy
                    ? "bg-amber-200 text-slate-950 shadow-sm"
                    : "text-white/80 hover:text-white"
                }`}
              >
                <Sunset className="h-3.5 w-3.5" />
                {whoIAm.moods.peace.label}
              </button>
            </div>
          </div>

          {/* Mood Content */}
          <div className="relative mt-9 min-h-[210px]">
            {isEnergy ? (
              <div className="max-w-2xl space-y-6">
                <p className="font-display text-3xl leading-[1.2] text-amber-50 sm:text-4xl">
                  {whoIAm.moods.energy.copy}
                </p>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-amber-200/80">
                  City lights on · Fast pace
                </p>
              </div>
            ) : (
              <div>
                <p className="font-display text-3xl leading-[1.2] text-amber-50 sm:text-4xl">
                  {whoIAm.moods.peace.copy}
                </p>

                <div className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5">
                  {whoIAm.moods.peace.activities.map((activity) => (
                    <div
                      key={activity.id}
                      className="flex flex-col items-center justify-center rounded-2xl border border-white/14 bg-white/8 px-4 py-5 text-center transition-transform duration-200 hover:-translate-y-0.5"
                    >
                      <ActivityIllustration id={activity.id} />
                      <span className="mt-3 text-xs font-semibold text-amber-50 sm:text-sm">
                        {activity.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
