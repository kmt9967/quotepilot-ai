import type { AgentAnalysis } from "@/lib/agent-schema";
import type { AnalyzeRequestInput } from "@/lib/agent-schema";
import type { DemoAvailability } from "./availability-tool";
import type { QuoteBreakdown } from "./pricing-tool";
export function prepareDraftEmail(input: AnalyzeRequestInput, analysis: AgentAnalysis, quote: QuoteBreakdown, availability: DemoAvailability) {
  return `Hi ${input.customerName},\n\n${analysis.emailSummary}\n\nRecommended package: ${quote.packageName}\nProposed investment: $${quote.totalPrice.toLocaleString()}\nDemo delivery estimate: ${availability.estimatedDeliveryDate}\n\nNext step: ${analysis.nextAction}\n\nThis quote will only proceed after human approval.\n\nBest,\nQuotePilot AI`;
}
export async function executeDemoEmailTool() { return { executed: true, sent: false, label: "Demo email tool execution" as const }; }
