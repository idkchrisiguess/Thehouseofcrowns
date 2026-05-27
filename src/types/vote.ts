export type Vote = {
  id?: string;
  voter: string;
  target: string;
  revealed: boolean;
  createdAt?: number;
  updatedBy?: string;
  updatedAt?: unknown;
};
