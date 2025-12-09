import React, { useState } from "react";
import { TbVolume, TbVolumeOff, TbVolume2, TbVolume3 } from "react-icons/tb";

interface VerticalVolumeBarProps {
  volume: number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
  setVolume: any;
}

export default function VerticalVolumeBar({
  volume,
  onChange,
  className = "",
  setVolume,
}: VerticalVolumeBarProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [showSlider, setShowSlider] = useState(false);
  const [previousVolume, setPreviousVolume] = useState(0);
  const volumePercentage = volume * 100;

  const getVolumeIcon = () => {
    if (volume === 0) return <TbVolume3 className="w-5 h-5" />;
    if (volume > 0 && volume <= 0.5) return <TbVolume2 className="w-5 h-5" />;
    if (volume >= 0.5 && volume <= 1) return <TbVolume className="w-5 h-5" />;
    return <TbVolume3 className="w-5 h-5" />;
  };

  const toggleSlider = () => {
    setShowSlider(!showSlider);
  };

  const toggleMute = () => {
    if (volume === 0) {
      setVolume(previousVolume);
      setPreviousVolume(0);
    } else {
      setVolume(0);
      setPreviousVolume(volume);
    }
  };

  return (
    <div className={`relative flex items-center gap-2 ${className}`}>
      <div
        className={`absolute bottom-full mb-2 left-1/2 transform -translate-x-1/2 transition-all duration-300 ease-out ${
          showSlider
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-2 pointer-events-none"
        }`}
      >
        <div className="bg-black/80 backdrop-blur-sm rounded-lg p-3 shadow-xl border border-white/10">
          <div className="text-xs text-white/70 text-center mb-2 font-mono">
            {Math.round(volumePercentage)}%
          </div>

          <div className="relative w-6 h-24 flex justify-center">
            <div className="relative w-1.5 h-full bg-white/20 rounded-full overflow-hidden">
              <div
                className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-green-500 to-blue-500 rounded-full transition-all duration-150 ease-out"
                style={{ height: `${volumePercentage}%` }}
              />

              <div
                className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-green-400/30 to-blue-400/30 rounded-full blur-sm transition-all duration-150"
                style={{ height: `${volumePercentage}%` }}
              />
            </div>

            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={1 - volume}
              onChange={(e) => {
                const invertedValue = 1 - parseFloat(e.target.value);
                const syntheticEvent = {
                  target: { value: invertedValue.toString() },
                } as React.ChangeEvent<HTMLInputElement>;
                onChange(syntheticEvent);
              }}
              onMouseDown={() => setIsDragging(true)}
              onMouseUp={() => setIsDragging(false)}
              onTouchStart={() => setIsDragging(true)}
              onTouchEnd={() => setIsDragging(false)}
              className="absolute top-11 left-1/2 w-24 h-1.5 opacity-0 cursor-pointer z-10 origin-center transform -translate-x-1/2 rotate-90"
              style={{ transformOrigin: "center" }}
            />

            {/* Custom Thumb */}
            <div
              className={`absolute  left-1/2 w-3 h-3 bg-white rounded-full shadow-lg transform -translate-x-1/2 transition-all duration-200 pointer-events-none ${
                isDragging ? "scale-125 shadow-xl" : "scale-100"
              }`}
              style={{
                bottom: `calc(${volumePercentage}% - 6px)`,
                boxShadow: isDragging
                  ? "0 0 15px rgba(34, 197, 94, 0.5), 0 2px 8px rgba(0, 0, 0, 0.3)"
                  : "0 1px 4px rgba(0, 0, 0, 0.2)",
              }}
            />
          </div>
        </div>

        <div className="w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-black/80 mx-auto"></div>
      </div>

      <button
        onClick={toggleSlider}
        className={`h-12 w-12 border rounded-full flex justify-center items-center text-white/80 hover:text-white hover:bg-white/10 transition-all duration-200 ${
          showSlider ? "bg-white/10 text-white" : ""
        }`}
        title="Toggle volume slider"
      >
        {getVolumeIcon()}
      </button>

      <button
        onClick={toggleMute}
        className={`h-12 w-12 border rounded-full flex justify-center items-center transition-all duration-200 ${
          volume === 0
            ? "text-red-400 hover:text-red-300 hover:bg-red-500/10"
            : "text-white/80 hover:text-white hover:bg-white/10"
        }`}
        title={volume === 0 ? "Unmute" : "Mute"}
      >
        {volume === 0 ? (
          <TbVolumeOff className="w-5 h-5" />
        ) : (
          <TbVolumeOff className="w-5 h-5 opacity-60" />
        )}
      </button>
    </div>
  );
}
