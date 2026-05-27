import { getRecentEvents } from "./chronicle";

export async function narrate() {
  const events = await getRecentEvents();

  const history = events.map((e) => `${e.type}: ${e.text}`).join("\n");

  const prompt = `
You are the narrator for House of Crowns.

World:
Living palace.
Political horror.

Current history:
${history}

Generate:
1. Session Summary
2. Current Tension
3. Predicted Consequence

Write dramatically.
`;

  const response = await fetch("/api/narrate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prompt }),
  });

  let payload: unknown = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (!response.ok) {
    const message =
      payload &&
      typeof payload === "object" &&
      "error" in payload &&
      typeof (payload as { error: unknown }).error === "string"
        ? (payload as { error: string }).error
        : "Narration failed";
    throw new Error(message);
  }

  if (
    payload &&
    typeof payload === "object" &&
    "text" in payload &&
    typeof (payload as { text: unknown }).text === "string"
  ) {
    return { text: (payload as { text: string }).text };
  }

  return { text: "The narrator offers no words." };
}