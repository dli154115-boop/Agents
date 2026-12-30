import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import { portfolioData } from "../data/portfolio";

interface FloorSayHiProps {
  finaleProgress: number;
  reducedMotion: boolean;
}

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

export function FloorSayHi({
  finaleProgress,
  reducedMotion,
}: FloorSayHiProps) {
  const { sayHi } = portfolioData;
  const [copied, setCopied] = useState(false);

  const glow = reducedMotion ? 1 : clamp01(finaleProgress * 1.15);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(sayHi.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${sayHi.email}`;
    }
  };

  return (
    <section
      id="say-hi"
      className="relative flex min-h-[85vh] items-center pt-20 pb-28 lg:py-32"
    >
      <div className="mx-auto w-full max-w-5xl px-5 sm:px-8 lg:pr-36 xl:pr-24">
        {/* Finale Antenna Beacon Visual */}
        <div className="mb-8 flex flex-col items-center justify-center">
          <div className="relative flex flex-col items-center">
            <div
              aria-hidden="true"
              className="h-14 w-14 rounded-full bg-amber-300/35 blur-xl"
              style={{
                opacity: 0.25 + glow * 0.75,
                transform: `scale(${0.8 + glow * 0.45})`,
              }}
            />
            <span
              className={`absolute top-5 h-3.5 w-3.5 rounded-full bg-amber-200 shadow-[0_0_24px_rgba(253,224,71,1)] ${
                !reducedMotion ? "animate-beacon" : ""
              }`}
              style={{ opacity: 0.35 + glow * 0.65 }}
            />
            <div
              aria-hidden="true"
              className="-mt-6 h-14 w-0.5 bg-gradient-to-b from-amber-200 via-amber-100/60 to-transparent"
              style={{ opacity: 0.35 + glow * 0.65 }}
            />
          </div>
        </div>

        <div className="glass-summit reveal-card overflow-hidden rounded-[2rem] p-6 text-white sm:p-10 lg:p-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-200/30 bg-white/8 px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-amber-200">
            <span>553m · Antenna</span>
          </div>

          <h2 className="mt-4 font-display text-4xl leading-[1.06] text-white sm:text-5xl">
            {sayHi.heading}
          </h2>

          <p className="mt-4 max-w-xl text-lg leading-[1.7] text-slate-200 sm:text-xl">
            {sayHi.copy}
          </p>

          {/* Direct Links */}
          <div className="mt-9 grid gap-3.5 sm:grid-cols-2">
            {/* Email */}
            <div className="flex min-w-0 flex-col items-start justify-between gap-3 rounded-2xl border border-white/14 bg-white/6 p-4 sm:col-span-2 sm:flex-row sm:items-center">
              <div className="flex w-full min-w-0 flex-1 items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-200/15 text-amber-200">
                  <Mail className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-white/60">
                    Email
                  </p>
                  <a
                    href={`mailto:${sayHi.email}`}
                    className="block break-all text-sm font-semibold text-white hover:underline sm:text-base"
                  >
                    {sayHi.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex shrink-0 items-center gap-1.5 self-end rounded-full border border-white/20 px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/12 sm:self-auto"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-300" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy
                  </>
                )}
              </button>
            </div>

            {/* LinkedIn */}
            <a
              href={sayHi.linkedin.href}
              target="_blank"
              rel="noreferrer"
              className="group flex min-w-0 items-center justify-between gap-3 rounded-2xl border border-white/14 bg-white/6 p-4 transition-colors hover:bg-white/10"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-200/15 text-amber-200">
                  <Linkedin className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-white/60">
                    {sayHi.linkedin.label}
                  </p>
                  <p className="truncate text-sm font-semibold text-white">
                    {sayHi.linkedin.handle}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-white/70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            {/* GitHub */}
            <a
              href={sayHi.github.href}
              target="_blank"
              rel="noreferrer"
              className="group flex min-w-0 items-center justify-between gap-3 rounded-2xl border border-white/14 bg-white/6 p-4 transition-colors hover:bg-white/10"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-200/15 text-amber-200">
                  <Github className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-white/60">
                    {sayHi.github.label}
                  </p>
                  <p className="truncate text-sm font-semibold text-white">
                    {sayHi.github.handle}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-white/70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Small Resume Link */}
          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-5 text-xs text-white/70">
            <a
              href={
                sayHi.resumeUrl ??
                `mailto:${sayHi.email}?subject=${encodeURIComponent("Resume")}`
              }
              download={sayHi.resumeUrl ? sayHi.resumeFilename : undefined}
              className="inline-flex items-center gap-1.5 font-medium text-amber-200 transition-colors hover:text-amber-100 hover:underline"
            >
              <FileText className="h-3.5 w-3.5" />
              Resume
            </a>
            <p className="font-mono text-[11px] text-white/55">
              Daniel Li · Toronto
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
