import CharacterSheet from "@/src/components/CharacterSheet";

import CharacterList from "@/src/components/CharacterList";

import DiceRoller from "@/src/components/DiceRoller";

import SessionFeed from "@/src/components/SessionFeed";

import VotePanel from "@/src/components/VotePanel";

import VoteReveal from "@/src/components/VoteReveal";

import HousePanel from "@/src/components/HousePanel";

import ObjectivePanel from "@/src/components/ObjectivePanel";

import ObjectiveViewer from "@/src/components/ObjectiveViewer";

import JoinSession from "@/src/components/JoinSession";

import GameMaster from "@/src/components/GameMaster";

import PhaseBanner from "@/src/components/PhaseBanner";
import CharacterDashboard from "@/src/components/CharacterDashboard";
import RelationshipPanel from "@/src/components/RelationshipPanel";
import RelationshipViewer from "@/src/components/RelationshipViewer";
import Chronicle from "@/src/components/Chronicle";
import EndingScreen from "@/src/components/EndingScreen";
import Narrator from "@/src/components/Narrator";
import NPCDirector from "@/src/components/NPCDirector";
export default function Home(){

return(

<main
className="
max-w-6xl
mx-auto
p-10
"
>
<JoinSession/>
<CharacterDashboard/>
<RelationshipPanel/>
<RelationshipViewer/>
<PhaseBanner/>
<GameMaster/>
<CharacterSheet/>

<CharacterList/>

<DiceRoller/>

<SessionFeed/>

<VotePanel/>

<VoteReveal/>

<HousePanel/>

<ObjectivePanel/>

<Chronicle/>

<ObjectiveViewer/>

<Narrator/>
<NPCDirector/>
<EndingScreen/>
</main>

);

}