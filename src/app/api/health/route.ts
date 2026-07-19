import { NextResponse } from "next/server";

export function GET() {
  const model = process.env.QWEN_MODEL?.trim();
  const configured = Boolean(process.env.QWEN_API_KEY?.trim() && process.env.QWEN_BASE_URL?.trim() && model);
  return NextResponse.json({ status: configured ? "ok" : "configuration_required", provider: "Qwen Cloud", model: model || null, configured }, { status: configured ? 200 : 503 });
}
