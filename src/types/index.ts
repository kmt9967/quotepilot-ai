export const services = ["Website Development", "SEO", "Social Media Management", "AI Automation"] as const;
export type Service = (typeof services)[number];

export interface ServiceRequest {
  customerName: string;
  customerEmail: string;
  companyName: string;
  service: Service;
  details: string;
  estimatedBudget: string;
  desiredStartDate: string;
}

export type StageStatus = "waiting" | "running" | "completed" | "approval_required" | "failed";
export type ApprovalState = "none" | "pending" | "approved" | "rejected";
export interface ResultVisibility { requirements: boolean; clarification: boolean; quote: boolean; email: boolean; }
export interface WorkflowStage { id: string; name: string; description: string; status: StageStatus; }
export interface QuoteItem { label: string; price: number; }
export interface Quote { items: QuoteItem[]; totalPrice: number; deliveryTime: string; }
export interface ExtractedRequirements { objective: string; features: string[]; timeline: string; budget: string; }
export interface ActivityLog { id: string; timestamp: string; message: string; status: "info" | "success" | "attention"; }
export interface AgentAnalysis {
  intent: string; service: Service; businessObjective: string; requestedFeatures: string[]; timeline: string; budget: string;
  missingInformation: string[]; clarificationRequired: boolean; recommendedPackageId: string; emailSummary: string; nextAction: string;
}
export interface ApiQuote { packageId: string; packageName: string; items: QuoteItem[]; subtotal: number; discount: number; tax: number; totalPrice: number; deliveryWeeks: number; }
export interface ApiAvailability { requestedStartDate: string; nearestAvailableStartDate: string; estimatedDeliveryDate: string; label: "Demo availability"; }
export interface AnalyzeResponse { analysis: AgentAnalysis; quote: ApiQuote | null; availability: ApiAvailability | null; draftEmail: string | null; activity: ActivityLog[]; source: "qwen-cloud"; }
