import { z } from "zod";
import { services } from "@/types";

export const serviceRequestSchema = z.object({
  customerName: z.string().trim().min(1).max(100),
  customerEmail: z.string().trim().email().max(254),
  companyName: z.string().trim().min(1).max(120),
  service: z.enum(services),
  details: z.string().trim().min(10).max(5000),
  estimatedBudget: z.string().trim().min(1).max(100),
  desiredStartDate: z.string().date(),
  clarificationAnswers: z.string().trim().max(3000).optional(),
});

export const agentAnalysisSchema = z.object({
  intent: z.string(),
  service: z.enum(services),
  businessObjective: z.string(),
  requestedFeatures: z.array(z.string()),
  timeline: z.string(),
  budget: z.string(),
  missingInformation: z.array(z.string()),
  clarificationRequired: z.boolean(),
  recommendedPackageId: z.string(),
  emailSummary: z.string(),
  nextAction: z.string(),
});

export type AgentAnalysis = z.infer<typeof agentAnalysisSchema>;
export type AnalyzeRequestInput = z.infer<typeof serviceRequestSchema>;
