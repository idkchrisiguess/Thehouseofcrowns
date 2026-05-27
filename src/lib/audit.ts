import { serverTimestamp } from "firebase/firestore";

export function auditFields(updatedBy: string) {
  const name = updatedBy.trim();
  return {
    ...(name ? { updatedBy: name } : {}),
    updatedAt: serverTimestamp(),
  };
}
