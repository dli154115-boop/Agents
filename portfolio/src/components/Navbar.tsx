import { useState } from "react";
import { Menu, X } from "lucide-react";
import {
  portfolioData,
  TOWER_LEVELS,
  type TowerLevelId,
} from "../data/portfolio";

interface NavbarProps {
  elevationMeters: number;
  activeLevelId: TowerLevelId;
}

export function Navbar({ elevationMeters, activeLevelId }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/15 bg-[#0C1528]/72 text-white backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#roots"
          className="group flex items-center gap-3 focus:outline-none"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-amber-200/30 bg-white/10 font-serif text-base italic text-amber-100 transition-transform group-hover:scale-105">
            DL
          </span>
          <div className="flex items-center gap-2.5">
            <span className="text-sm font-semibold tracking-tight text-white">
              {portfolioData.site.name}
            </span>
            <span className="hidden rounded-full border border-white/15 bg-white/8 px-2.5 py-0.5 font-mono text-[11px] tabular-nums text-amber-200 sm:inline-block">
              {elevationMeters}m / 553m
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {TOWER_LEVELS.map((level) => {
            const isActive = level.id === activeLevelId;
            return (
              <a
                key={level.id}
                href={`#${level.id}`}
                className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-white text-[#0C1528]"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                }`}
              >
                {level.navLabel}
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 text-white md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/15 bg-[#0C1528]/95 px-5 py-4 backdrop-blur-xl md:hidden">
          <nav className="flex flex-col gap-1.5" aria-label="Mobile navigation">
            {TOWER_LEVELS.map((level) => {
              const isActive = level.id === activeLevelId;
              return (
                <a
                  key={level.id}
                  href={`#${level.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                    isActive
                      ? "bg-white text-[#0C1528]"
                      : "text-white/80 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <span>{level.navLabel}</span>
                  <span className="font-mono text-xs opacity-70">
                    {level.meterLabel}
                  </span>
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
