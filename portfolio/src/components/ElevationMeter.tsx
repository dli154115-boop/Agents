import { useState } from "react";
import { ArrowDown, ArrowUp, ChevronUp, Compass, X } from "lucide-react";
import { TOWER_LEVELS, type TowerLevelId } from "../data/portfolio";

interface ElevationMeterProps {
  elevationMeters: number;
  activeLevelId: TowerLevelId;
}

export function ElevationMeter({
  elevationMeters,
  activeLevelId,
}: ElevationMeterProps) {
  const [mobilePanelOpen, setMobilePanelOpen] = useState(false);
  const heightPercent = Math.min(100, Math.max(0, (elevationMeters / 553) * 100));

  const scrollToLevel = (id: TowerLevelId) => {
    setMobilePanelOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const activeIndex = Math.max(
    0,
    TOWER_LEVELS.findIndex((l) => l.id === activeLevelId),
  );
  const activeLevel = TOWER_LEVELS[activeIndex] ?? TOWER_LEVELS[0];
  const nextLevel = TOWER_LEVELS[activeIndex + 1];
  const prevLevel = TOWER_LEVELS[activeIndex - 1];

  // Visually 553m at top -> 0m at bottom so scrolling down lifts the glass elevator UP
  const reversedLevels = [...TOWER_LEVELS].reverse();

  return (
    <>
      {/* Desktop Fixed Vertical Elevator Track */}
      <aside
        aria-label="CN Tower Elevation Meter"
        className="fixed top-1/2 right-4 z-30 hidden -translate-y-1/2 xl:right-6 lg:block"
      >
        <div className="flex flex-col items-center rounded-3xl border border-white/20 bg-[#0C1528]/74 px-3 py-4 text-white shadow-2xl backdrop-blur-xl">
          <div className="flex flex-col items-center border-b border-white/15 pb-3 text-center">
            <span className="inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-[0.2em] text-amber-200/80">
              <ArrowUp className="h-2.5 w-2.5" />
              Alt
            </span>
            <span className="mt-0.5 font-mono text-base font-semibold tabular-nums text-white">
              {elevationMeters}m
            </span>
            <span className="font-mono text-[9px] text-white/50">/ 553m</span>
          </div>

          <div className="relative my-4 flex items-stretch gap-3">
            {/* Tower Shaft Track with Rising Glass Elevator Cabin */}
            <div className="relative mx-auto w-3 rounded-full bg-white/12">
              <div
                className="absolute inset-x-0 bottom-0 rounded-full bg-gradient-to-t from-amber-400 via-sky-300 to-amber-200"
                style={{ height: `${heightPercent}%` }}
              />
              {/* Glass Elevator Cabin */}
              <div
                className="absolute left-1/2 flex h-5 w-4 -translate-x-1/2 translate-y-1/2 items-center justify-center rounded-md border border-amber-200 bg-sky-100/90 shadow-[0_0_16px_rgba(253,224,71,0.85)]"
                style={{ bottom: `${heightPercent}%` }}
              >
                <span className="h-2 w-1.5 rounded-xs bg-sky-900/55" />
              </div>
            </div>

            {/* 6 Clickable Floor Stops */}
            <div className="flex flex-col justify-between gap-3 py-0.5">
              {reversedLevels.map((level) => {
                const isActive = level.id === activeLevelId;
                return (
                  <button
                    key={level.id}
                    type="button"
                    onClick={() => scrollToLevel(level.id)}
                    className={`flex flex-col items-start rounded-xl px-2 py-1 text-left transition-colors ${
                      isActive
                        ? "bg-white/16 text-white"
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

      {/* Mobile Compact Elevator Selector with Exact Floor Names */}
      <div className="fixed inset-x-3 bottom-3 z-30 flex flex-col items-center gap-2 lg:hidden">
        {mobilePanelOpen && (
          <div className="w-full max-w-xs rounded-2xl border border-white/20 bg-[#0C1528]/95 p-2.5 text-white shadow-2xl backdrop-blur-xl">
            <div className="mb-1.5 flex items-center justify-between px-2 py-1">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-amber-200/80">
                Choose Floor
              </span>
              <button
                type="button"
                onClick={() => setMobilePanelOpen(false)}
                className="rounded-lg p-1 text-white/70 hover:bg-white/10 hover:text-white"
                aria-label="Close floor selector"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {TOWER_LEVELS.map((level) => {
                const isActive = level.id === activeLevelId;
                return (
                  <button
                    key={level.id}
                    type="button"
                    onClick={() => scrollToLevel(level.id)}
                    className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs font-medium ${
                      isActive
                        ? "bg-white text-[#0C1528]"
                        : "bg-white/6 text-white/85 hover:bg-white/12"
                    }`}
                  >
                    <span>{level.navLabel}</span>
                    <span className="font-mono text-[10px] opacity-70">
                      {level.meters}m
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="flex items-center gap-1.5 rounded-full border border-white/20 bg-[#0C1528]/90 px-2 py-1.5 text-white shadow-xl backdrop-blur-xl">
          <button
            type="button"
            disabled={!prevLevel}
            onClick={() => prevLevel && scrollToLevel(prevLevel.id)}
            className="flex h-7 w-7 items-center justify-center rounded-full text-white/80 hover:bg-white/10 disabled:opacity-30"
            aria-label="Go down one floor"
          >
            <ArrowDown className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setMobilePanelOpen((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white"
            aria-expanded={mobilePanelOpen}
          >
            <Compass className="h-3.5 w-3.5 text-amber-200" />
            <span className="font-mono text-[11px] font-semibold tabular-nums text-amber-200">
              {elevationMeters}m
            </span>
            <span className="text-white/40">·</span>
            <span>{activeLevel.navLabel}</span>
            <ChevronUp
              className={`h-3.5 w-3.5 text-white/70 transition-transform ${
                mobilePanelOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          <button
            type="button"
            disabled={!nextLevel}
            onClick={() => nextLevel && scrollToLevel(nextLevel.id)}
            className="flex h-7 w-7 items-center justify-center rounded-full text-white/80 hover:bg-white/10 disabled:opacity-30"
            aria-label="Go up one floor"
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </>
  );
}
