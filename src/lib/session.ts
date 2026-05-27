import { create } from "zustand";

import { GM_STORAGE_KEY } from "@/src/lib/constants";

type SessionState = {
  player: string;
  wantsGM: boolean;
  setPlayer: (name: string) => void;
  setWantsGM: (value: boolean) => void;
};

function readWantsGM(): boolean {
  if (typeof window === "undefined") return false;
  return window.localStorage.getItem(GM_STORAGE_KEY) === "1";
}

function writeWantsGM(value: boolean) {
  if (typeof window === "undefined") return;
  if (value) {
    window.localStorage.setItem(GM_STORAGE_KEY, "1");
  } else {
    window.localStorage.removeItem(GM_STORAGE_KEY);
  }
}

export const useSession = create<SessionState>((set) => ({
  player: "",
  wantsGM: false,

  setPlayer: (player) => set({ player }),

  setWantsGM: (wantsGM) => {
    writeWantsGM(wantsGM);
    set({ wantsGM });
  },
}));

if (typeof window !== "undefined") {
  useSession.setState({ wantsGM: readWantsGM() });
}
