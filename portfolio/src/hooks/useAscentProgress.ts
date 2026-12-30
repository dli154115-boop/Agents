import { useEffect, useState } from "react";
import { TOWER_LEVELS, type TowerLevelId } from "../data/portfolio";

export interface AscentState {
  progress: number; // 0 to 1
  elevationMeters: number; // 0 to 553
  activeLevelId: TowerLevelId;
  scrollY: number;
}

export function useAscentProgress(): AscentState {
  const [state, setState] = useState<AscentState>({
    progress: 0,
    elevationMeters: 0,
    activeLevelId: "base",
    scrollY: 0,
  });

  useEffect(() => {
    let rafId = 0;

    const measure = () => {
      const scrollY = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;

      // Measure actual anchor section positions so the elevation meter
      // lands cleanly on each CN Tower landmark height (0m, 175m, 342m, 400m, 553m).
      const anchorPoints: { id: TowerLevelId; y: number; meters: number }[] = [];
      for (const level of TOWER_LEVELS) {
        const el = document.getElementById(level.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          anchorPoints.push({
            id: level.id,
            y: Math.max(0, rect.top + scrollY - window.innerHeight * 0.25),
            meters: level.meters,
          });
        }
      }

      let elevationMeters = Math.round(progress * 553);
      let activeLevelId: TowerLevelId = "base";

      if (anchorPoints.length >= 2) {
        // Pin first anchor to 0 and last anchor to max scrollable position
        anchorPoints[0].y = 0;
        anchorPoints[anchorPoints.length - 1].y = Math.max(
          anchorPoints[anchorPoints.length - 1].y,
          docHeight * 0.92,
        );

        if (scrollY <= anchorPoints[0].y) {
          elevationMeters = 0;
          activeLevelId = anchorPoints[0].id;
        } else if (scrollY >= docHeight - 4) {
          elevationMeters = 553;
          activeLevelId = anchorPoints[anchorPoints.length - 1].id;
        } else {
          for (let i = 0; i < anchorPoints.length - 1; i++) {
            const curr = anchorPoints[i];
            const next = anchorPoints[i + 1];
            if (scrollY >= curr.y && scrollY <= next.y) {
              const span = Math.max(1, next.y - curr.y);
              const t = Math.min(1, Math.max(0, (scrollY - curr.y) / span));
              elevationMeters = Math.round(
                curr.meters + (next.meters - curr.meters) * t,
              );
              activeLevelId = t < 0.55 ? curr.id : next.id;
              break;
            }
          }
          const last = anchorPoints[anchorPoints.length - 1];
          if (scrollY > last.y) {
            elevationMeters = 553;
            activeLevelId = last.id;
          }
        }
      }

      setState({
        progress,
        elevationMeters,
        activeLevelId,
        scrollY,
      });
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return state;
}

export function useRevealOnScroll() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll(".reveal-card"));
    if (elements.length === 0) return;

    if (typeof IntersectionObserver === "undefined") {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}
