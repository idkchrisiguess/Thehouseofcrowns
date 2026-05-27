export type Objective = {
  id?: string;
  characterId?: string;
  player: string;
  title: string;
  description: string;
  completed: boolean;
  updatedBy?: string;
};
