"use client";

import {
useEffect,
useState
} from "react";

import {
subscribeGame
} from "./game";

export function useGame(){

const[
game,
setGame
]=
useState<any>(
null
);

useEffect(()=>{

return subscribeGame(
setGame
);

},[]);

return game;

}