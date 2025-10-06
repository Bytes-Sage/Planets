import React from 'react';
import { useSolarSystem } from './hooks/useSolarSystem';
import { Header } from './components/Header/Header';
import { SolarSystemCanvas } from './components/Canvas/solarSystemCanvas';
import { planetData } from './data/planetData';
import { PlanetInfoCard } from './components/PlanetInfo/PlanetInfoCard';
import { ControlPanel } from './components/Controls/ControlsPanel';

const App = () => {
  const solarSystemState = useSolarSystem(planetData);
  const {
    isPlaying,
    speed,
    selectedPlanet,
    rotation,
    animationRef,
    setRotation,
    setSelectedPlanet,
    togglePlay,
    reset,
    changeSpeed
  } = solarSystemState;

  return (
    <div className="w-full min-h-screen bg-slate-950 flex flex-col items-center justify-start py-4 sm:py-8 overflow-x-hidden">
      <Header />
      
      <SolarSystemCanvas
        planets={planetData}
        rotation={rotation}
        speed={speed}
        selectedPlanet={selectedPlanet}
        isPlaying={isPlaying}
        animationRef={animationRef}
        setRotation={setRotation}
        onPlanetClick={setSelectedPlanet}
      />

      <ControlPanel
        isPlaying={isPlaying}
        speed={speed}
        onTogglePlay={togglePlay}
        onReset={reset}
        onSpeedChange={changeSpeed}
      />

      <PlanetInfoCard 
        planet={selectedPlanet !== null ? planetData[selectedPlanet] : null}
      />
    </div>
  );
};

export default App;