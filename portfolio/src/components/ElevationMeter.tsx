import { ArrowUp, Compass } from "lucide-react";
import { TOWER_LEVELS, type TowerLevelId } from "../data/portfolio";

interface ElevationMeterProps {
  elevationMeters: number;
  activeLevelId: TowerLevelId;
}

const MOBILE_SHORT_LABELS: Record<TowerLevelId, string> = {
  base: "Base",
  foundations: "Shaft",
  "glass-floor": "Glass",
  "deck-360": "360°",
  contact: "553m",
};

export function ElevationMeter({
  elevationMeters,
  activeLevelId,
}: ElevationMeterProps) {
  const heightPercent = Math.min(100, Math.max(0, (elevationMeters / 553) * 100));

  const scrollToLevel = (id: TowerLevelId) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Ordered bottom-to-top visually (553m at top, 0m at bottom)
  // so scrolling down visibly lifts the elevator cabin UP the track.
  const reversedLevels = [...TOWER_LEVELS].reverse();

  return (
    <>
      {/* Desktop Fixed Slim Vertical Elevator Track */}
      <aside
        aria-label="CN Tower Elevation Meter"
        className="fixed top-1/2 right-4 z-30 hidden -translate-y-1/2 xl:right-6 lg:block"
      >
        <div className="flex flex-col items-center rounded-3xl border border-white/20 bg-[#0C1528]/72 px-3 py-4 text-white shadow-2xl backdrop-blur-xl">
          {/* Live Altitude Readout */}
          <div className="flex flex-col items-center border-b border-white/15 pb-3 text-center">
            <span className="inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-[0.2em] text-amber-200/80">
              <ArrowUp className="h-2.5 w-2.5" />
              Alt
            </span>
            <span className="mt-0.5 font-mono text-base font-semibold tabular-nums text-white">
              {elevationMeters}m
            </span>
            <span className="font-mono text-[9px] text-white/50">
              / 553m
            </span>
          </div>

          {/* Vertical Shaft + Floor Buttons */}
          <div className="relative my-4 flex items-stretch gap-3">
            {/* Slim Elevator Shaft Rail */}
            <div className="relative mx-auto w-2.5 rounded-full bg-white/12">
              {/* Filled ascent trail from bottom (0m) upward */}
              <div
                className="absolute inset-x-0 bottom-0 rounded-full bg-gradient-to-t from-amber-400 via-sky-300 to-amber-200 transition-all duration-150"
                style={{ height: `${heightPercent}%` }}
              />
              {/* Moving Elevator Cabin Indicator */}
              <div
                className="absolute left-1/2 h-4 w-4 -translate-x-1/2 translate-y-1/2 rounded-full border-2 border-[#0C1528] bg-amber-300 shadow-[0_0_14px_rgba(251,191,36,0.9)] transition-all duration-150"
                style={{ bottom: `${heightPercent}%` }}
              />
            </div>

            {/* Floor Stop Selector Buttons (553m at top -> 0m at bottom) */}
            <div className="flex flex-col justify-between gap-4 py-0.5">
              {reversedLevels.map((level) => {
                const isActive = level.id === activeLevelId;
                return (
                  <button
                    key={level.id}
                    type="button"
                    onClick={() => scrollToLevel(level.id)}
                    className={`group flex flex-col items-start rounded-xl px-2 py-1 text-left transition-colors ${
                      isActive
                        ? "bg-white/15 text-white"
                        : "text-white/60 hover:bg-white/8 hover:text-white"
                    }`}
                  >
                    <span className="font-mono text-[10px] font-medium tabular-nums text-amber-200/90">
                      {level.meters}m
                    </span>
                    <span className="text-[11px] font-medium leading-tight whitespace-nowrap">
                      {level.navLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Compact Floating Floor Bar — fits all 5 stops without clipping */}
      <div className="fixed inset-x-3 bottom-3 z-30 flex justify-center lg:hidden">
        <div className="flex w-full max-w-md items-center justify-between gap-1 rounded-full border border-white/20 bg-[#0C1528]/90 px-2.5 py-1.5 text-white shadow-xl backdrop-blur-xl">
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-300/20 px-2 py-1 font-mono text-[10px] font-semibold tabular-nums text-amber-200">
            <Compass className="h-3 w-3" />
            {elevationMeters}m
          </span>
          <div className="flex flex-1 items-center justify-around gap-0.5">
            {TOWER_LEVELS.map((level) => {
              const isActive = level.id === activeLevelId;
              return (
                <button
                  key={level.id}
                  type="button"
                  onClick={() => scrollToLevel(level.id)}
                  className={`rounded-full px-2 py-1 text-[11px] font-medium whitespace-nowrap transition-colors ${
                    isActive
                      ? "bg-white text-[#0C1528]"
                      : "text-white/75 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {MOBILE_SHORT_LABELS[level.id]}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
