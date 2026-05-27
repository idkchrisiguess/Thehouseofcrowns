"use client";

import {
useState
}
from "react";

import {
castVote
}
from "@/src/lib/votes";
import { useGame } from "@/src/lib/useGame";
export default function VotePanel(){

const game = useGame();

const[
voter,
setVoter
]=useState("");

const[
target,
setTarget
]=useState("");

async function submit(){

await castVote(
voter,
target
);

alert(
"Vote Cast"
);

}

return(

<div
className="
border
p-6
mt-10
"
>

<h2>

Conclave Vote

</h2>

<input

className="
border
block
mb-2
"

placeholder="
Your Name
"

value={
voter
}

onChange={
e=>
setVoter(
e.target.value
)
}

/>

<input

className="
border
block
mb-4
"

placeholder="
Vote Target
"

value={
target
}

onChange={
e=>
setTarget(
e.target.value
)
}

/>
<div
className="
mb-2
"
>

{

game?.phase==="VOTING"

?

"Voting Open"

:

"Voting Closed"

}

</div>
<button

disabled={
game?.phase!=="VOTING"
}

className="
border
px-4
disabled:opacity-30
"

onClick={
submit
}

>

Cast Vote

</button>

</div>

);

}