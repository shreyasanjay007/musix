import { useAtom } from "jotai";
import { useState } from "react";
import { currentOptionAtom } from "../atoms/options";

export default function OptionsBar() {
  const options = [
    {
      id: 1,
      title: "Songs",
      bar: 0,
    },
    {
      id: 2,
      title: "Artists",
      bar: 20,
    },
    {
      id: 3,
      title: "Albums",
      bar: 40,
    },
    {
      id: 4,
      title: "Liked",
      bar: 60,
    },
    {
      id: 5,
      title: "Favorites",
      bar: 80,
    },
  ];
  const [currentOption, setCurrentOption] = useAtom(currentOptionAtom);

  return (
    <div className="h-12 w-full flex flex-col justify-center gap-2">
      <div
        className={`h-1 w-16 bg-white rounded-full flex 
transition-all duration-300 ease-in-out shadow-bottom`}
        style={{
          transform: `translateX(${currentOption.bar * 4}px)`,
        }}
      ></div>
      <div className="flex gap-4">
        {options.map((opt, idx) => {
          return (
            <div
              key={idx}
              className="text-md text-white/50 w-16 cursor-pointer text-center"
              onClick={() => setCurrentOption(options[opt.id - 1])}
              style={{
                color: currentOption.id === opt.id ? "white" : "",
              }}
            >
              {opt.title}
            </div>
          );
        })}
      </div>
    </div>
  );
}
