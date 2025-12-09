import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { IoSearchOutline } from "react-icons/io5";

export default function Header({
  hide,
  setHide,
}: {
  hide: boolean;
  setHide: (v: boolean) => void;
}) {
  return (
    <div className="w-full h-12 flex items-center justify-between">
      <div className="h-full w-1/2 flex items-center justify-start gap-2  bg-white/20 rounded-lg  px-2">
        <IoSearchOutline size={20} />
        <input
          className="h-full w-[90%] rounded-lg px-2"
          placeholder="Search by song, artist or albums"
        />
      </div>
      <div className="h-max w-max flex gap-2">
        <button
          className="h-12 w-12 outline-none border-none rounded-full bg-white/20 flex justify-center items-center cursor-pointer"
          onClick={() => setHide(!hide)}
        >
          {!hide ? <FaRegEye size={20} /> : <FaRegEyeSlash size={20} />}
        </button>
        <div className="h-12 w-12 rounded-full bg-purple-500">
          <img
            className="h-12 w-12 rounded-full"
            src="https://github.com/shreyasanjay007.png"
          />
        </div>
      </div>
    </div>
  );
}
