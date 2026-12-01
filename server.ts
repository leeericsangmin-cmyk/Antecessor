import "dotenv/config";
import express from "express";
import http from "http";
import path from "path";
import { GoogleGenAI, ThinkingLevel } from "@google/genai";
import {
  CHURCHILL_SYSTEM_PROMPT,
  PETER_THE_GREAT_SYSTEM_PROMPT,
  MARCUS_AURELIUS_SYSTEM_PROMPT,
  MAX_USER_MESSAGE_CHARS,
} from "./src/constants.ts";

const PORT = Number(process.env.PORT) || 3000;
const MAX_HISTORY_MESSAGES = 8;
const MAX_INCOMING_MESSAGES = 50;
const MAX_MODEL_MESSAGE_CHARS = 2000;
const MODEL_TIMEOUT_MS = 12_000;

const MINUTE_WINDOW_MS = 60 * 1000;
const DAY_WINDOW_MS = 24 * 60 * 60 * 1000;
const MAX_REQUESTS_PER_MINUTE = 10;
const MAX_REQUESTS_PER_DAY = 50;

interface RateLimitEntry {
  minuteTimestamps: number[];
  dayTimestamps: number[];
}

const rateLimitStore = new Map<string, RateLimitEntry>();

function pruneOldTimestamps(timestamps: number[], cutoff: number): number[] {
  let firstValidIdx = 0;
  while (firstValidIdx < timestamps.length && timestamps[firstValidIdx] <= cutoff) {
    firstValidIdx++;
  }
  return firstValidIdx === 0 ? timestamps : timestamps.slice(firstValidIdx);
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec?: number; message?: string } {
  const now = Date.now();
  const minuteCutoff = now - MINUTE_WINDOW_MS;
  const dayCutoff = now - DAY_WINDOW_MS;

  // Periodically prune stale entries to keep memory bounded
  if (rateLimitStore.size > 5000) {
    for (const [key, entry] of rateLimitStore.entries()) {
      const validDay = pruneOldTimestamps(entry.dayTimestamps, dayCutoff);
      if (validDay.length === 0) {
        rateLimitStore.delete(key);
      } else {
        entry.dayTimestamps = validDay;
        entry.minuteTimestamps = pruneOldTimestamps(entry.minuteTimestamps, minuteCutoff);
      }
    }
  }

  const entry = rateLimitStore.get(ip) ?? { minuteTimestamps: [], dayTimestamps: [] };
  entry.minuteTimestamps = pruneOldTimestamps(entry.minuteTimestamps, minuteCutoff);
  entry.dayTimestamps = pruneOldTimestamps(entry.dayTimestamps, dayCutoff);

  if (entry.minuteTimestamps.length >= MAX_REQUESTS_PER_MINUTE) {
    const oldestInMinute = entry.minuteTimestamps[0];
    const retryAfterSec = Math.max(1, Math.ceil((oldestInMinute + MINUTE_WINDOW_MS - now) / 1000));
    return {
      allowed: false,
      retryAfterSec,
      message: `You have reached the limit of ${MAX_REQUESTS_PER_MINUTE} messages per minute. Please wait ${retryAfterSec} seconds and try again.`,
    };
  }

  if (entry.dayTimestamps.length >= MAX_REQUESTS_PER_DAY) {
    const oldestInDay = entry.dayTimestamps[0];
    const retryAfterSec = Math.max(1, Math.ceil((oldestInDay + DAY_WINDOW_MS - now) / 1000));
    return {
      allowed: false,
      retryAfterSec,
      message: `You have reached the daily limit of ${MAX_REQUESTS_PER_DAY} messages. Please return tomorrow to continue.`,
    };
  }

  entry.minuteTimestamps.push(now);
  entry.dayTimestamps.push(now);
  rateLimitStore.set(ip, entry);

  return { allowed: true };
}

interface FallbackModelConfig {
  model: string;
  thinkingLevel?: ThinkingLevel;
}

// Prioritized active free-tier models. Additional models (e.g. paid-tier models)
// can be appended here later without changing the request flow.
const FALLBACK_MODELS: FallbackModelConfig[] = [
  { model: "gemini-4-hydrogen", thinkingLevel: ThinkingLevel.LOW },
  { model: "gemini-3.1-flash-lite" },
];

class ModelTimeoutError extends Error {
  status = 504;
  constructor(model: string, timeoutMs: number) {
    super(`Model ${model} timed out after ${timeoutMs}ms`);
    this.name = "ModelTimeoutError";
  }
}

function getErrorStatus(error: unknown): number {
  if (error instanceof ModelTimeoutError) {
    return 504;
  }

  const errObj = error as {
    name?: string;
    status?: number;
    code?: number;
    message?: string;
    error?: { code?: number; status?: string };
  } | null;

  if (errObj?.name === "AbortError") {
    return 504;
  }
  if (typeof errObj?.status === "number" && errObj.status >= 400 && errObj.status < 600) {
    return errObj.status;
  }
  if (
    typeof errObj?.error?.code === "number" &&
    errObj.error.code >= 400 &&
    errObj.error.code < 600
  ) {
    return errObj.error.code;
  }

  const msg = (errObj?.message || "").toUpperCase();
  if (msg.includes("TIMED OUT") || msg.includes("TIMEOUT")) return 504;
  if (msg.includes("429") || msg.includes("RESOURCE_EXHAUSTED")) return 429;
  if (msg.includes("503") || msg.includes("UNAVAILABLE") || msg.includes("OVERLOADED")) return 503;
  if (msg.includes("401")) return 401;
  if (msg.includes("403") || msg.includes("PERMISSION_DENIED")) return 403;
  if (msg.includes("400") || msg.includes("API_KEY_INVALID")) return 400;

  return 500;
}

function isRetryableModelError(status: number): boolean {
  return status === 429 || status === 503 || status === 504;
}

const CHARACTER_PROMPTS: Record<string, string> = {
  churchill: CHURCHILL_SYSTEM_PROMPT,
  "peter-the-great": PETER_THE_GREAT_SYSTEM_PROMPT,
  "marcus-aurelius": MARCUS_AURELIUS_SYSTEM_PROMPT,
};

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured on the server.");
  }

  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

function isAppEnabled(): boolean {
  return process.env.APP_ENABLED?.trim().toLowerCase() !== "false";
}

async function startServer() {
  const app = express();
  const httpServer = http.createServer(app);
  app.set("trust proxy", 1);
  app.use((_req, res, next) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    next();
  });
  app.use(express.json({ limit: "256kb" }));

  app.get("/api/status", (_req, res) => {
    res.setHeader(
      "Cache-Control",
      "no-store, no-cache, must-revalidate, proxy-revalidate"
    );
    res.setHeader("Pragma", "no-cache");
    res.setHeader("Expires", "0");

    if (!isAppEnabled()) {
      res.status(503).json({
        enabled: false,
        killSwitch: true,
        message: "Antecessor is currently unavailable.",
      });
      return;
    }

    res.json({ enabled: true });
  });

  app.post("/api/chat", async (req, res) => {
    try {
      res.setHeader("Cache-Control", "no-store");

      if (!isAppEnabled()) {
        res.status(503).json({
          error: "Antecessor is currently unavailable.",
          disabled: true,
        });
        return;
      }

      const clientIp = req.ip || req.socket.remoteAddress || "unknown";
      const rateCheck = checkRateLimit(clientIp);
      if (!rateCheck.allowed) {
        if (rateCheck.retryAfterSec) {
          res.setHeader("Retry-After", String(rateCheck.retryAfterSec));
        }
        res.status(429).json({ error: rateCheck.message });
        return;
      }

      const { characterId, messages } = req.body ?? {};

      if (typeof characterId !== "string" || !(characterId in CHARACTER_PROMPTS)) {
        res.status(400).json({ error: "Invalid character selection." });
        return;
      }

      if (!Array.isArray(messages) || messages.length === 0) {
        res.status(400).json({ error: "Messages array is required." });
        return;
      }

      if (messages.length > MAX_INCOMING_MESSAGES) {
        res.status(400).json({
          error: `Conversation history cannot exceed ${MAX_INCOMING_MESSAGES} messages.`,
        });
        return;
      }

      const formattedContents: Array<{
        role: "user" | "model";
        parts: Array<{ text: string }>;
      }> = [];

      for (const msg of messages) {
        if (
          !msg ||
          (msg.role !== "user" && msg.role !== "model") ||
          typeof msg.content !== "string"
        ) {
          res.status(400).json({ error: "Invalid message format." });
          return;
        }
        const trimmed = msg.content.trim();
        if (!trimmed) {
          continue;
        }
        if (msg.role === "user" && trimmed.length > MAX_USER_MESSAGE_CHARS) {
          res.status(400).json({
            error: `Messages must be ${MAX_USER_MESSAGE_CHARS} characters or fewer.`,
          });
          return;
        }
        if (msg.role === "model" && trimmed.length > MAX_MODEL_MESSAGE_CHARS) {
          res.status(400).json({
            error: `Conversation replies in history must be ${MAX_MODEL_MESSAGE_CHARS} characters or fewer.`,
          });
          return;
        }
        formattedContents.push({
          role: msg.role,
          parts: [{ text: trimmed }],
        });
      }

      if (formattedContents.length === 0) {
        res.status(400).json({ error: "At least one non-empty message is required." });
        return;
      }

      const recentContents = formattedContents.slice(-MAX_HISTORY_MESSAGES);

      const ai = getGeminiClient();
      const systemInstruction = CHARACTER_PROMPTS[characterId];
      let lastRetryableStatus: number | null = null;

      for (const candidate of FALLBACK_MODELS) {
        const controller = new AbortController();
        let timeoutId: ReturnType<typeof setTimeout> | undefined;

        try {
          const timeoutPromise = new Promise<never>((_resolve, reject) => {
            timeoutId = setTimeout(() => {
              controller.abort();
              reject(new ModelTimeoutError(candidate.model, MODEL_TIMEOUT_MS));
            }, MODEL_TIMEOUT_MS);
          });

          const generatePromise = ai.models.generateContent({
            model: candidate.model,
            contents: recentContents,
            config: {
              systemInstruction,
              abortSignal: controller.signal,
              ...(candidate.thinkingLevel
                ? { thinkingConfig: { thinkingLevel: candidate.thinkingLevel } }
                : {}),
            },
          });

          // Prevent late AbortError unhandled rejections if timeoutPromise settles first
          generatePromise.catch(() => {});

          const response = await Promise.race([generatePromise, timeoutPromise]);

          res.json({
            text: response.text ?? "",
          });
          return;
        } catch (modelError: unknown) {
          const status = getErrorStatus(modelError);
          if (isRetryableModelError(status)) {
            console.warn(
              status === 504
                ? `Model ${candidate.model} timed out after ${MODEL_TIMEOUT_MS}ms; falling back to next model.`
                : `Model ${candidate.model} unavailable (status ${status}); falling back to next model.`
            );
            lastRetryableStatus = status;
            continue;
          }
          throw modelError;
        } finally {
          if (timeoutId !== undefined) {
            clearTimeout(timeoutId);
          }
        }
      }

      const exhaustedStatus =
        lastRetryableStatus === 429
          ? 429
          : lastRetryableStatus === 504
            ? 504
            : 503;
      const exhaustedMessage =
        exhaustedStatus === 429
          ? "All AI models are currently at capacity. Please wait a moment and try again."
          : exhaustedStatus === 504
            ? "The AI service took too long to respond. Please try sending your message again."
            : "Our AI service is temporarily busy. Please wait a moment and try again.";
      res.status(exhaustedStatus).json({ error: exhaustedMessage });
    } catch (error: unknown) {
      console.error("Server Gemini API error:", error);
      const status = getErrorStatus(error);
      const safeStatus = status >= 400 && status < 600 ? status : 500;
      const safeMessage =
        safeStatus === 429
          ? "The AI service is currently at capacity. Please wait a moment and try again."
          : safeStatus === 504
            ? "The AI service took too long to respond. Please try sending your message again."
            : safeStatus === 503
              ? "The AI service is temporarily unavailable. Please try again shortly."
              : "Unable to generate a response right now. Please try again shortly.";
      res.status(safeStatus).json({ error: safeMessage });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const isHmrDisabled = process.env.DISABLE_HMR === "true";
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: isHmrDisabled ? false : { server: httpServer },
      },
      appType: "spa",
      plugins: isHmrDisabled
        ? [
            {
              name: "disable-hmr-ws",
              transform(code: string, id: string) {
                if (id.includes("vite/dist/client/client.mjs")) {
                  return code.replace(
                    "transport.connect(createHMRHandler(handleMessage));",
                    ""
                  );
                }
              },
            },
          ]
        : [],
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), "dist");
    app.use(
      express.static(distDir, {
        setHeaders: (res, filePath) => {
          if (
            filePath.endsWith("sw.js") ||
            filePath.endsWith("registerSW.js") ||
            filePath.endsWith("manifest.webmanifest")
          ) {
            res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
          }
        },
      })
    );
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
