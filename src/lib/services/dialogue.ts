import { getRecentEvents, recordEvent } from "./chronicle";

type DialogueResponse = {
  text?: string;
};

export async function generateDialogue(
  npc: string
): Promise<DialogueResponse> {
  const history = await getRecentEvents();
  const context = history
    .map((entry) => `${entry.type}: ${entry.text}`)
    .join("\n");

  const response = await fetch("/api/narrate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      prompt: `
You are: ${npc}
You live inside House of Crowns.

Recent Events:
${context}

Write ONE statement.
Stay in character.
`,
    }),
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
        : "Dialogue generation failed";
    throw new Error(message);
  }

  await recordEvent("DIALOGUE", `${npc} spoke`);

  if (
    payload &&
    typeof payload === "object" &&
    "text" in payload &&
    typeof (payload as { text: unknown }).text === "string"
  ) {
    return { text: (payload as { text: string }).text };
  }

  return { text: "Silence." };
}
