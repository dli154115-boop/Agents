interface AtmosphericSkyProps {
  elevationMeters: number;
  progress: number;
}

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

export function AtmosphericSky({
  elevationMeters,
  progress,
}: AtmosphericSkyProps) {
  // Smooth layer weights tied to CN Tower elevation (0m -> 553m)
  const dawnWeight = 1 - clamp01((elevationMeters - 20) / 140);
  const blueSkyWeight =
    clamp01((elevationMeters - 30) / 110) *
    (1 - clamp01((elevationMeters - 320) / 110));
  const glassAltitudeWeight =
    clamp01((elevationMeters - 230) / 100) *
    (1 - clamp01((elevationMeters - 390) / 90));
  const goldenHourWeight =
    clamp01((elevationMeters - 335) / 85) *
    (1 - clamp01((elevationMeters - 485) / 85));
  const twilightWeight = clamp01((elevationMeters - 430) / 115);

  // Subtle upward ascent parallax: scrolling DOWN pushes clouds & city DOWNWARD,
  // creating the unmistakable sensation of riding the elevator UP the tower.
  const cloudShiftFast = Math.round(progress * 210);
  const cloudShiftSlow = Math.round(progress * 115);
  const streetParallax = Math.round(clamp01(elevationMeters / 170) * 140);
  const goldenSkylineOpacity = clamp01((elevationMeters - 340) / 120);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Layer 1: 0m — Warm Concrete / Street-Level Dawn */}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: dawnWeight,
          background:
            "linear-gradient(180deg, #354761 0%, #6D5B62 34%, #B97D5E 68%, #DDA880 86%, #403733 100%)",
        }}
      />

      {/* Layer 2: 100m - 250m — Crisp Toronto Blue Sky */}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: blueSkyWeight,
          background:
            "linear-gradient(180deg, #17569C 0%, #3880C4 42%, #7BB8E6 78%, #C9E5F7 100%)",
        }}
      />

      {/* Layer 3: 342m — High-Altitude Clear Cobalt (Glass Floor) */}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: glassAltitudeWeight,
          background:
            "linear-gradient(180deg, #0D2F61 0%, #1C5394 46%, #4484C2 82%, #8EBFE4 100%)",
        }}
      />

      {/* Layer 4: 351m - 447m — Sweeping Golden Hour 360° Horizon */}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: goldenHourWeight,
          background:
            "linear-gradient(180deg, #162242 0%, #3D355B 36%, #9E524E 70%, #E09359 90%, #F0BD7E 100%)",
        }}
      />

      {/* Layer 5: 553m — Twilight & Starlight Summit */}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: twilightWeight,
          background:
            "linear-gradient(180deg, #070C1A 0%, #0E1933 45%, #1A2C4E 80%, #2C3E5E 100%)",
        }}
      />

      {/* Subtle Starlight Field at High Twilight (440m -> 553m) */}
      <svg
        className="absolute inset-0 h-full w-full transition-opacity duration-500"
        style={{ opacity: twilightWeight * 0.85 }}
        preserveAspectRatio="none"
        viewBox="0 0 1440 900"
      >
        {[
          [120, 90, 1.4],
          [260, 170, 1.1],
          [410, 80, 1.6],
          [590, 140, 1.0],
          [740, 65, 1.8],
          [890, 130, 1.2],
          [1060, 75, 1.5],
          [1230, 160, 1.3],
          [1350, 95, 1.1],
          [190, 290, 1.0],
          [510, 260, 1.3],
          [830, 240, 1.1],
          [1140, 270, 1.4],
          [320, 380, 1.0],
          [980, 340, 1.2],
          [1290, 310, 1.5],
        ].map(([cx, cy, r], idx) => (
          <circle
            key={idx}
            cx={cx}
            cy={cy}
            r={r}
            fill="#FFF7EA"
            opacity={0.45 + (idx % 4) * 0.15}
          />
        ))}
      </svg>

      {/* Parallax Floating Clouds (most visible across Shaft & Glass Floor) */}
      <div
        className="absolute inset-x-0 top-0 h-[120vh] transition-opacity duration-500"
        style={{
          opacity: clamp01(blueSkyWeight * 0.9 + glassAltitudeWeight * 0.6 + dawnWeight * 0.35),
          transform: `translate3d(0, ${cloudShiftSlow}px, 0)`,
        }}
      >
        <div className="animate-float-slow absolute top-[12%] left-[4%] h-24 w-72 rounded-full bg-white/30 blur-2xl" />
        <div className="animate-float-slow absolute top-[26%] right-[8%] h-28 w-96 rounded-full bg-white/25 blur-3xl" />
        <div className="animate-float-slow absolute top-[54%] left-[18%] h-24 w-80 rounded-full bg-white/20 blur-2xl" />
      </div>

      <div
        className="absolute inset-x-0 top-0 h-[120vh] transition-opacity duration-500"
        style={{
          opacity: clamp01(blueSkyWeight * 0.8 + glassAltitudeWeight * 0.5),
          transform: `translate3d(0, ${cloudShiftFast}px, 0)`,
        }}
      >
        <div className="absolute top-[18%] right-[22%] h-16 w-64 rounded-full bg-white/35 blur-xl" />
        <div className="absolute top-[42%] left-[6%] h-20 w-72 rounded-full bg-white/30 blur-2xl" />
        <div className="absolute top-[68%] right-[12%] h-20 w-80 rounded-full bg-white/25 blur-2xl" />
      </div>

      {/* Street-Level Concrete & Toronto Base Silhouette (recedes downward as you ascend from 0m) */}
      <svg
        className="absolute inset-x-0 bottom-0 h-56 w-full transition-opacity duration-300"
        style={{
          opacity: dawnWeight * 0.72,
          transform: `translate3d(0, ${streetParallax}px, 0)`,
        }}
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
      >
        <path
          d="M0 240 L0 165 L70 165 L70 130 L130 130 L130 175 L210 175 L210 118 L280 118 L280 155 L360 155 L360 140 L440 140 L440 180 L550 180 L550 120 L625 120 L625 162 L710 162 L710 146 L790 146 L790 178 L890 178 L890 125 L970 125 L970 160 L1080 160 L1080 110 L1160 110 L1160 152 L1265 152 L1265 135 L1350 135 L1350 172 L1440 172 L1440 240 Z"
          fill="#1F1B1A"
        />
      </svg>

      {/* Sweeping Golden-Hour / Twilight Panoramic Toronto Skyline Silhouette (351m -> 553m) */}
      <svg
        className="absolute inset-x-0 bottom-0 h-60 w-full transition-opacity duration-500"
        style={{
          opacity: goldenSkylineOpacity * 0.58,
        }}
        viewBox="0 0 1440 260"
        preserveAspectRatio="none"
      >
        {/* Distant skyline silhouette including CN Tower outline on the far right horizon */}
        <path
          d="M0 260 L0 212 L80 212 L80 198 L140 198 L140 216 L230 216 L230 186 L285 186 L285 204 L340 204 L340 170 L395 170 L395 196 L460 196 L460 154 L515 154 L515 188 L580 188 L580 176 L640 176 L640 202 L720 202 L720 168 L785 168 L785 194 L850 194 L850 182 L910 182 L910 208 L995 208 L995 174 L1060 174 L1060 202 L1140 202 L1140 192 L1188 192 L1194 98 L1186 94 L1186 84 L1196 80 L1199 24 L1202 80 L1212 84 L1212 94 L1204 98 L1210 192 L1260 192 L1260 206 L1340 206 L1340 188 L1400 188 L1400 210 L1440 210 L1440 260 Z"
          fill="#091020"
        />
        {/* Glowing CN Tower beacon dot */}
        <circle cx="1199" cy="24" r="3.5" fill="#F4B183" />
      </svg>
    </div>
  );
}
