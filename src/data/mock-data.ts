import type { ActivityLog, ExtractedRequirements, Quote, ServiceRequest, WorkflowStage } from "@/types";

export const emptyRequest: ServiceRequest = { customerName: "", customerEmail: "", companyName: "", service: "Website Development", details: "", estimatedBudget: "", desiredStartDate: "" };
export const demoRequest: ServiceRequest = {
  customerName: "Maya Chen", customerEmail: "maya@northstarwellness.com", companyName: "Northstar Wellness",
  service: "Website Development", estimatedBudget: "$12,000 – $15,000", desiredStartDate: "2026-08-03",
  details: "We need a modern, responsive website for our wellness studio with service pages, online booking, lead capture, analytics, and automated email follow-ups for new inquiries. Our brand assets and copy are ready.",
};
export const initialStages: WorkflowStage[] = [
  { id: "intake", name: "Intake Analysis", description: "Parse request and identify intent", status: "waiting" },
  { id: "clarification", name: "Clarification", description: "Detect missing requirements", status: "waiting" },
  { id: "quote", name: "Quote Generation", description: "Calculate scope and pricing", status: "waiting" },
  { id: "availability", name: "Availability Check", description: "Validate delivery window", status: "waiting" },
  { id: "approval", name: "Human Approval", description: "Review before external action", status: "waiting" },
  { id: "send", name: "Send & CRM", description: "Prepare email and customer record", status: "waiting" },
];
export const demoRequirements: ExtractedRequirements = { objective: "Launch a high-converting digital presence that captures and nurtures new wellness clients.", features: ["Responsive marketing site", "Online booking integration", "Lead capture forms", "Analytics dashboard", "Automated email follow-ups"], timeline: "Start August 3, estimated 6 weeks", budget: "$12,000 – $15,000" };
export const demoQuote: Quote = { items: [{ label: "Discovery and planning", price: 1500 }, { label: "Design and development", price: 8000 }, { label: "Automation setup", price: 2500 }, { label: "Testing and launch", price: 1000 }], totalPrice: 13000, deliveryTime: "6 weeks from kickoff" };
export const clarificationQuestions = ["Which booking platform should the website connect to?", "How many automated email sequences are required?"];
export const activitySequence: Omit<ActivityLog, "id" | "timestamp">[] = [
  { message: "Request parsed", status: "success" }, { message: "Pricing catalogue checked", status: "success" },
  { message: "Availability checked", status: "success" }, { message: "Quote generated", status: "success" },
  { message: "Human approval requested", status: "attention" }, { message: "Email prepared", status: "info" }, { message: "CRM record created", status: "success" },
];
