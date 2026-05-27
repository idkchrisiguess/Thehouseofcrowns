"use client";

import {
useEffect,
useState
}
from "react";

import {
collection,
onSnapshot
}
from "firebase/firestore";

import {
db
}
from "@/src/lib/firebase";

import {
useSession
}
from "@/src/lib/session";

import type { Character } from "@/src/types/character";

import StatBar
from "@/src/components/StatBar";

export default function Dashboard(){

const{
player
}=

useSession();

const[
character,
setCharacter
]=
useState<Character | null>(
null
);
const[
    alert,
    setAlert
    ]=
    useState("");
    useEffect(()=>{

        if(
        !character
        )
        
        return;
        
        if(
        character.suspicion>=8
        ){
        
        setAlert(
        "⚠ House Attention"
        );
        
        }
        
        else{
        
        setAlert("");
        
        }
        
        },[
        character
        ]);

useEffect(()=>{

return onSnapshot(

collection(
db,
"characters"
),

snap=>{

const found=

snap.docs

.map(
(docSnap): Character => {
const data = docSnap.data();
return {
id: docSnap.id,
name: data.name as string,
faction: data.faction as string,
influence: data.influence as number,
suspicion: data.suspicion as number,
resolve: data.resolve as number,
crownFavor: data.crownFavor as number,
};
}
)

.find(
c=>
c.name===player
);

setCharacter(
found ?? null
);

}

);

},[
player
]);

if(
!player
)

return null;

if(
!character
)

return(

<div>

Character Not Found

</div>

);

return(

<div
className="
border
p-8
mb-10
"
>

<h1
className="
text-2xl
"
>

{
character.name
}

</h1>

<div>

{
character.faction
}

</div>

<div
className="
mt-6
"
>

<StatBar

label=
"Influence"

value={
character.influence
}

max={
10
}

/>

<StatBar

label=
"Resolve"

value={
character.resolve
}

max={
10
}

/>

<StatBar

label=
"Suspicion"

value={
character.suspicion
}

max={
10
}

/>

<StatBar

label=
"Crown Favor"

value={
character.crownFavor
}

max={
10
}

/>

</div>

<div
className="
mt-8
"
>
<div
className="
mt-8
"
>

SECRET:

<div
className="
italic
"
>

(Coming Soon)

</div>
{

alert&&(

<div
className="
mt-4
text-red-600
"
>

{
alert
}

</div>

)

}
</div>
STATUS:

{

character.resolve>

0

?

" Alive"

:

" Consumed"

}

</div>

</div>

);

}