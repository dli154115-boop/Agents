import { useState } from "react";
import { AtmosphericSky } from "./components/AtmosphericSky";
import { ElevationMeter } from "./components/ElevationMeter";
import { ElevatorDoors } from "./components/ElevatorDoors";
import { FloorBadminton } from "./components/FloorBadminton";
import { FloorHowIThink } from "./components/FloorHowIThink";
import { FloorRoots } from "./components/FloorRoots";
import { FloorSayHi } from "./components/FloorSayHi";
import { FloorWork } from "./components/FloorWork";
import { FloorWhoIAm } from "./components/FloorWhoIAm";
import { Navbar } from "./components/Navbar";
import type { DeckMood } from "./data/portfolio";
import {
  useAscentProgress,
  useRevealOnScroll,
} from "./hooks/useAscentProgress";

export default function App() {
  const {
    progress,
    elevationMeters,
    activeLevelId,
    sectionProgress,
    reducedMotion,
    isMobile,
  } = useAscentProgress();
  const [deckMood, setDeckMood] = useState<DeckMood>("energy");

  useRevealOnScroll();

  return (
    <div className="relative min-h-screen">
      <ElevatorDoors reducedMotion={reducedMotion} />

      <AtmosphericSky
        elevationMeters={elevationMeters}
        progress={progress}
        deckMood={deckMood}
        finaleProgress={sectionProgress["say-hi"]}
        reducedMotion={reducedMotion}
        isMobile={isMobile}
      />

      <Navbar elevationMeters={elevationMeters} activeLevelId={activeLevelId} />

      <ElevationMeter
        elevationMeters={elevationMeters}
        activeLevelId={activeLevelId}
      />

      <main className="relative z-10">
        <FloorRoots
          sectionProgress={sectionProgress.roots}
          reducedMotion={reducedMotion}
        />
        <FloorBadminton
          sectionProgress={sectionProgress.badminton}
          reducedMotion={reducedMotion}
        />
        <FloorWork />
        <FloorHowIThink
          sectionProgress={sectionProgress["how-i-think"]}
          reducedMotion={reducedMotion}
        />
        <FloorWhoIAm mood={deckMood} onMoodChange={setDeckMood} />
        <FloorSayHi
          finaleProgress={sectionProgress["say-hi"]}
          reducedMotion={reducedMotion}
        />
      </main>
    </div>
  );
}
