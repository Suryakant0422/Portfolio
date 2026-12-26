import Anthropic from "@anthropic-ai/sdk";
import { assistantSystemPrompt } from "@/lib/assistantContext";

/**
 * POST /api/assistant — answers a visitor's spoken question about the portfolio.
 *
 * Body: { question: string, history?: { role: "user" | "assistant", content: string }[] }
 * Returns: { answer: string }
 *
 * Env vars (see .env.example):
 *   ASSISTANT_PROVIDER – "gemini" or "anthropic" (default: anthropic)
 *   GEMINI_API_KEY     – from https://aistudio.google.com/apikey (when provider is gemini)
 *   GEMINI_MODEL       – optional, default "gemini-flash-latest"
 *   ANTHROPIC_API_KEY  – from https://platform.claude.com/settings/keys (when provider is anthropic)
 */

const MAX_QUESTION = 300;
const MAX_HISTORY = 6;

// Simple per-IP limit. It lives in memory, so on serverless hosts each instance
// keeps its own count; enough to stop casual abuse, not a hard guarantee.
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 8;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5_000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

type Turn = { role: "user" | "assistant"; content: string };

const REFUSED = "Sorry, I can't help with that. Try asking about Suryakant's skills, experience or projects.";
const EMPTY = "Sorry, I didn't catch that. Could you ask again?";
const BUSY = "I'm a bit busy right now. Please try again shortly.";
const FAILED = "Sorry, something went wrong. Please try again.";

class ProviderError extends Error {
  constructor(
    message: string,
    readonly busy = false,
  ) {
    super(message);
  }
}

function parseHistory(value: unknown): Turn[] {
  if (!Array.isArray(value)) return [];
  const turns = value
    .filter(
      (t): t is Turn =>
        typeof t === "object" &&
        t !== null &&
        (t.role === "user" || t.role === "assistant") &&
        typeof t.content === "string" &&
        t.content.length > 0 &&
        t.content.length <= 1_000,
    )
    .slice(-MAX_HISTORY)
    .map((t) => ({ role: t.role, content: t.content }));
  // The conversation must start with a user turn.
  while (turns.length > 0 && turns[0].role !== "user") turns.shift();
  return turns;
}

/* ---------- Gemini (REST API: no extra package needed) ---------- */

// Tried in order: when a model is overloaded (429/5xx), times out or drops the
// connection, the next one answers instead.
function geminiModels() {
  const preferred = process.env.GEMINI_MODEL || "gemini-2.5-flash";
  return [...new Set([preferred, "gemini-flash-lite-latest"])];
}

async function askGemini(turns: Turn[], apiKey: string): Promise<string> {
  let lastError: unknown;
  for (const model of geminiModels()) {
    try {
      return await askGeminiModel(model, turns, apiKey);
    } catch (error) {
      const retryable =
        (error instanceof ProviderError && error.busy) ||
        (error instanceof DOMException && error.name === "TimeoutError") ||
        (error instanceof TypeError && error.message === "fetch failed");
      if (!retryable) throw error;
      console.warn(`Voice assistant: ${model} unavailable, trying the next model.`);
      lastError = error;
    }
  }
  throw lastError;
}

async function askGeminiModel(model: string, turns: Turn[], apiKey: string): Promise<string> {
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
      signal: AbortSignal.timeout(15_000),
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: assistantSystemPrompt }] },
        contents: turns.map((t) => ({
          role: t.role === "assistant" ? "model" : "user",
          parts: [{ text: t.content }],
        })),
        generationConfig: { maxOutputTokens: 2048 },
      }),
    },
  );

  if (!res.ok) {
    const detail = await res.text();
    throw new ProviderError(
      `Gemini ${res.status}: ${detail.slice(0, 300)}`,
      res.status === 429 || res.status >= 500,
    );
  }

  const data = (await res.json()) as {
    promptFeedback?: { blockReason?: string };
    candidates?: { finishReason?: string; content?: { parts?: { text?: string; thought?: boolean }[] } }[];
  };
  const candidate = data.candidates?.[0];
  if (data.promptFeedback?.blockReason || candidate?.finishReason === "SAFETY") return REFUSED;

  return (candidate?.content?.parts ?? [])
    .filter((p) => !p.thought && p.text)
    .map((p) => p.text)
    .join("")
    .trim();
}

/* ---------- Claude (Anthropic SDK) ---------- */

let anthropic: Anthropic | null = null;

async function askClaude(turns: Turn[]): Promise<string> {
  anthropic ??= new Anthropic();
  try {
    const response = await anthropic.beta.messages.create({
      model: "claude-opus-5-5",
      max_tokens: 4000,
      // Short conversational answers: low effort keeps replies fast and cheap.
      output_config: { effort: "low" },
      // If a safety classifier declines, the API retries on a fallback model.
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      system: [{ type: "text", text: assistantSystemPrompt, cache_control: { type: "ephemeral" } }],
      messages: turns,
    });
    if (response.stop_reason === "refusal") return REFUSED;
    return response.content
      .filter((b): b is Anthropic.Beta.BetaTextBlock => b.type === "text")
      .map((b) => b.text)
      .join(" ")
      .trim();
  } catch (error) {
    if (error instanceof Anthropic.RateLimitError) throw new ProviderError("Claude rate limited", true);
    if (error instanceof Anthropic.AuthenticationError)
      throw new ProviderError("ANTHROPIC_API_KEY is invalid");
    if (error instanceof Anthropic.APIError)
      throw new ProviderError(`Claude ${error.status}: ${error.message}`);
    throw error;
  }
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const question = typeof body.question === "string" ? body.question.trim() : "";
  if (!question || question.length > MAX_QUESTION) {
    return Response.json(
      { error: `Please ask a question under ${MAX_QUESTION} characters.` },
      { status: 422 },
    );
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return Response.json(
      { error: "You're asking a lot of questions! Please wait a minute and try again." },
      { status: 429 },
    );
  }

  const provider = (process.env.ASSISTANT_PROVIDER || "anthropic").toLowerCase();
  const geminiKey = process.env.GEMINI_API_KEY;
  const configured = provider === "gemini" ? Boolean(geminiKey) : Boolean(process.env.ANTHROPIC_API_KEY);

  if (!configured) {
    console.error(
      `Voice assistant: ${provider === "gemini" ? "GEMINI_API_KEY" : "ANTHROPIC_API_KEY"} is not set.`,
    );
    return Response.json(
      { error: "The AI assistant isn't set up yet, but voice navigation still works." },
      { status: 503 },
    );
  }

  const turns: Turn[] = [...parseHistory(body.history), { role: "user", content: question }];

  try {
    const answer =
      provider === "gemini" ? await askGemini(turns, geminiKey as string) : await askClaude(turns);
    return Response.json({ answer: answer || EMPTY });
  } catch (error) {
    if (error instanceof ProviderError) {
      console.error(`Voice assistant (${provider}):`, error.message);
      return Response.json({ error: error.busy ? BUSY : FAILED }, { status: error.busy ? 503 : 502 });
    }
    if (error instanceof DOMException && error.name === "TimeoutError") {
      console.error(`Voice assistant (${provider}): request timed out.`);
      return Response.json({ error: BUSY }, { status: 504 });
    }
    if (error instanceof TypeError && error.message === "fetch failed") {
      console.error(`Voice assistant (${provider}): network error.`, error.cause);
      return Response.json({ error: BUSY }, { status: 503 });
    }
    console.error(`Voice assistant (${provider}):`, error);
    return Response.json({ error: FAILED }, { status: 502 });
  }
}
