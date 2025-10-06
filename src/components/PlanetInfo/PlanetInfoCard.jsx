import React from 'react';
import { Info } from 'lucide-react';

export const PlanetInfoCard = ({ planet }) => {
  if (!planet) return null;

  return (
    <div className="mt-4 sm:mt-6 bg-slate-800 border border-slate-700 rounded-lg p-4 sm:p-6 w-full max-w-md mx-4">
      <div className="flex items-center gap-2 mb-2">
        <Info size={18} className="text-blue-400 flex-shrink-0" />
        <h3 className="text-xl sm:text-2xl font-bold text-white">{planet.name}</h3>
      </div>
      <p className="text-slate-300 text-sm sm:text-base">{planet.info}</p>
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
        <div>
          <span className="text-slate-400">Size:</span>
          <span className="text-white ml-2">{planet.size * 5000} km</span>
        </div>
        <div>
          <span className="text-slate-400">Orbital Speed:</span>
          <span className="text-white ml-2">{(planet.speed * 10).toFixed(1)} km/s</span>
        </div>
      </div>
    </div>
  );
};
