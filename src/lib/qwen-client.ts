import "server-only";
import OpenAI from "openai";

export function getQwenConfig() {
  const apiKey = process.env.QWEN_API_KEY;
  const baseURL = process.env.QWEN_BASE_URL;
  const model = process.env.QWEN_MODEL;
  const missing = [["QWEN_API_KEY", apiKey], ["QWEN_BASE_URL", baseURL], ["QWEN_MODEL", model]].filter(([, value]) => !value).map(([name]) => name);
  if (missing.length) throw new Error(`Missing required server configuration: ${missing.join(", ")}`);
  return { client: new OpenAI({ apiKey, baseURL, timeout: 25_000, maxRetries: 1 }), model: model as string };
}
