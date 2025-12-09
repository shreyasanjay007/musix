import { AiFillPushpin } from "react-icons/ai";

export default function Playlist({
  imgUrl,
  title,
  totalSongs,
  pinned,
}: {
  imgUrl: string;
  title: string;
  totalSongs: number;
  pinned: boolean;
}) {
  return (
    <div className="h-12 w-full rounded-lg flex gap-2">
      <div className="h-12 w-12 rounded-lg">
        <img
          className="h-12 w-12 rounded-lg object-cover object-center"
          src={imgUrl}
        />
      </div>

      <div className="h-12 w-[calc(100%-48px)]">
        <div className="text-white">{title}</div>
        <div className="text-xs flex items-center gap-1">
          {pinned ? <AiFillPushpin size={20} color="white" /> : ""}
          Playlist <span className="h-1 w-1 rounded-full bg-white/50"></span>
          <span>{totalSongs} Songs</span>
        </div>
      </div>
    </div>
  );
}
