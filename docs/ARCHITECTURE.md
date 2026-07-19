# QuotePilot AI architecture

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

## Responsibility boundaries

| Layer | Responsibility |
| --- | --- |
| Next.js UI | Collects intake, displays progressive state, clarification, quote, approval, and activity evidence. |
| Alibaba Cloud backend | Validates input, protects credentials, calls Qwen, validates output, and invokes controlled tools. |
| Qwen Cloud agent | Extracts requirements, detects missing information, recommends an allowed package, and drafts language. |
| Deterministic tools | Validate package IDs, calculate catalogue pricing, and produce demo availability. |
| Human approval | Explicitly permits or rejects the final simulated downstream actions. |
| Email and CRM | Simulated tools only in the MVP; no external records or messages are created. |

## Trust boundary

Customer input and model output are untrusted. The backend validates both. Qwen never receives authority to set prices or run downstream actions, and the API key remains server-side.

## Production deployment

The Next.js UI and server routes run in Alibaba Cloud Function Compute in Singapore (`ap-southeast-1`) behind `https://quotepilot.summitunified.com`. The Function Compute custom domain routes `/*` to `quotepilot-ai-sg/LATEST`; server-only environment variables provide the Qwen configuration.
