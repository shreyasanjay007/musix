import { atom } from "jotai";

export const currentSongAtom = atom({
  // id: 0,
  name: "",
  singer: "",
  coverImage: "",
  audioSrc: "",
});

export const isPlayingAtom = atom(false);
