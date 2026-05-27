import type { GamePhase } from "@/src/lib/constants";

export type GameState = {
  round: number;
  phase: GamePhase;
  votingOpen: boolean;
  houseActive: boolean;
  gmPlayerName?: string | null;
  updatedBy?: string;
};
