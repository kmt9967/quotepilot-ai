import type { ServiceRequest } from "@/types";

export const workflowDelay = 620;
export const delay = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));
export const isDemoComplete = (request: ServiceRequest) => request.details.includes("brand assets and copy are ready");
export const buildEmail = (request: ServiceRequest, total: number, delivery: string) => `Hi ${request.customerName || "there"},\n\nThank you for sharing your goals for ${request.companyName || "your business"}. Based on your requirements, we’ve prepared a ${request.service.toLowerCase()} plan covering strategy, implementation, automation, testing, and launch.\n\nProposed investment: $${total.toLocaleString()}\nEstimated delivery: ${delivery}\n\nNext step: Reply to confirm the scope, and we’ll schedule a kickoff session and reserve your delivery window.\n\nBest,\nQuotePilot AI`;
