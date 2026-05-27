"use client";

import {
useState
}
from "react";

import {
assignObjectives
}
from "@/src/lib/objectives";

export default function ObjectivePanel(){

const[
done,
setDone
]=
useState(false);

async function assign(){

await assignObjectives();

setDone(
true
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

Secret Objectives

</h2>

<button

className="
border
px-4
"

onClick={
assign
}

>

Assign

</button>

{

done&&(

<div
className="
mt-4
"
>

Objectives Assigned

</div>

)

}

</div>

);

}