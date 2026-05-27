import type { ChronicleEventType } from "@/src/lib/constants";

export type ChronicleEntry = {
  id?: string;
  type: ChronicleEventType | string;
  text: string;
  createdAt?: number;
  updatedBy?: string;
  updatedAt?: unknown;
};
