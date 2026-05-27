"use client";

import {
useEffect,
useState
}
from "react";

import {
subscribeVotes,
revealVotes
}
from "@/src/lib/votes";
import { useGame } from "@/src/lib/useGame";
export default function VoteReveal(){

const game = useGame();

const[
votes,
setVotes
]=
useState<any[]>(
[]
);

useEffect(()=>{

return subscribeVotes(
setVotes
);

},[]);

const visible=
votes.filter(
v=>
v.revealed
);

const totals:
Record<
string,
number
>=
{};

visible.forEach(
v=>{

totals[
v.target
]=
(
totals[
v.target
]
||
0
)+1;

});

const loser=

Object
.entries(
totals
)

.sort(
(
a,
b
)=>

b[1]-a[1]

)[0];

return(

<div
className="
border
p-6
mt-10
"
>

<h2>

Conclave Results

</h2>

<button

disabled={
game?.phase!=="REVEAL"
}

className="
border
px-4
disabled:opacity-30
"

onClick={
revealVotes
}

>

Reveal Votes

</button>

{

visible.map(
v=>(

<div
key={
v.id
}
>

🗳️

{v.voter}

→

{v.target}

</div>

)

)

}

{

loser&&(

<div
className="
mt-6
text-red-500
text-xl
"
>

🏛 CONSUMED BY THE HOUSE:

{loser[0]}

(
{loser[1]}
votes
)

</div>

)

}

</div>

);

}