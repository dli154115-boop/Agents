import { useState } from "react";
import { AtmosphericSky } from "./components/AtmosphericSky";
import { DraftChecklistDrawer } from "./components/DraftChecklistDrawer";
import { ElevationMeter } from "./components/ElevationMeter";
import { LevelAntennaContact } from "./components/LevelAntennaContact";
import { LevelBase } from "./components/LevelBase";
import { LevelDeck360 } from "./components/LevelDeck360";
import { LevelGlassFloor } from "./components/LevelGlassFloor";
import { LevelShaft } from "./components/LevelShaft";
import { Navbar } from "./components/Navbar";
import {
  useAscentProgress,
  useRevealOnScroll,
} from "./hooks/useAscentProgress";

export default function App() {
  const { progress, elevationMeters, activeLevelId } = useAscentProgress();
  const [checklistOpen, setChecklistOpen] = useState(false);
  useRevealOnScroll();

  return (
    <div className="relative min-h-screen">
      <AtmosphericSky elevationMeters={elevationMeters} progress={progress} />

      <Navbar
        elevationMeters={elevationMeters}
        activeLevelId={activeLevelId}
        onOpenChecklist={() => setChecklistOpen(true)}
      />

      <ElevationMeter
        elevationMeters={elevationMeters}
        activeLevelId={activeLevelId}
      />

      <main className="relative z-10">
        <LevelBase />
        <LevelShaft />
        <LevelGlassFloor />
        <LevelDeck360 />
        <LevelAntennaContact />
      </main>

      <DraftChecklistDrawer
        open={checklistOpen}
        onOpenChange={setChecklistOpen}
      />
    </div>
  );
}
