# QuotePilot AI

QuotePilot AI is an autonomous quotation and customer-intake agent for service businesses. It was built for the **Global AI Hackathon Series with Qwen Cloud**, Track 4: **Autopilot Agent**.

- **Hackathon submission (Devpost):** https://devpost.com/software/quotepilot-ai
- **Demo video:** https://youtu.be/iVPJewtW9sY
- **Profile:** [Talal Khawaja on LinkedIn](https://www.linkedin.com/in/talalkhawaja/)
- **Team:** Talal Khawaja, Aqeela Urooj
- **Live deployment status:** the Function Compute deployment described below returned HTTP 403 when checked on 2026-09-29, so use the demo video to see the full workflow.

The application turns a customer request into structured requirements, clarification questions, a deterministic quote, an availability estimate, and a customer-ready email. It then stops at a mandatory human approval checkpoint before running simulated email and CRM tools.

## Problem

Service businesses lose time and revenue when requests arrive as incomplete emails or form submissions. Staff must clarify scope, check price lists and availability, prepare a quote, ask for approval, send the response, and update a CRM. The process is repetitive, slow, and vulnerable to inconsistent pricing or premature customer communication.

## Solution

QuotePilot combines Qwen Cloud reasoning with tightly controlled business tools:

- Qwen analyzes unstructured requests, extracts intent, detects material gaps, recommends an allowed package, and drafts customer-facing language.
- Deterministic local tools own price and availability calculations. The model cannot invent price catalogue entries.
- The workflow pauses when clarification is required.
- A human must approve every quote before downstream actions can run.
- Email and CRM actions are explicitly simulated in this MVP.

## Autopilot Agent track

QuotePilot demonstrates an agent that can autonomously execute a multi-stage business workflow while respecting tool boundaries and human oversight. It progresses from intake to analysis, clarification, quote preparation, availability, approval, and downstream actions, with visible state and runtime activity logs at every step.

## Qwen Cloud usage

The server-only `POST /api/analyze-request` route calls Qwen through its OpenAI-compatible API. Qwen returns schema-constrained structured analysis: business objective, requested features, timeline, budget, missing information, clarification status, an allowed package recommendation, and email content. Zod validates the response before any business tool uses it.

Qwen does **not** set the price or availability. Package selection is checked against the requested service, and deterministic code calculates the quote from a controlled catalogue.

## Alibaba Cloud deployment

QuotePilot AI is deployed to an Alibaba Cloud Function Compute web function in **Singapore, `ap-southeast-1`**, using the Debian 12 custom runtime and a bundled Node.js 20 runtime. Next.js standalone output keeps the application bundle self-contained. Function Compute Array Mode starts the application with:

```text
/code/node/bin/node server.js
```

Public application: <https://quotepilot.summitunified.com>

Health check: <https://quotepilot.summitunified.com/api/health>

The function listens on port `9000`, with `PORT=9000` and `HOSTNAME=0.0.0.0` configured in Function Compute. Production Qwen values are stored only as server-side Function Compute environment variables and are never bundled into the client, screenshots, documentation, or Git.

The custom domain is CNAME-bound to the Singapore Function Compute endpoint and protected by HTTPS. The application, health route, Qwen workflow, approval checkpoint, and simulated Email + CRM completion were verified in an isolated Chrome Incognito session. The original Hangzhou function remains unchanged as a backup deployment.

See [Alibaba Cloud deployment notes](docs/ALIBABA_CLOUD_DEPLOYMENT.md).

## Human-in-the-loop design

The agent may analyze, calculate, and prepare actions, but quotes are never sent without human approval. Approval completes the simulated Email + CRM stage. Rejection marks the approval stage rejected, leaves Send & CRM waiting, and records that nothing was sent or created.

## Architecture

```mermaid
flowchart LR
    A[Customer Request] --> B[Next.js UI]
    B --> C[Alibaba Cloud Backend]
    C --> D[Qwen Cloud Agent]
    D --> E[Deterministic Business Tools]
    E --> F{Human Approval}
    F -->|Approve| G[Simulated Email and CRM]
    F -->|Reject| H[Stop: No External Action]
```

Detailed architecture: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Local setup

Requirements: Node.js 20 or newer and a Qwen Cloud API key with access to the configured model.

```bash
npm install
copy .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Environment variables

Use placeholders in committed files and real values only in `.env.local` or the Alibaba Cloud secret/environment configuration:

```env
QWEN_API_KEY=your_qwen_api_key
QWEN_BASE_URL=https://your-region-compatible-mode-endpoint/v1
QWEN_MODEL=your_qwen_model_name
```

- `QWEN_API_KEY`: server-side Qwen credential.
- `QWEN_BASE_URL`: Qwen OpenAI-compatible endpoint for the selected region.
- `QWEN_MODEL`: enabled Qwen model name.

## Demo workflow

1. Select **Load Demo Request** to populate the form only.
2. Select **Analyze Request**.
3. If Qwen detects missing information, answer the displayed questions and continue.
4. Review the extracted requirements, deterministic quote, availability, draft email, and activity log.
5. At **Human Approval**, demonstrate either rejection or approval.
6. Approval completes the simulated Email + CRM tools; rejection leaves them untouched.

The three-minute presentation flow is in [docs/DEMO_SCRIPT.md](docs/DEMO_SCRIPT.md).

## API endpoints

- `POST /api/analyze-request` — validated server-side Qwen analysis plus deterministic quote tooling.
- `GET /api/health` — safe provider/model/configuration status; never returns credentials or a full endpoint.

## Security notes

- The Qwen API key is read only by server code and never sent to the browser.
- `.env*` files are ignored except `.env.example`.
- Inputs are length-limited and validated before provider calls.
- Qwen output is validated with strict schemas.
- Package IDs are allow-listed and checked against the requested service.
- Prices and availability are deterministic, not model-generated.
- Errors are presented without secrets or raw provider responses.
- No real email or CRM credentials exist in this MVP.

## Validation

```bash
npm run lint
npm run build
git diff --check
```

Recorded scenario results: [docs/testing/LOCAL_TEST_RESULTS.md](docs/testing/LOCAL_TEST_RESULTS.md).

## Limitations

- Email, CRM, calendar, and availability tools are simulations.
- The catalogue is intentionally small and stored in code.
- Clarification is a rerun with free-text answers rather than a persistent conversation.
- There is no authentication, database, quote history, tenant isolation, or audit export.
- Provider latency and output quality depend on the selected Qwen model and regional endpoint.

## Future roadmap

- Add authenticated workspaces and persistent quote/approval history.
- Integrate production email, CRM, calendar, and e-signature tools with scoped credentials.
- Add catalogue administration, taxes, currencies, discounts, and approval thresholds.
- Store immutable audit events and signed approval records.
- Add retrieval from company policies and past projects.
- Add evaluation suites, provider retries, observability, rate limiting, and queued workflows.
- Support multi-language intake and customer emails.

## License

MIT — see [LICENSE](LICENSE).
