import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  FileDown,
  Github,
  Linkedin,
  Mail,
  Radio,
  Send,
} from "lucide-react";
import { portfolioData } from "../data/portfolio";

export function LevelAntennaContact() {
  const { contact } = portfolioData;
  const [copied, setCopied] = useState(false);
  const [resumeNotice, setResumeNotice] = useState(false);

  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submittedState, setSubmittedState] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${contact.email}`;
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio note from ${name.trim() || "a visitor"}`,
    );
    const body = encodeURIComponent(
      `Hi Daniel,\n\n${message.trim()}\n\n— ${name.trim()}${
        senderEmail.trim() ? ` (${senderEmail.trim()})` : ""
      }`,
    );

    const mailtoUrl = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    setSubmittedState(
      `Opening your email client to send directly to ${contact.email}.`,
    );
    window.location.href = mailtoUrl;
  };

  return (
    <section id="contact" className="relative pt-24 pb-28 lg:pt-32 lg:pb-32">
      <div className="mx-auto w-full max-w-5xl px-5 sm:px-8 lg:pr-36 xl:pr-24">
        {/* Summit Beacon Header */}
        <div className="reveal-card max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/35 bg-white/8 px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-amber-200 backdrop-blur-md">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-beacon absolute inline-flex h-full w-full rounded-full bg-amber-300 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-amber-300" />
            </span>
            <Radio className="h-3.5 w-3.5" />
            <span>The Antenna · 553m · What&apos;s Next &amp; Contact</span>
          </div>

          <h2 className="mt-4 font-display text-4xl leading-[1.06] text-white sm:text-5xl">
            {contact.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-200/90 sm:text-lg">
            {contact.vision}
          </p>
        </div>

        <div className="glass-summit reveal-card mt-10 overflow-hidden rounded-[2rem] p-5 text-white sm:p-9 lg:p-11">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Column: Direct Links & Resume PDF */}
            <div className="min-w-0 space-y-4 lg:col-span-6">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-amber-200/90">
                Direct Signal
              </p>

              {/* Email */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/12 bg-white/6 p-4 sm:flex-nowrap">
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-200/15 text-amber-200">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-white/60">
                      Email
                    </p>
                    <a
                      href={`mailto:${contact.email}`}
                      className="block truncate text-sm font-semibold text-white hover:underline sm:text-base"
                    >
                      {contact.email}
                    </a>
                    <p className="mt-0.5 text-[11px] leading-snug text-white/55">
                      {contact.emailNote}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/20 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/12"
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
                href={contact.linkedin.href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between gap-3 rounded-2xl border border-white/12 bg-white/6 p-4 transition-colors hover:bg-white/10"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-200/15 text-amber-200">
                    <Linkedin className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-white/60">
                      LinkedIn
                    </p>
                    <p className="truncate text-sm font-semibold text-white sm:text-base">
                      {contact.linkedin.label}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-white/70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              {/* GitHub */}
              <a
                href={contact.github.href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between gap-3 rounded-2xl border border-white/12 bg-white/6 p-4 transition-colors hover:bg-white/10"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-200/15 text-amber-200">
                    <Github className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-white/60">
                        GitHub
                      </p>
                      {!contact.github.isPublicReady && (
                        <span className="rounded-full bg-white/10 px-2 py-0.5 font-mono text-[10px] text-amber-200">
                          {contact.github.draftNote}
                        </span>
                      )}
                    </div>
                    <p className="truncate text-sm font-semibold text-white sm:text-base">
                      {contact.github.label}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-white/70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              {/* Resume PDF Download */}
              <div className="pt-2">
                {contact.resumeUrl ? (
                  <a
                    href={contact.resumeUrl}
                    download={contact.resumeFilename}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-amber-200 px-6 py-3.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-100"
                  >
                    <FileDown className="h-4 w-4" />
                    Download Resume (PDF)
                  </a>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => setResumeNotice((prev) => !prev)}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-amber-200 px-6 py-3.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-100"
                    >
                      <FileDown className="h-4 w-4" />
                      Download Resume (PDF)
                    </button>
                    {resumeNotice && (
                      <p className="mt-3 rounded-xl border border-amber-200/25 bg-amber-200/10 px-4 py-3 text-xs leading-relaxed text-amber-100">
                        Draft slot: drop{" "}
                        <code className="font-mono">
                          {contact.resumeFilename}
                        </code>{" "}
                        into <code className="font-mono">portfolio/public/</code>{" "}
                        and set <code className="font-mono">contact.resumeUrl</code>{" "}
                        in <code className="font-mono">src/data/portfolio.ts</code>.
                      </p>
                    )}
                  </>
                )}
              </div>
            </div>

            {/* Right Column: Minimal Contact Form */}
            <div className="min-w-0 lg:col-span-6">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-amber-200/90">
                Send a Quick Note
              </p>

              <form onSubmit={handleSubmit} className="mt-4 space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-white/80"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex from Acme AI"
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/8 px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-amber-200 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-white/80"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/8 px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-amber-200 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-white/80"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Let's chat about a GTM / partnerships role or grab coffee in Toronto..."
                    className="mt-1.5 w-full resize-none rounded-xl border border-white/15 bg-white/8 px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-amber-200 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/25 bg-white/12 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20"
                >
                  <Send className="h-4 w-4" />
                  Start the Conversation
                </button>

                {submittedState && (
                  <p className="rounded-xl border border-emerald-300/25 bg-emerald-400/10 px-4 py-2.5 text-xs text-emerald-100">
                    {submittedState}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>

        {/* Minimal Summit Footer */}
        <footer className="mt-12 flex flex-col items-center justify-between gap-2 border-t border-white/15 pt-6 text-xs text-white/60 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {portfolioData.hero.name} · Toronto,
            Canada
          </p>
          <p className="font-mono text-[11px]">
            0m Street Level → 553m CN Tower Summit
          </p>
        </footer>
      </div>
    </section>
  );
}
