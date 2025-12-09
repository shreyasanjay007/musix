import { useAtom, useAtomValue, useSetAtom } from "jotai";
import { currentSongAtom, isPlayingAtom } from "../atoms/song";
import {
  TbPlayerPauseFilled,
  TbPlayerPlayFilled,
  TbPlayerTrackNextFilled,
  TbPlayerTrackPrevFilled,
} from "react-icons/tb";
import { useEffect, useRef, useState } from "react";
import MusicSlider from "./MusicSlider";
import VerticalVolumeBar from "./VerticalVolumeBar";
import { recentlyPlayedAtom } from "../atoms/recentlyPlayed";

export default function PlayBar() {
  const currentSong = useAtomValue(currentSongAtom);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useAtom(isPlayingAtom);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [recentlyPlayed, setRecentlyPlayed] = useAtom(recentlyPlayedAtom);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const setAudioData = () => {
      setDuration(audio?.duration);
      setCurrentTime(audio?.currentTime);
    };

    const setAudioTime = () => setCurrentTime(audio.currentTime);

    audio.addEventListener("loadedmetadata", setAudioData);
    audio.addEventListener("timeupdate", setAudioTime);

    return () => {
      audio.removeEventListener("loadedmetadata", setAudioData);
      audio.removeEventListener("timeupdate", setAudioTime);
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const playAudio = () => {
    if (audioRef.current) {
      audioRef.current.play();
      setIsPlaying(true);
      setRecentlyPlayed((p) => [...p, currentSong]);
    }
  };

  const handleProgressChange = (e: any) => {
    if (!audioRef.current) return;
    const newTime = e.target.value;
    audioRef.current.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const handleVolumeChange = (e: any) => {
    const newVolume = e.target.value;
    setVolume(newVolume);
  };

  const formatTime = (time: any) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60)
      .toString()
      .padStart(2, "0");
    return `${minutes}:${seconds}`;
  };

  const pauseAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };
  return (
    <div className="h-2/12 w-full border rounded-lg bg-clip-padding backdrop-filter backdrop-blur-md bg-opacity-20 flex">
      <div className="w-1/4  h-full flex gap-2 items-center justify-center px-2">
        <div className="h-12 w-12 rounded-full ">
          <img
            className={`w-12 h-12 rounded-full ${isPlaying ? "animate-spin" : ""}`}
            src={currentSong.coverImage}
          />
        </div>
        <div className="flex-1">
          <div className="text-md">{currentSong.name}</div>
          <div className="text-sm text-white/50">{currentSong.singer}</div>
        </div>
      </div>
      <div className="w-2/4 relative h-full flex flex-col justify-center items-center">
        <audio ref={audioRef} src={currentSong.audioSrc} className="hidden" />
        <div className="w-max flex gap-4">
          <button className="border h-12 w-12 rounded-full flex justify-center items-center">
            <TbPlayerTrackPrevFilled />
          </button>
          {isPlaying ? (
            <button
              onClick={pauseAudio}
              className="border h-12 w-12 rounded-full flex justify-center items-center"
            >
              <TbPlayerPauseFilled />
            </button>
          ) : (
            <button
              onClick={playAudio}
              className="border h-12 w-12 rounded-full flex justify-center items-center"
            >
              <TbPlayerPlayFilled />
            </button>
          )}
          <button className="border h-12 w-12 rounded-full flex justify-center items-center">
            <TbPlayerTrackNextFilled />
          </button>
        </div>
        <MusicSlider
          currentTime={currentTime}
          duration={duration}
          onChange={handleProgressChange}
          formatTime={formatTime}
        />
      </div>
      <div className="w-1/4  h-full flex items-center justify-center">
        <VerticalVolumeBar
          setVolume={setVolume}
          volume={volume}
          onChange={handleVolumeChange}
        />
      </div>
    </div>
  );
}
