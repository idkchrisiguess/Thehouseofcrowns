"use client";

import {
useState
}
from "react";

import {
updateRelationship
}
from "@/src/lib/relationships";

import {
useSession
}
from "@/src/lib/session";

export default function RelationshipPanel(){

const{
player
}=

useSession();

const[
target,
setTarget
]=useState("");

const[
value,
setValue
]=useState(0);

const [loading, setLoading] = useState(false);
const [error, setError] = useState<string | null>(null);

async function save(){
if(!player?.trim()){
setError("Join session first.");
return;
}

const targetName = target.trim();
if(!targetName){
setError("Enter a target name.");
return;
}

setLoading(true);
setError(null);

try{
await updateRelationship(player,targetName,value);
setTarget("");
setValue(0);
}catch(err){
setError(err instanceof Error ? err.message : "Failed to update relationship");
}finally{
setLoading(false);
}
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

Relationships

</h2>

<div>

Current:
<strong>

{
player
||

"None"

}

</strong>

</div>

<input

className="
border
block
mt-3
"

placeholder="
Target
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

<input

className="
border
block
mt-3
"

type="
number
"

min={
-5
}

max={
5
}

value={
value
}

onChange={
e=>

setValue(

Number(
e.target.value
)

)

}

/>

<button
type="button"
className="border px-4 mt-4 disabled:opacity-50"
onClick={save}
disabled={loading}
>

{loading ? "Saving…" : "Update Trust"}

</button>

{error && (
<p className="text-red-600 text-sm mt-4" role="alert">
{error}
</p>
)}

</div>

);

}