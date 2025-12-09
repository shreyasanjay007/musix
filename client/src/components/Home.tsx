import { useState } from "react";
import Header from "./Header";
import CategoriesBar from "./CategoriesBar";
import RecommendedPlaylists from "./RecommendedPlaylists";
import OptionsBar from "./OptionsBar";
import OptionsContainer from "./OptionsContainer";

export default function Home() {
  const [hide, setHide] = useState(false);
  return (
    <div className="h-10/12 w-full border rounded-lg bg-clip-padding backdrop-filter backdrop-blur-md bg-opacity-20 p-5 flex flex-col ">
      {/* header */}
      <Header hide={hide} setHide={setHide} />
      {hide ? (
        ""
      ) : (
        <>
          {/* categories */}
          <CategoriesBar />
          {/* recommended playlists */}
          <RecommendedPlaylists />
        </>
      )}
      <OptionsBar />
      <OptionsContainer />
    </div>
  );
}
