import { useAtomValue } from "jotai";
import { musicData, singers } from "../data";
import Song from "./Song";
import { currentOptionAtom } from "../atoms/options";
import { CiHeart } from "react-icons/ci";
import { IoMdMore } from "react-icons/io";

interface Singer {
  id: number;
  name: string;
  totalSongs: number;
  imageUrl: string;
}

export default function OptionsContainer() {
  const currentOption = useAtomValue(currentOptionAtom);

  function optionsContent() {
    switch (currentOption.title) {
      case "Songs":
        return (
          <>
            {musicData.map((music, idx) => {
              return <Song key={idx} music={music} />;
            })}
          </>
        );
      case "Artists":
        return (
          <>
            {singers.map((singer: Singer, idx) => {
              return <Artist key={idx} sno={idx} singer={singer} />;
            })}
          </>
        );
      default:
        return <div>hfadfsankj</div>;
    }
  }

  return (
    <div className="flex-1 w-full overflow-y-scroll no-scrollbar">
      {optionsContent()}
    </div>
  );
}

function Artist({ singer, sno }: { singer: Singer; sno: number }) {
  const duration = "200min";
  return (
    <div className="h-12 w-full  flex items-center text-sm justify-between hover:bg-white/20 px-2 rounded-lg">
      <div className="w-4/12 flex items-center h-max gap-3">
        <div className=" w-5 flex items-center justify-center">{sno + 1}</div>
        <img
          src={
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFUAfyVe3Easiycyh3isP9wDQTYuSmGPsPQvLIJdEYvQ_DsFq5Ez2Nh_QjiS3oZ3B8ZPfK9cZQyIStmQMV1lDPLw"
          }
          className="h-10 w-10 rounded-lg object-cover object-center"
        />
        <div className="flex-1 ">
          {singer.name.slice(0, 15) + (singer.name.length > 15 ? "..." : "")}
        </div>
      </div>
      <div className=" h-10 w-4/12 flex items-center">{singer.totalSongs}</div>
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
