import { useState } from "react";

export default function AddPlaylist({
  setToggleAddPlaylist,
}: {
  setToggleAddPlaylist: (v: boolean) => void;
}) {
  const [title, setTitle] = useState("");
  const [pinned, setPinned] = useState(false);
  const [imageUrl, setImageUrl] = useState("");

  const handleSave = () => {
    const playlist = {
      title: title,
      songs: 0,
      pinned: pinned,
      imageUrl: imageUrl,
    };
    //Playlists - null
    //Playlists - [{playlist}]

    const storedData = localStorage.getItem("Playlists");
    const playlistArray = storedData ? JSON.parse(storedData) : [];
    const newPlaylistArray = [...playlistArray, playlist];
    localStorage.setItem("Playlists", JSON.stringify(newPlaylistArray));
    setTitle("");
    setImageUrl("");
    setPinned(false);
    alert("saved");
  };
  return (
    <div className="h-3/4 w-full border rounded-lg p-4 text-white/50  bg-clip-padding backdrop-filter backdrop-blur-md bg-opacity-20 ">
      <div className="h-12 w-full flex items-center gap-2 text-white">
        Add Playlist
      </div>
      <div className="h-[70%]  w-full space-y-2">
        <label htmlFor="title">Title</label>
        <input
          id="title"
          value={title}
          className="h-10 w-full border border-white/50 rounded-lg outline-none text-white px-2"
          onChange={(e) => setTitle(e.target.value)}
        />

        <label htmlFor="imgUrl">Image</label>
        <input
          id="imgUrl"
          value={imageUrl}
          className="h-10 w-full border border-white/50 rounded-lg outline-none text-white px-2"
          onChange={(e) => setImageUrl(e.target.value)}
        />

        <button
          className={`h-6 text-xs w-max px-2 rounded-full ${pinned ? "bg-white text-black" : "bg-white/20"}`}
          onClick={() => setPinned(!pinned)}
        >
          Pinned
        </button>
      </div>
      <div className="flex flex-col gap-2">
        <button
          className="h-10 w-full rounded-full bg-white/20"
          onClick={handleSave}
        >
          Save
        </button>
        <button
          className="h-10 w-full rounded-full bg-red-500/20"
          onClick={() => setToggleAddPlaylist(false)}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
