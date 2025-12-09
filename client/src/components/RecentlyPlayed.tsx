import { useAtomValue } from "jotai";
import { recentlyPlayedAtom } from "../atoms/recentlyPlayed";
import Song from "./Song";

export default function RecentlyPlayed() {
  const recentlyPlayed = useAtomValue(recentlyPlayedAtom);
  return (
    <div className="h-full w-full border rounded-lg bg-clip-padding backdrop-filter backdrop-blur-md bg-opacity-20 p-5 flex flex-col">
      <h1 className="text-white">Recently Played</h1>
      <div className="flex-1 w-full mt-2  ">
        {[...recentlyPlayed].reverse().map((song, idx) => {
          return <Song key={idx} music={song} isRecentlyPlayed={true} />;
        })}
      </div>
    </div>
  );
}
