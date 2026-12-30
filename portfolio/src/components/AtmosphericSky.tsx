import type { DeckMood } from "../data/portfolio";

interface AtmosphericSkyProps {
  elevationMeters: number;
  progress: number;
  deckMood: DeckMood;
  finaleProgress: number;
  reducedMotion: boolean;
  isMobile: boolean;
}

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

const CITY_WINDOW_LIGHTS = [
  [112, 206],
  [124, 206],
  [112, 218],
  [248, 194],
  [262, 194],
  [248, 208],
  [262, 208],
  [356, 178],
  [370, 178],
  [356, 192],
  [370, 192],
  [474, 166],
  [488, 166],
  [474, 180],
  [488, 180],
  [474, 196],
  [596, 184],
  [610, 184],
  [736, 176],
  [750, 176],
  [736, 192],
  [750, 192],
  [864, 190],
  [878, 190],
  [1010, 182],
  [1024, 182],
  [1010, 198],
  [1024, 198],
  [1112, 200],
  [1278, 214],
  [1356, 196],
  [1370, 196],
];

const STAR_COORDS = [
  [110, 80, 1.4],
  [240, 150, 1.1],
  [390, 70, 1.6],
  [560, 125, 1.0],
  [710, 60, 1.7],
  [860, 118, 1.2],
  [1030, 72, 1.5],
  [1200, 148, 1.3],
  [1340, 88, 1.1],
  [180, 250, 1.0],
  [485, 225, 1.3],
  [805, 210, 1.1],
  [1125, 240, 1.4],
  [310, 340, 1.0],
  [960, 300, 1.2],
  [1280, 285, 1.5],
];

export function AtmosphericSky({
  elevationMeters,
  progress,
  deckMood,
  finaleProgress,
  reducedMotion,
  isMobile,
}: AtmosphericSkyProps) {
  // Smooth altitude weights across 0m -> 553m
  const groundWeight = 1 - clamp01((elevationMeters - 10) / 100);
  const morningSkyWeight =
    clamp01((elevationMeters - 20) / 80) *
    (1 - clamp01((elevationMeters - 260) / 90));
  const glassSkyWeight =
    clamp01((elevationMeters - 220) / 90) *
    (1 - clamp01((elevationMeters - 390) / 70));
  const deckWeight =
    clamp01((elevationMeters - 355) / 70) *
    (1 - clamp01((elevationMeters - 500) / 55));
  const summitWeight = clamp01((elevationMeters - 465) / 85);

  const isPeace = deckMood === "peace";
  const energyDeckWeight = deckWeight * (isPeace ? 0 : 1);
  const peaceDeckWeight = deckWeight * (isPeace ? 1 : 0);

  // Parallax shifts (transform only -> 60fps; lighter on mobile, disabled under reducedMotion)
  const motionScale = reducedMotion ? 0 : isMobile ? 0.35 : 1;
  const streetDrop = Math.round(clamp01(elevationMeters / 130) * 160 * motionScale);
  const cloudDropSlow = Math.round(progress * 150 * motionScale);
  const cloudDropFast = Math.round(progress * 260 * motionScale);
  const birdsShiftX = Math.round(
    (clamp01((elevationMeters - 90) / 190) - 0.5) * 180 * motionScale,
  );
  const birdsDropY = Math.round(
    clamp01((elevationMeters - 90) / 210) * 90 * motionScale,
  );
  const birdsOpacity =
    clamp01((elevationMeters - 85) / 60) *
    (1 - clamp01((elevationMeters - 265) / 65));

  // Tower concrete rib offset: moves smoothly downward as visitor scrolls down (riding UP)
  const ribCycle = reducedMotion ? 0 : ((progress * 960) % 120) * (isMobile ? 0.5 : 1);
  const shaftOpacity =
    clamp01((elevationMeters - 30) / 70) *
    (1 - clamp01((elevationMeters - 490) / 60));

  // Finale + Energy mood city lights
  const skylineVisibility = clamp01((elevationMeters - 360) / 100);
  const cityLightsIntensity = clamp01(
    Math.max(finaleProgress, energyDeckWeight * 0.92),
  );
  const antennaGlow = clamp01(finaleProgress * 1.15);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* 0m Ground: Warm Dawn Concrete & Urban Glow */}
      <div
        className="absolute inset-0"
        style={{
          opacity: groundWeight,
          background:
            "linear-gradient(180deg, #33455E 0%, #6D5C64 36%, #C08360 72%, #E5B488 90%, #433934 100%)",
        }}
      />

      {/* 100m - 250m: Crisp Clear Blue Sky */}
      <div
        className="absolute inset-0"
        style={{
          opacity: morningSkyWeight,
          background:
            "linear-gradient(180deg, #1E63AD 0%, #4690D2 44%, #88C0EA 80%, #D5ECFA 100%)",
        }}
      />

      {/* 342m Glass Floor: High-Altitude Azure */}
      <div
        className="absolute inset-0"
        style={{
          opacity: glassSkyWeight,
          background:
            "linear-gradient(180deg, #10356B 0%, #1F5B9E 48%, #4F92CF 84%, #9AC8EB 100%)",
        }}
      />

      {/* 447m 360° Deck: Mood A Full Energy (Lively Vibrant Twilight) */}
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{
          opacity: energyDeckWeight,
          background:
            "linear-gradient(180deg, #111B3C 0%, #2F2B63 38%, #8F3F65 72%, #E37E59 92%, #F4B176 100%)",
        }}
      />

      {/* 447m 360° Deck: Mood B Peace & Quiet (Soft Calm Golden Sunset) */}
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{
          opacity: peaceDeckWeight,
          background:
            "linear-gradient(180deg, #273B63 0%, #5B6080 38%, #B9827B 70%, #E7AE88 89%, #F5D0A9 100%)",
        }}
      />

      {/* 553m Summit: Deep Starlit Night */}
      <div
        className="absolute inset-0"
        style={{
          opacity: summitWeight,
          background:
            "linear-gradient(180deg, #060B18 0%, #0D1730 46%, #182A4D 82%, #293D63 100%)",
        }}
      />

      {/* Passing CN Tower Architectural Ribs (subtle depth while ascending between floors) */}
      {!isMobile && (
        <div
          className="absolute inset-y-0 left-0 hidden w-16 md:block"
          style={{
            opacity: shaftOpacity * 0.28,
            transform: `translate3d(0, ${ribCycle}px, 0)`,
            willChange: "transform",
          }}
        >
          <div className="h-[140vh] -translate-y-[120px] border-r border-white/30">
            {Array.from({ length: 14 }).map((_, i) => (
              <div
                key={i}
                className="flex h-[120px] items-center justify-end border-b border-white/20 pr-2"
              >
                <span className="h-1 w-3 rounded-full bg-white/35" />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Subtle Starfield above 430m */}
      <svg
        className="absolute inset-0 h-full w-full"
        style={{ opacity: clamp01(summitWeight * 0.95 + energyDeckWeight * 0.45) }}
        preserveAspectRatio="none"
        viewBox="0 0 1440 900"
      >
        {STAR_COORDS.map(([cx, cy, r], idx) => (
          <circle
            key={idx}
            cx={cx}
            cy={cy}
            r={r}
            fill="#FFF7EB"
            opacity={0.45 + (idx % 4) * 0.14}
          />
        ))}
      </svg>

      {/* Parallax Floating Clouds */}
      <div
        className="absolute inset-x-0 top-0 h-[120vh]"
        style={{
          opacity: clamp01(
            morningSkyWeight * 0.9 +
              glassSkyWeight * 0.55 +
              peaceDeckWeight * 0.75 +
              energyDeckWeight * 0.35,
          ),
          transform: `translate3d(0, ${cloudDropSlow}px, 0)`,
          willChange: "transform",
        }}
      >
        <div
          className={`${
            isPeace ? "animate-cloud-calm" : "animate-cloud-lively"
          } absolute top-[10%] left-[6%] h-24 w-72 rounded-full bg-white/30 blur-2xl`}
        />
        <div
          className={`${
            isPeace ? "animate-cloud-calm" : "animate-cloud-lively"
          } absolute top-[28%] right-[8%] h-28 w-96 rounded-full bg-white/24 blur-3xl`}
        />
        {!isMobile && (
          <div
            className={`${
              isPeace ? "animate-cloud-calm" : "animate-cloud-lively"
            } absolute top-[56%] left-[20%] h-24 w-80 rounded-full bg-white/22 blur-2xl`}
          />
        )}
      </div>

      {!isMobile && (
        <div
          className="absolute inset-x-0 top-0 h-[120vh]"
          style={{
            opacity: clamp01(morningSkyWeight * 0.8 + glassSkyWeight * 0.45),
            transform: `translate3d(0, ${cloudDropFast}px, 0)`,
            willChange: "transform",
          }}
        >
          <div className="absolute top-[18%] right-[24%] h-16 w-60 rounded-full bg-white/32 blur-xl" />
          <div className="absolute top-[46%] left-[8%] h-20 w-72 rounded-full bg-white/26 blur-2xl" />
        </div>
      )}

      {/* Subtle Parallax Birds gliding across mid-sky (100m - 260m) */}
      {!isMobile && (
        <svg
          className="animate-bird-glide absolute top-[22%] left-[14%] h-28 w-72"
          style={{
            opacity: birdsOpacity * 0.55,
            transform: `translate3d(${birdsShiftX}px, ${birdsDropY}px, 0)`,
            willChange: "transform, opacity",
          }}
          viewBox="0 0 280 110"
          fill="none"
        >
          <path
            d="M24 54 Q34 44 44 52 Q54 44 64 54"
            stroke="#16345C"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M112 34 Q120 26 128 33 Q136 26 144 34"
            stroke="#16345C"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M188 68 Q195 61 202 67 Q209 61 216 68"
            stroke="#16345C"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      )}

      {/* Ground-level Street Buildings Silhouette (recedes down as you leave 0m) */}
      <svg
        className="absolute inset-x-0 bottom-0 h-44 w-full"
        style={{
          opacity: groundWeight * 0.65,
          transform: `translate3d(0, ${streetDrop}px, 0)`,
          willChange: "transform, opacity",
        }}
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
      >
        <path
          d="M0 200 L0 140 L90 140 L90 108 L160 108 L160 150 L260 150 L260 98 L340 98 L340 132 L450 132 L450 155 L580 155 L580 102 L670 102 L670 142 L800 142 L800 115 L890 115 L890 148 L1030 148 L1030 96 L1120 96 L1120 138 L1260 138 L1260 120 L1350 120 L1350 150 L1440 150 L1440 200 Z"
          fill="#1D1918"
        />
      </svg>

      {/* Panoramic Toronto Skyline with Illuminated City Lights & Glowing 553m Antenna */}
      <svg
        className="absolute inset-x-0 bottom-0 h-60 w-full"
        style={{ opacity: skylineVisibility * 0.72 }}
        viewBox="0 0 1440 260"
        preserveAspectRatio="none"
      >
        <defs>
          <radialGradient id="antennaBeaconGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#F59E0B" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Skyline silhouette with CN Tower */}
        <path
          d="M0 260 L0 212 L80 212 L80 198 L140 198 L140 216 L230 216 L230 186 L285 186 L285 204 L340 204 L340 170 L395 170 L395 196 L460 196 L460 154 L515 154 L515 188 L580 188 L580 176 L640 176 L640 202 L720 202 L720 168 L785 168 L785 194 L850 194 L850 182 L910 182 L910 208 L995 208 L995 174 L1060 174 L1060 202 L1140 202 L1140 192 L1188 192 L1194 98 L1186 94 L1186 84 L1196 80 L1199 24 L1202 80 L1212 84 L1212 94 L1204 98 L1210 192 L1260 192 L1260 206 L1340 206 L1340 188 L1400 188 L1400 210 L1440 210 L1440 260 Z"
          fill="#091020"
        />

        {/* City window lights turning on for Full Energy mood & 553m Finale */}
        <g style={{ opacity: cityLightsIntensity }}>
          {CITY_WINDOW_LIGHTS.map(([x, y], idx) => (
            <rect
              key={idx}
              x={x}
              y={y}
              width="5"
              height="7"
              rx="1"
              fill={idx % 3 === 0 ? "#FDE68A" : "#FDBA74"}
              className={
                !reducedMotion && idx % 4 === 0 ? "animate-twinkle" : undefined
              }
            />
          ))}
        </g>

        {/* Finale Glowing CN Tower Antenna & Spire */}
        <g style={{ opacity: Math.max(antennaGlow, energyDeckWeight * 0.55) }}>
          <circle cx="1199" cy="24" r="34" fill="url(#antennaBeaconGlow)" />
          <line
            x1="1199"
            y1="24"
            x2="1199"
            y2="82"
            stroke="#FDE68A"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="1199" cy="24" r="4" fill="#FFFBEB" />
          {/* Pod ring light */}
          <line
            x1="1186"
            y1="89"
            x2="1212"
            y2="89"
            stroke="#FBBF24"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </div>
  );
}
