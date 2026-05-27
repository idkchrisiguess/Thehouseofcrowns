import { GoogleGenAI } from "@google/genai";

const MAX_PROMPT_LENGTH = 6_000;
const MAX_RESPONSE_LENGTH = 4_000;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 12;

type RequestBucket = {
  count: number;
  resetAt: number;
};

const rateLimitBuckets = new Map<string, RequestBucket>();

function getClientIp(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    const candidate = forwardedFor.split(",")[0]?.trim();
    if (candidate) return candidate;
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(key: string, now: number): boolean {
  const bucket = rateLimitBuckets.get(key);
  if (!bucket || now >= bucket.resetAt) {
    rateLimitBuckets.set(key, {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW_MS,
    });
    return false;
  }

  if (bucket.count >= RATE_LIMIT_MAX_REQUESTS) return true;
  bucket.count += 1;
  return false;
}

function coerceNarrationText(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > MAX_RESPONSE_LENGTH) return null;
  return trimmed;
}

function parseNarrationPayload(rawText: unknown): { text: string } | null {
  const direct = coerceNarrationText(rawText);
  if (direct) return { text: direct };

  if (typeof rawText !== "string") return null;
  const cleaned = rawText
    .replace(/^```json/i, "")
    .replace(/^```/, "")
    .replace(/```$/, "")
    .trim();

  try {
    const parsed = JSON.parse(cleaned) as unknown;
    if (
      parsed &&
      typeof parsed === "object" &&
      "text" in parsed &&
      typeof (parsed as { text: unknown }).text === "string"
    ) {
      const safe = coerceNarrationText((parsed as { text: string }).text);
      return safe ? { text: safe } : null;
    }
  } catch {
    return null;
  }

  return null;
}

export async function POST(req: Request) {
  const ip = getClientIp(req);
  const now = Date.now();

  if (isRateLimited(ip, now)) {
    return Response.json(
      { error: "Too many narration requests. Please wait a moment." },
      { status: 429 }
    );
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return Response.json(
      { error: "Narration service is unavailable. Missing server API key." },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }

  const prompt =
    body && typeof body === "object" && "prompt" in body
      ? (body as { prompt: unknown }).prompt
      : undefined;

  if (typeof prompt !== "string") {
    return Response.json({ error: "Body must include a string prompt." }, { status: 400 });
  }

  const safePrompt = prompt.trim();
  if (!safePrompt) {
    return Response.json({ error: "Prompt cannot be empty." }, { status: 400 });
  }
  if (safePrompt.length > MAX_PROMPT_LENGTH) {
    return Response.json(
      { error: `Prompt exceeds ${MAX_PROMPT_LENGTH} characters.` },
      { status: 400 }
    );
  }

  const ai = new GoogleGenAI({ apiKey });

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        {
          role: "user",
          parts: [
            {
              text: [
                "Return JSON only in the format:",
                '{"text":"<narration>"}',
                "Do not include markdown fences.",
                safePrompt,
              ].join("\n"),
            },
          ],
        },
      ],
    });

    const parsed = parseNarrationPayload(response.text);
    if (parsed) {
      return Response.json(parsed);
    }

    return Response.json(
      { text: "The court falls silent. Try invoking the narrator again." },
      { status: 200 }
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Narration request failed.";
    return Response.json({ error: message }, { status: 502 });
  }
}