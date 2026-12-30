import { portfolioData } from "../data/portfolio";

interface FloorBadmintonProps {
  sectionProgress: number;
  reducedMotion: boolean;
}

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

export function FloorBadminton({
  sectionProgress,
  reducedMotion,
}: FloorBadmintonProps) {
  const { badminton } = portfolioData;
  const visiblePhotos = badminton.photos.filter((photo) => Boolean(photo.url));

  // Parabolic flight arc tied to scroll (plays forward scrolling down & backward scrolling up)
  const t = reducedMotion ? 0.5 : clamp01(sectionProgress);
  const arcXPercent = 6 + t * 88;
  const arcLiftPx = 4 * t * (1 - t) * 76;
  // Derivative dy/dx of parabola gives natural shuttlecock nose-lead tilt
  const slope = (1 - 2 * t) * 3.1;
  const tiltDeg = Math.round(-Math.atan(slope) * (180 / Math.PI) + 18);

  return (
    <section
      id="badminton"
      className="relative flex min-h-[88vh] items-center py-24 lg:py-32"
    >
      <div className="mx-auto w-full max-w-5xl px-5 sm:px-8 lg:pr-36 xl:pr-24">
        {/* Signature Animation: Shuttlecock flying in an arc tied to scroll */}
        <div
          aria-hidden="true"
          className="relative mb-6 h-28 w-full overflow-hidden rounded-3xl border border-white/30 bg-white/14 backdrop-blur-xs sm:h-32"
        >
          {/* Dashed flight path */}
          <svg
            viewBox="0 0 800 130"
            className="absolute inset-0 h-full w-full"
            preserveAspectRatio="none"
          >
            <path
              d="M 48 108 Q 400 -24 752 108"
              fill="none"
              stroke="rgba(255, 255, 255, 0.45)"
              strokeWidth="2"
              strokeDasharray="6 8"
            />
            {/* Minimal net hint in center */}
            <line
              x1="400"
              y1="94"
              x2="400"
              y2="130"
              stroke="rgba(255, 255, 255, 0.5)"
              strokeWidth="2"
            />
          </svg>

          {/* Moving Shuttlecock (transform only) */}
          <div
            className="absolute bottom-3 left-0"
            style={{
              left: `${arcXPercent}%`,
              transform: `translate3d(-50%, ${-arcLiftPx}px, 0) rotate(${tiltDeg}deg)`,
              willChange: "transform",
            }}
          >
            <svg
              width="42"
              height="32"
              viewBox="0 0 42 32"
              fill="none"
              className="drop-shadow-md"
            >
              {/* Feather skirt trailing behind cork */}
              <path
                d="M27 16 L6 5 L10 16 L6 27 Z"
                fill="rgba(255, 255, 255, 0.92)"
                stroke="#0F2D54"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <line
                x1="25"
                y1="16"
                x2="10"
                y2="11"
                stroke="#0F2D54"
                strokeWidth="1.1"
              />
              <line
                x1="25"
                y1="16"
                x2="10"
                y2="21"
                stroke="#0F2D54"
                strokeWidth="1.1"
              />
              <line
                x1="15"
                y1="10"
                x2="15"
                y2="22"
                stroke="#0F2D54"
                strokeWidth="1.1"
              />
              {/* Cork tip leading the flight */}
              <path
                d="M26 11 C34 11 37 13.2 37 16 C37 18.8 34 21 26 21 Z"
                fill="#FDE68A"
                stroke="#0F2D54"
                strokeWidth="1.6"
              />
            </svg>
          </div>
        </div>

        {/* Main Content Card */}
        <div className="glass-day reveal-card rounded-[2rem] p-7 text-slate-900 sm:p-10 lg:p-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-900/15 bg-sky-900/8 px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-sky-950">
            <span>100m · {badminton.heading}</span>
          </div>

          <h2 className="mt-5 max-w-2xl font-display text-4xl leading-[1.06] text-slate-950 sm:text-5xl">
            {badminton.lead}
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-[1.8] text-slate-700 sm:text-lg">
            {badminton.body}
          </p>

          <div className="mt-7 flex flex-wrap gap-2.5">
            {badminton.highlights.map((item) => (
              <span
                key={item}
                className="rounded-full border border-slate-900/10 bg-white/85 px-4 py-1.5 text-xs font-semibold text-slate-800 sm:text-sm"
              >
                {item}
              </span>
            ))}
          </div>

          {/* Up to 3 easy-to-swap photo frames. Frames without a URL stay hidden. */}
          {visiblePhotos.length > 0 && (
            <div className="mt-9 grid gap-4 sm:grid-cols-3">
              {visiblePhotos.map((photo) => (
                <figure
                  key={photo.id}
                  className="overflow-hidden rounded-2xl border border-slate-900/10 bg-white shadow-xs"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <img
                      src={photo.url!}
                      alt={photo.alt}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  {photo.caption && (
                    <figcaption className="px-3.5 py-2 text-xs font-medium text-slate-600">
                      {photo.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
