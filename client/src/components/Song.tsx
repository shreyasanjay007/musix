import { useSetAtom } from "jotai";
import { CiHeart } from "react-icons/ci";
import { IoMdMore } from "react-icons/io";
import { currentSongAtom, isPlayingAtom } from "../atoms/song";

export default function Song({
  music,
  isRecentlyPlayed,
}: {
  music: {
    name: string;
    singer: string;
    coverImage: string;
    audioSrc: string;
  };
  isRecentlyPlayed?: boolean;
}) {
  const setCurrentSong = useSetAtom(currentSongAtom);
  const duration = "200min";
  const setIsPlaying = useSetAtom(isPlayingAtom);

  const handleClick = (music: {
    name: string;
    singer: string;
    coverImage: string;
    audioSrc: string;
  }) => {
    setCurrentSong(music);
    setIsPlaying(true);
  };

  if (isRecentlyPlayed) {
    return (
      <div
        className="h-12 w-full  text-sm flex items-center justify-between hover:bg-white/20 px-2 rounded-lg"
        onClick={() => setCurrentSong(music)}
      >
        <div className="w-10 flex items-center h-max gap-3">
          <img
            src={music.coverImage}
            className="h-10 w-10 rounded-lg object-cover object-center"
          />
        </div>

        <div className="flex-1 flex-col px-2">
          <div className="">
            {music.name.slice(0, 12) + (music.name.length > 12 ? "..." : "")}
          </div>
          <div className=" text-xs text-white/50">
            {music.singer.slice(0, 21) +
              (music.singer.length > 21 ? "..." : "")}
          </div>
        </div>
        <div className="h-10 w-5  flex items-center">
          <CiHeart size={20} />
        </div>
      </div>
    );
  }

  return (
    <div
      className="h-12 w-full  text-sm flex items-center justify-between hover:bg-white/20 px-2 rounded-lg"
      onClick={() => handleClick(music)}
    >
      <div className="w-4/12 flex items-center h-max gap-3">
        <div>1</div>
        <img
          src={music.coverImage}
          className="h-10 w-10 rounded-lg object-cover object-center"
        />
        <div className="">
          {music.name.slice(0, 12) + (music.name.length > 12 ? "..." : "")}
        </div>
      </div>
      <div className=" h-10 w-4/12 flex items-center">
        {music.singer.slice(0, 21) + (music.singer.length > 21 ? "..." : "")}
      </div>
      <div className=" h-10 w-1/6 flex items-center pl-4">{duration}</div>
      <div className="h-max w-1/6 flex  justify-end ">
        <span className="h-10 w-5 rounded-full flex items-center">
          <CiHeart size={20} />
        </span>
        <span className="h-10 w-5 rounded-full flex items-center">
          <IoMdMore size={20} />
        </span>
      </div>
    </div>
  );
}
