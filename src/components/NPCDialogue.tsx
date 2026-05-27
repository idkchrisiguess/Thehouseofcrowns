"use client";

import {
useState
}
from "react";

import {
generateDialogue
}
from "@/src/lib/dialogue";

export default function NPCDialogue(){

const[
npc,
setNPC
]=
useState(
"Lady Beatrice"
);

const[
text,
setText
]=
useState("");

const[
loading,
setLoading
]=
useState(
false
);

async function speak(){

setLoading(
true
);

const result=

await generateDialogue(
npc
);

setText(
result.text
);

setLoading(
false
);

}

return(

<div
className="
border
p-8
mt-10
"
>

<h2>

🗣 NPC Dialogue

</h2>

<select

value={
npc
}

onChange={
e=>

setNPC(
e.target.value
)

}

>

<option>

Lady Beatrice

</option>

<option>

Archon Malichor

</option>

<option>

Brother Hollow

</option>

<option>

Speaker Vey

</option>

</select>

<button

className="
border
ml-3
px-4
"

onClick={
speak
}

>

{

loading

?

"..."

:

"Speak"

}

</button>

<div
className="
mt-6
italic
"
>

{
text
}

</div>

</div>

);

}