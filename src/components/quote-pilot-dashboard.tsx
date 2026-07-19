"use client";
import { useMemo, useRef, useState } from "react";
import { Bot, Radio } from "lucide-react";
import { demoRequest, emptyRequest, initialStages } from "@/data/mock-data";
import { delay, workflowDelay } from "@/lib/workflow";
import type { ActivityLog, AnalyzeResponse, ApprovalState, ExtractedRequirements, Quote, ResultVisibility, ServiceRequest, WorkflowStage } from "@/types";
import { Architecture } from "./architecture";
import { RequestForm } from "./request-form";
import { Results } from "./results";
import { Badge } from "./ui";
import { WorkflowPanel } from "./workflow-panel";

const hiddenResults: ResultVisibility = { requirements: false, clarification: false, quote: false, email: false };
const emptyRequirements: ExtractedRequirements = { objective: "", features: [], timeline: "", budget: "" };
const emptyQuote: Quote = { items: [], totalPrice: 0, deliveryTime: "" };

export function QuotePilotDashboard() {
  const [request, setRequest] = useState<ServiceRequest>(emptyRequest);
  const [stages, setStages] = useState<WorkflowStage[]>(initialStages);
  const [logs, setLogs] = useState<ActivityLog[]>([]);
  const [visibility, setVisibility] = useState<ResultVisibility>(hiddenResults);
  const [requirements, setRequirements] = useState(emptyRequirements);
  const [quote, setQuote] = useState(emptyQuote);
  const [questions, setQuestions] = useState<string[]>([]);
  const [draftEmail, setDraftEmail] = useState("");
  const [clarificationAnswers, setClarificationAnswers] = useState("");
  const [running, setRunning] = useState(false);
  const [workflowActive, setWorkflowActive] = useState(false);
  const [approval, setApproval] = useState<ApprovalState>("none");
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const runLock = useRef(false);
  const email = useMemo(() => draftEmail, [draftEmail]);
  const setStatus = (index: number, status: WorkflowStage["status"]) => setStages((previous) => previous.map((stage, i) => i === index ? { ...stage, status } : stage));
  const isValid = () => Object.entries(request).every(([key, value]) => key === "service" || value.trim().length > 0) && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(request.customerEmail);
  const addRuntimeLog = (message: string, status: ActivityLog["status"] = "success") => setLogs((previous) => [...previous, { id: crypto.randomUUID(), timestamp: new Date().toISOString(), message, status }]);

  async function analyze() {
    if (runLock.current) return;
    if (!isValid()) { setError("Complete all required fields with a valid customer email before running the agent."); return; }
    runLock.current = true; setWorkflowActive(true); setRunning(true); setError(null); setNotice(null); setApproval("none"); setVisibility(hiddenResults); setLogs([]); setStages(initialStages); setRequirements(emptyRequirements); setQuote(emptyQuote); setQuestions([]); setDraftEmail("");
    setStatus(0, "running");
    try {
      const response = await fetch("/api/analyze-request", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...request, clarificationAnswers: clarificationAnswers || undefined }), signal: AbortSignal.timeout(30_000) });
      const payload = await response.json() as AnalyzeResponse | { error: string };
      if (!response.ok || "error" in payload) throw new Error("error" in payload ? payload.error : "Qwen analysis failed.");
      setStatus(0, "completed"); setRequirements({ objective: payload.analysis.businessObjective, features: payload.analysis.requestedFeatures, timeline: payload.analysis.timeline, budget: payload.analysis.budget }); setVisibility((previous) => ({ ...previous, requirements: true })); setLogs(payload.activity.slice(0, 2));
      setStatus(1, "running"); await delay(workflowDelay); setStatus(1, "completed"); setQuestions(payload.analysis.missingInformation); setVisibility((previous) => ({ ...previous, clarification: true }));
      if (payload.analysis.clarificationRequired) { setLogs(payload.activity); setNotice("Clarification is required before pricing can continue."); setRunning(false); setWorkflowActive(false); runLock.current = false; return; }
      setStatus(2, "running"); await delay(workflowDelay); setStatus(2, "completed");
      if (!payload.quote || !payload.availability || !payload.draftEmail) throw new Error("The server returned an incomplete quote response.");
      setQuote({ items: payload.quote.items, totalPrice: payload.quote.totalPrice, deliveryTime: `${payload.quote.deliveryWeeks} weeks · estimated ${payload.availability.estimatedDeliveryDate}` }); setVisibility((previous) => ({ ...previous, quote: true })); setLogs(payload.activity.slice(0, 3));
      setStatus(3, "running"); await delay(workflowDelay); setStatus(3, "completed"); setLogs(payload.activity.slice(0, 4));
      setDraftEmail(payload.draftEmail); setVisibility((previous) => ({ ...previous, email: true })); setStatus(4, "approval_required"); setApproval("pending"); setLogs(payload.activity); setRunning(false);
    } catch (cause) {
      setStages((previous) => previous.map((stage) => stage.status === "running" ? { ...stage, status: "failed" } : stage));
      setError(cause instanceof Error ? cause.message : "Qwen analysis failed. Please retry."); setRunning(false); setWorkflowActive(false); runLock.current = false;
    }
  }
  async function approve() {
    if (running || approval !== "pending") return;
    setRunning(true); setStatus(4, "running"); addRuntimeLog("Human approval received"); await delay(400); setStatus(4, "completed"); setApproval("approved");
    setStatus(5, "running"); await delay(450); addRuntimeLog("Demo email tool executed", "info"); await delay(350); addRuntimeLog("Demo CRM tool executed", "info"); setStatus(5, "completed");
    setNotice("Quote approved. Demo email and CRM tools executed; no real email or CRM record was created."); setRunning(false); setWorkflowActive(false); runLock.current = false;
  }
  function reject() { if (running || approval !== "pending") return; setStatus(4, "failed"); setApproval("rejected"); addRuntimeLog("Quote rejected by human reviewer", "attention"); setNotice("Quote rejected. No email was sent and no CRM record was created."); setWorkflowActive(false); runLock.current = false; }
  function loadDemo() { setRequest(demoRequest); setError(null); setNotice("Demo request loaded."); }
  function reset() { runLock.current = false; setRequest(emptyRequest); setStages(initialStages); setLogs([]); setVisibility(hiddenResults); setRequirements(emptyRequirements); setQuote(emptyQuote); setQuestions([]); setDraftEmail(""); setClarificationAnswers(""); setRunning(false); setWorkflowActive(false); setApproval("none"); setNotice(null); setError(null); setCopied(false); }
  async function copy() { if (!draftEmail || approval === "rejected") return; await navigator.clipboard.writeText(email); setCopied(true); setTimeout(() => setCopied(false), 1800); }

  return <main className="min-h-screen bg-[radial-gradient(circle_at_50%_-10%,rgba(124,58,237,.11),transparent_35%)]"><div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8 lg:py-9">
    <header className="mb-7 flex flex-col justify-between gap-5 border-b border-white/[.07] pb-7 lg:flex-row lg:items-end"><div><div className="mb-3 flex items-center gap-2"><span className="flex size-8 items-center justify-center rounded-lg bg-violet-600 text-white"><Bot size={17}/></span><h1 className="text-xl font-semibold tracking-tight text-white">QuotePilot <span className="text-violet-400">AI</span></h1></div><p className="max-w-xl text-sm leading-6 text-zinc-500">Autonomous quoting and customer intake for service businesses.</p><div className="mt-4 flex flex-wrap gap-2"><Badge>Qwen Cloud Hackathon</Badge><Badge cyan>Track 4</Badge><Badge>Autopilot Agent</Badge></div></div><div className="flex w-fit items-center gap-2 rounded-full border border-emerald-400/15 bg-emerald-400/[.05] px-3 py-2 text-xs font-medium text-emerald-300"><span className="relative flex size-2"><span className="agent-pulse absolute size-2 rounded-full bg-emerald-400"/><span className="relative size-2 rounded-full bg-emerald-400"/></span><Radio size={13}/>Agent ready</div></header>
    <div className="grid items-start gap-5 lg:grid-cols-[1.12fr_.88fr]"><RequestForm request={request} onChange={setRequest} onAnalyze={analyze} onDemo={loadDemo} onReset={reset} disabled={workflowActive} notice={notice === "Demo request loaded." ? notice : null} error={error} clarificationQuestions={questions} clarificationAnswers={clarificationAnswers} onClarificationAnswers={setClarificationAnswers}/><WorkflowPanel stages={stages} onApprove={approve} onReject={reject} approval={approval} notice={notice !== "Demo request loaded." ? notice : null}/></div>
    <Results request={request} requirements={requirements} quote={quote} questions={questions} email={email} logs={logs} copied={copied} onCopy={copy} visibility={visibility} approval={approval}/><Architecture/><footer className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-white/[.06] pt-5 text-[11px] text-zinc-700 sm:flex-row"><p>QuotePilot AI · Global AI Hackathon Series</p><p>Powered by Qwen · Human-approved automation</p></footer>
  </div></main>;
}
