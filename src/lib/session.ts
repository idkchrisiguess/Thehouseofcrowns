import { create } from "zustand";

type SessionState = {
  player: string;

  setPlayer: (
    name: string
  ) => void;
};

export const useSession =
create<SessionState>(
(set)=>({

player:"",

setPlayer:(player)=>
set({
player
})

})
);