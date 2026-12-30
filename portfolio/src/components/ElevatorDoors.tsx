import { useEffect, useState } from "react";

interface ElevatorDoorsProps {
  reducedMotion: boolean;
}

export function ElevatorDoors({ reducedMotion }: ElevatorDoorsProps) {
  const [phase, setPhase] = useState<"closed" | "opening" | "done">(() =>
    reducedMotion ? "done" : "closed",
  );

  useEffect(() => {
    if (reducedMotion) {
      setPhase("done");
      return;
    }

    const openTimer = window.setTimeout(() => {
      setPhase("opening");
    }, 220);

    const finishTimer = window.setTimeout(() => {
      setPhase("done");
    }, 1550);

    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.key === "Escape" ||
        event.key === " " ||
        event.key === "Enter"
      ) {
        setPhase("done");
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(openTimer);
      window.clearTimeout(finishTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [reducedMotion]);

  if (phase === "done") {
    return null;
  }

  const isOpening = phase === "opening";

  return (
    <div
      className="fixed inset-0 z-[120] overflow-hidden"
      onClick={() => setPhase("done")}
      role="presentation"
    >
      {/* Left Elevator Door */}
      <div
        className="absolute inset-y-0 left-0 w-1/2 border-r border-amber-200/20 bg-gradient-to-br from-[#1C2331] via-[#151B27] to-[#0E131D] shadow-2xl"
        style={{
          transform: isOpening
            ? "translate3d(-102%, 0, 0)"
            : "translate3d(0, 0, 0)",
          transition: "transform 1150ms cubic-bezier(0.76, 0, 0.24, 1)",
          willChange: "transform",
        }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-y-0 right-5 w-px bg-white/8"
        />
      </div>

      {/* Right Elevator Door */}
      <div
        className="absolute inset-y-0 right-0 w-1/2 border-l border-amber-200/20 bg-gradient-to-bl from-[#1C2331] via-[#151B27] to-[#0E131D] shadow-2xl"
        style={{
          transform: isOpening
            ? "translate3d(102%, 0, 0)"
            : "translate3d(0, 0, 0)",
          transition: "transform 1150ms cubic-bezier(0.76, 0, 0.24, 1)",
          willChange: "transform",
        }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-5 w-px bg-white/8"
        />
      </div>

      {/* Subtle Ground Level Seam Indicator */}
      <div
        className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center"
        style={{
          opacity: isOpening ? 0 : 1,
          transition: "opacity 280ms ease-out",
        }}
      >
        <div className="rounded-full border border-amber-200/30 bg-[#0D1320]/90 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.24em] text-amber-200 shadow-lg">
          0m · Ground
        </div>
      </div>

      {/* Skippable control */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setPhase("done");
        }}
        className="absolute right-5 bottom-5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-white/80 backdrop-blur-xs hover:bg-white/20 hover:text-white"
      >
        Skip
      </button>
    </div>
  );
}
