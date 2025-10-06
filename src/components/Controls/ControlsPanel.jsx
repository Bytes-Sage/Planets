import React from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';

export const ControlPanel = ({ isPlaying, speed, onTogglePlay, onReset, onSpeedChange }) => {
  return (
    <div className="mt-4 sm:mt-6 flex flex-col sm:flex-row gap-3 sm:gap-4 items-center flex-wrap justify-center px-4 w-full max-w-4xl">
      <div className="flex gap-3 sm:gap-4">
        <button
          onClick={onTogglePlay}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg flex items-center gap-2 transition text-sm sm:text-base"
        >
          {isPlaying ? <Pause size={18} /> : <Play size={18} />}
          {isPlaying ? 'Pause' : 'Play'}
        </button>

        <button
          onClick={onReset}
          className="bg-slate-700 hover:bg-slate-600 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg flex items-center gap-2 transition text-sm sm:text-base"
        >
          <RotateCcw size={18} />
          Reset
        </button>
      </div>

      <div className="flex items-center gap-3 w-full sm:w-auto justify-center">
        <span className="text-white text-sm sm:text-base">Speed:</span>
        <input
          type="range"
          min="0.1"
          max="5"
          step="0.1"
          value={speed}
          onChange={(e) => onSpeedChange(e.target.value)}
          className="w-32 sm:w-40"
        />
        <span className="text-white font-mono text-sm sm:text-base min-w-[3rem]">
          {speed.toFixed(1)}x
        </span>
      </div>
    </div>
  );
};
