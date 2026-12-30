import { useEffect, useState } from "react";
import { TOWER_LEVELS, type TowerLevelId } from "../data/portfolio";

export type SectionProgressMap = Record<TowerLevelId, number>;

export interface AscentState {
  progress: number;
  elevationMeters: number;
  activeLevelId: TowerLevelId;
  scrollY: number;
  sectionProgress: SectionProgressMap;
  reducedMotion: boolean;
  isMobile: boolean;
}

const INITIAL_SECTION_PROGRESS: SectionProgressMap = {
  roots: 0,
  badminton: 0,
  work: 0,
  "how-i-think": 0,
  "who-i-am": 0,
  "say-hi": 0,
};

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

export function useAscentProgress(): AscentState {
  const [state, setState] = useState<AscentState>(() => ({
    progress: 0,
    elevationMeters: 0,
    activeLevelId: "roots",
    scrollY: 0,
    sectionProgress: INITIAL_SECTION_PROGRESS,
    reducedMotion:
      typeof window !== "undefined"
        ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
        : false,
    isMobile: typeof window !== "undefined" ? window.innerWidth < 768 : false,
  }));

  useEffect(() => {
    let rafId = 0;
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const measure = () => {
      const scrollY = window.scrollY;
      const vh = window.innerHeight || 800;
      const docHeight = document.documentElement.scrollHeight - vh;
      const progress = docHeight > 0 ? clamp01(scrollY / docHeight) : 0;

      const anchorPoints: { id: TowerLevelId; y: number; meters: number }[] = [];
      const sectionProgress: SectionProgressMap = { ...INITIAL_SECTION_PROGRESS };

      // Determine active floor by whichever section spans or sits closest to the reading line
      const readingLine = vh * 0.4;
      let activeLevelId: TowerLevelId = "roots";
      let bestDistance = Number.POSITIVE_INFINITY;

      for (const level of TOWER_LEVELS) {
        const el = document.getElementById(level.id);
        if (!el) continue;

        const rect = el.getBoundingClientRect();
        const sectionTopDoc = rect.top + scrollY;
        const height = Math.max(1, rect.height);

        const distToReadingLine =
          readingLine >= rect.top && readingLine <= rect.bottom
            ? 0
            : Math.min(
                Math.abs(rect.top - readingLine),
                Math.abs(rect.bottom - readingLine),
              );

        if (distToReadingLine < bestDistance) {
          bestDistance = distToReadingLine;
          activeLevelId = level.id;
        }

        if (level.id === "roots") {
          sectionProgress.roots = clamp01(scrollY / Math.max(320, height * 0.65));
        } else if (level.id === "how-i-think") {
          // Measure the glass panel stage directly so split -> light-up -> rejoin -> city reveal
          // finishes while the glass floor stage is still squarely visible in the viewport.
          const stageEl = document.getElementById("glass-panel-stage") ?? el;
          const stageRect = stageEl.getBoundingClientRect();
          const stageTopDoc = stageRect.top + scrollY;
          const startY = stageTopDoc - vh * 0.88;
          const endY = stageTopDoc - vh * 0.14;
          sectionProgress["how-i-think"] = clamp01(
            (scrollY - startY) / Math.max(180, endY - startY),
          );
        } else if (level.id === "say-hi") {
          const start = sectionTopDoc - vh * 0.85;
          const end = Math.max(start + 120, docHeight - 16);
          sectionProgress["say-hi"] = clamp01((scrollY - start) / (end - start));
        } else {
          const enterY = sectionTopDoc - vh * 0.82;
          const exitY = sectionTopDoc + height - vh * 0.25;
          sectionProgress[level.id] = clamp01(
            (scrollY - enterY) / Math.max(1, exitY - enterY),
          );
        }

        anchorPoints.push({
          id: level.id,
          y: Math.max(0, sectionTopDoc - vh * 0.22),
          meters: level.meters,
        });
      }

      let elevationMeters = Math.round(progress * 553);

      if (anchorPoints.length >= 2) {
        anchorPoints[0].y = 0;
        anchorPoints[anchorPoints.length - 1].y = Math.max(
          anchorPoints[anchorPoints.length - 1].y,
          docHeight * 0.9,
        );

        if (scrollY <= anchorPoints[0].y) {
          elevationMeters = 0;
          activeLevelId = anchorPoints[0].id;
        } else if (scrollY >= docHeight - 6) {
          elevationMeters = 553;
          activeLevelId = anchorPoints[anchorPoints.length - 1].id;
        } else {
          for (let i = 0; i < anchorPoints.length - 1; i++) {
            const curr = anchorPoints[i];
            const next = anchorPoints[i + 1];
            if (scrollY >= curr.y && scrollY <= next.y) {
              const span = Math.max(1, next.y - curr.y);
              const t = clamp01((scrollY - curr.y) / span);
              elevationMeters = Math.round(
                curr.meters + (next.meters - curr.meters) * t,
              );
              break;
            }
          }
          const last = anchorPoints[anchorPoints.length - 1];
          if (scrollY > last.y) {
            elevationMeters = 553;
          }
        }
      }

      setState({
        progress,
        elevationMeters,
        activeLevelId,
        scrollY,
        sectionProgress,
        reducedMotion: motionQuery.matches,
        isMobile: window.innerWidth < 768,
      });
    };

    const scheduleMeasure = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", scheduleMeasure, { passive: true });
    window.addEventListener("resize", scheduleMeasure, { passive: true });
    motionQuery.addEventListener("change", scheduleMeasure);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleMeasure);
      window.removeEventListener("resize", scheduleMeasure);
      motionQuery.removeEventListener("change", scheduleMeasure);
    };
  }, []);

  return state;
}

export function useRevealOnScroll() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll(".reveal-card"));
    if (elements.length === 0) return;

    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          } else if (entry.boundingClientRect.top > window.innerHeight * 0.9) {
            entry.target.classList.remove("is-visible");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -24px 0px" },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}
