import { useEffect } from "react";
import { createPortal } from "react-dom";
import { CheckCircle2, Circle, ClipboardList, X } from "lucide-react";
import { getLogisticsChecklist, portfolioData } from "../data/portfolio";

interface DraftChecklistDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function DraftChecklistDrawer({
  open,
  onOpenChange,
}: DraftChecklistDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onOpenChange(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onOpenChange]);

  if (!portfolioData.showDraftChecklist) {
    return null;
  }

  const tasks = getLogisticsChecklist();
  const remaining = tasks.filter((t) => !t.done).length;

  return (
    <>
      {/* Desktop bottom-left floating pill; on mobile it lives cleanly inside the top Navbar */}
      <button
        type="button"
        onClick={() => onOpenChange(true)}
        className="fixed bottom-5 left-5 z-30 hidden items-center gap-2 rounded-full border border-white/25 bg-[#0C1528]/80 px-4 py-2 text-xs font-semibold text-white shadow-xl backdrop-blur-xl transition-all hover:bg-[#0C1528] lg:inline-flex"
      >
        <ClipboardList className="h-3.5 w-3.5 text-amber-200" />
        <span>Logistics</span>
        <span className="rounded-full bg-amber-300/20 px-2 py-0.5 font-mono text-[10px] text-amber-200">
          {remaining} left
        </span>
      </button>

      {open &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex justify-start bg-slate-950/70 backdrop-blur-[2px]"
            role="dialog"
            aria-modal="true"
            aria-label="Draft logistics checklist"
            onClick={() => onOpenChange(false)}
          >
            <div
              className="flex h-full w-full max-w-md flex-col border-r border-slate-200 bg-[#FAF9F6] text-slate-900 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-5">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-amber-800">
                    Rough Draft Mode
                  </p>
                  <h2 className="mt-1 font-display text-3xl text-slate-950">
                    Logistics to finish later
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    Everything lives in{" "}
                    <code className="font-mono text-slate-900">
                      src/data/portfolio.ts
                    </code>
                    . Set{" "}
                    <code className="font-mono text-slate-900">
                      showDraftChecklist: false
                    </code>{" "}
                    to hide this button once ready.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenChange(false)}
                  className="rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                  aria-label="Close checklist"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-5">
                <ul className="space-y-3">
                  {tasks.map((task) => (
                    <li
                      key={task.id}
                      className="rounded-2xl border border-slate-200 bg-white p-4"
                    >
                      <div className="flex items-start gap-3">
                        {task.done ? (
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                        ) : (
                          <Circle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                        )}
                        <div>
                          <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                            {task.section}
                          </span>
                          <p className="text-sm font-semibold text-slate-900">
                            {task.label}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-slate-600">
                            {task.howToUpdate}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
