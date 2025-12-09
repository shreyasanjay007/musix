import React, { useState } from "react";

interface MusicSliderProps {
  currentTime: number;
  duration: number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  formatTime: (time: number) => string;
}

export default function MusicSlider({
  currentTime,
  duration,
  onChange,
  formatTime,
}: MusicSliderProps) {
  const [isDragging, setIsDragging] = useState(false);

  const progressPercentage = duration ? (currentTime / duration) * 100 : 0;

  return (
    <div className="flex absolute bottom-2 gap-4 items-center group w-full ">
      {/* Current Time */}
      <span className="text-sm font-mono text-white/70 min-w-[3ch] select-none">
        {formatTime(currentTime)}
      </span>

      {/* Enhanced Slider Container */}
      <div className="flex-1 relative">
        {/* Custom Track */}
        <div className="relative h-1.5 bg-white/20 rounded-full overflow-hidden">
          {/* Progress Fill */}
          <div
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-150 ease-out"
            style={{ width: `${progressPercentage}%` }}
          />

          {/* Glow Effect */}
          <div
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-400/30 to-purple-400/30 rounded-full blur-sm transition-all duration-150"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>

        {/* Native Input (Invisible) */}
        <input
          type="range"
          min="0"
          max={duration || 0}
          value={currentTime}
          onChange={onChange}
          onMouseDown={() => setIsDragging(true)}
          onMouseUp={() => setIsDragging(false)}
          onTouchStart={() => setIsDragging(true)}
          onTouchEnd={() => setIsDragging(false)}
          className="absolute top-0 left-0 w-full h-1.5 opacity-0 cursor-pointer z-10"
        />

        {/* Custom Thumb */}
        <div
          className={`absolute top-1/2 w-3 h-3 bg-white rounded-full shadow-lg transform -translate-y-1/2 -translate-x-1/2 transition-all duration-200 pointer-events-none ${
            isDragging
              ? "scale-125 shadow-xl"
              : "scale-100 opacity-0 group-hover:opacity-100 group-hover:scale-110"
          }`}
          style={{
            left: `${progressPercentage}%`,
            boxShadow: isDragging
              ? "0 0 15px rgba(99, 102, 241, 0.5), 0 2px 8px rgba(0, 0, 0, 0.3)"
              : "0 1px 4px rgba(0, 0, 0, 0.2)",
          }}
        />

        {/* Hover Effect Track */}
        <div className="absolute top-0 left-0 w-full h-1.5 bg-white/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
      </div>

      {/* Duration */}
      <span className="text-sm font-mono text-white/70 min-w-[3ch] select-none">
        {formatTime(duration)}
      </span>
    </div>
  );
}
