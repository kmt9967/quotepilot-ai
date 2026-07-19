# QuotePilot AI — three-minute demo script

## 0:00–0:25 — Problem

“Service businesses receive vague requests every day. Staff repeatedly extract requirements, chase missing details, check a price list and calendar, draft a quote, seek approval, send an email, and update the CRM. Slow responses lose deals, while uncontrolled automation can send the wrong price.”

## 0:25–0:45 — Product

“QuotePilot AI is an autonomous quotation and customer-intake agent built for Track 4, Autopilot Agent. It combines Qwen Cloud reasoning, deterministic business tools, and a mandatory human approval boundary.”

Point out the six-stage timeline and the empty result cards. Emphasize that nothing is pre-generated.

## 0:45–1:15 — Live customer request

Select **Load Demo Request**. Explain that it only populates the form. Select **Analyze Request**.

“The request is sent to our server-side Qwen integration. Qwen extracts the business objective, requested features, budget, and timeline, then detects any material gaps.”

If clarification appears, answer the displayed questions and continue. This demonstrates that the agent stops instead of inventing requirements.

## 1:15–1:45 — Qwen plus deterministic tools

“Qwen recommends an allow-listed package and drafts customer language. It never decides the price. QuotePilot validates the package against the requested service, calculates the amount from a controlled catalogue, and runs a deterministic demo availability check.”

Show the requirements, missing-information result, quote, delivery estimate, and runtime activity timestamps.

## 1:45–2:15 — Human approval

At **Approval required**, show the pending email.

“The agent has prepared everything, but Send & CRM is still waiting. Quotes are never sent without a human decision.”

Select **Approve Quote**.

“Approval completes the simulated email and CRM tools and records both actions. The MVP never sends a real email or creates a real CRM record.”

Optionally mention that **Reject Quote** leaves Send & CRM waiting and records that nothing happened.

## 2:15–2:40 — Alibaba Cloud and architecture

Show the Alibaba Cloud Function Compute resource, public application, and `/api/health`.

“The Next.js frontend and backend run as an Alibaba Cloud Function Compute web function. Credentials remain in server-side production environment variables.”

Open `https://quotepilot.summitunified.com` and point out that the HTTPS custom domain routes to the Singapore deployment.

Show the diagram:

Customer Request → Next.js UI → Alibaba Cloud Backend → Qwen Cloud Agent → Deterministic Business Tools → Human Approval → Simulated Email and CRM.

## 2:40–3:00 — Closing value proposition

“QuotePilot turns slow, inconsistent intake into a fast and auditable workflow. Qwen handles language and ambiguity; deterministic tools protect business rules; and a human remains accountable for every customer-facing quote. It is autonomous where speed matters and controlled where trust matters.”
