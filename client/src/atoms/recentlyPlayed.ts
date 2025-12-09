import { atom } from "jotai";

export const recentlyPlayedAtom = atom<
  {
    name: string;
    singer: string;
    coverImage: string;
    audioSrc: string;
  }[]
>([]);
