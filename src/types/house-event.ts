export type HouseEventRecord = {
  id?: string;
  name: string;
  effect: string | null;
  value: number;
  createdAt?: number;
  updatedBy?: string;
  updatedAt?: unknown;
};

import type { CharacterStatField } from "@/src/lib/services/characters";

export type HouseEventTemplate = {
  name: string;
  effect: CharacterStatField | null;
  value: number;
};
