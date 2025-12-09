import { FaPlus } from "react-icons/fa";
import { IoIosSearch } from "react-icons/io";
import { IoLibrary } from "react-icons/io5";
import Playlist from "./Playlist";
import { useEffect, useState } from "react";
import AddPlaylist from "./AddPlaylist";

export default function Library() {
  const [toggleAddPlaylist, setToggleAddPlaylist] = useState(false);
  const [playlists, setPlaylists] = useState([]);
  const [currentLT, setCurrentLT] = useState("Playlists");

  const libraryTypes = ["Playlists", "Albums", "Podcasts"];
  useEffect(() => {
    const plist = localStorage.getItem("Playlists");
    const converted = plist ? JSON.parse(plist) : [];

    setPlaylists(converted);
  }, [toggleAddPlaylist]);

  if (toggleAddPlaylist) {
    return <AddPlaylist setToggleAddPlaylist={setToggleAddPlaylist} />;
  }
  return (
    <div className="h-3/4 w-full border rounded-lg p-4 text-white/50  bg-clip-padding backdrop-filter backdrop-blur-md bg-opacity-20 ">
      <div className="h-12 w-full flex items-center px-1 gap-2">
        <IoLibrary size={20} />
        <span>Your Library</span>
        <button className="h-10 w-max border-none outline-none ml-auto">
          <IoIosSearch size={20} />
        </button>
      </div>
      <div className="h-10 w-full flex items-center justify-between gap-2">
        {libraryTypes.map((type) => {
          return (
            <button
              className={`h-8 w-1/3 rounded-full bg-white/20 ${currentLT === type ? "text-white border-b " : ""}`}
            >
              {type}
            </button>
          );
        })}
      </div>

      <div className="h-[calc(100%-128px)] overflow-y-scroll w-full  py-1 flex flex-col gap-2">
        {playlists.map(
          (playlist: {
            imageUrl: string;
            title: string;
            songs: number;
            pinned: boolean;
          }) => {
            return (
              <Playlist
                imgUrl={playlist.imageUrl}
                title={playlist.title}
                totalSongs={playlist.songs}
                pinned={playlist.pinned}
              />
            );
          },
        )}
      </div>
      <button
        className="h-10 w-full bg-white/20 rounded-full flex items-center justify-center gap-2"
        onClick={() => setToggleAddPlaylist(true)}
      >
        <FaPlus size={20} /> New Playlist
      </button>
    </div>
  );
}
