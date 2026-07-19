# QuotePilot AI — Devpost submission draft

> Draft only. Do not submit until links, production screenshots, and team details are confirmed.

## Project name

QuotePilot AI

## Tagline

Autonomous quoting and customer intake, with deterministic pricing and human-approved execution.

## Track

Track 4: Autopilot Agent — Global AI Hackathon Series with Qwen Cloud

## Inspiration

Service businesses often lose hours turning incomplete inbound requests into accurate quotes. The work crosses requirement analysis, clarification, pricing, availability, approval, email, and CRM systems. Full automation is risky because a model-generated price or premature email can damage trust. We wanted an agent that moves quickly while keeping business rules and final authority under control.

## What it does

QuotePilot accepts a service request and runs a visible six-stage workflow. Qwen Cloud extracts structured requirements, identifies missing information, recommends an allowed service package, and drafts customer-facing language. Deterministic tools calculate the quote and demo availability. The agent then pauses for human approval. Approval runs simulated email and CRM tools; rejection records that no downstream action occurred.

## How we built it

- Next.js App Router and TypeScript for the responsive frontend and server routes.
- Qwen Cloud through its OpenAI-compatible API for structured intake reasoning and drafting.
- Zod schemas for request and model-output validation.
- A deterministic service catalogue for package validation and pricing.
- Runtime timestamps and explicit workflow state for auditability.
- Alibaba Cloud Function Compute deployment in Singapore using a Debian 12 custom runtime, bundled Node.js 20, Next.js standalone output, and an HTTPS custom domain.

## Architecture

Customer Request → Next.js UI → Alibaba Cloud Backend → Qwen Cloud Agent → Deterministic Business Tools → Human Approval → Simulated Email and CRM

## Qwen Cloud role

Qwen handles language understanding, requirement extraction, missing-information detection, allow-listed package recommendation, and email drafting. It does not control prices, availability, approval, or downstream execution. All Qwen output is schema-validated before use.

## Human-in-the-loop safety

The workflow stops at clarification when important information is missing and stops again at human approval before Send & CRM. Rejection leaves the downstream stage untouched. The current email and CRM tools are simulations and are labelled as such.

## Challenges

The central challenge was balancing agent autonomy with predictable business behavior. We separated probabilistic language work from deterministic pricing, validated package IDs against the selected service, rejected malformed provider output, and made the approval boundary visible in both state and activity logs.

## Accomplishments

- Live Qwen intake and clarification workflow.
- Deterministic quoting protected from model-generated prices.
- Explicit approval and rejection paths.
- Controlled provider-failure behavior with no fabricated fallback.
- Responsive hackathon-ready dashboard and safe health endpoint.
- Alibaba Cloud-ready standalone Node deployment.

## What we learned

Reliable agents need narrow tools, validated contracts, explicit stopping conditions, and observable state. Giving the model less authority produced a stronger product: Qwen can reason flexibly while code protects the commitments that matter to the business.

## What's next

Production email, CRM, calendar, and e-signature integrations; authenticated workspaces; persistent audit history; catalogue administration; multilingual intake; retrieval from business policies; evaluations, retries, rate limits, and queued workflows.

## Links to complete before submission

- Live application: `https://quotepilot.summitunified.com`
- Source repository: `https://github.com/kmt9967/quotepilot-ai`
- Demo video: `[DEMO_VIDEO_URL]`
- Architecture screenshot: `docs/ARCHITECTURE.md`
- Team members: `[TEAM_DETAILS]`
