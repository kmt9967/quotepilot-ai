# QuotePilot AI local test results

- Date: 2026-07-19
- Time zone: Asia/Karachi
- Provider: Qwen Cloud
- Model: recorded safely through `/api/health`; no credential values captured
- Browser: Chrome with the local application at `http://localhost:3000`
- Secret handling: no API key or full provider endpoint was printed, logged, captured, or committed

## Scenario results

| Scenario | Expected behavior | Observed behavior | Result | Evidence |
| --- | --- | --- | --- | --- |
| Missing information | Qwen reveals extracted requirements and clarification questions, then stops before pricing and approval. | Intake and Clarification completed. Qwen returned five material questions. Quote Generation, Availability, Human Approval, and Send & CRM remained waiting. Runtime activity entries were created only after analysis. | Pass | `docs/screenshots/local-missing-information.png` |
| Rejection | Human approval becomes rejected, Send & CRM remains waiting, and no downstream action runs. | The approval stage displayed Rejected. The notice stated that no email was sent and no CRM record was created. The activity log recorded the human rejection. | Pass | `docs/screenshots/local-rejection.png` |
| Provider failure | Show a controlled error, fail the active stage, and fabricate no result or downstream action. | With Qwen variables deliberately absent in a temporary isolated server run, the API returned a safe configuration error. Intake failed; all other stages remained waiting; result cards stayed empty. The original `.env.local` was restored immediately after the test. | Pass | `docs/screenshots/local-provider-failure.png` |
| Successful approval | Qwen analysis, deterministic quote and availability, mandatory approval, then simulated email and CRM completion. | Qwen completed analysis after clarification. Deterministic pricing produced the allow-listed Web Automation package at $11,800. The workflow stopped at Approval required. Approval completed Human Approval and Send & CRM, changed the email to Approved, and logged both simulated tool executions. | Pass | `docs/screenshots/local-success-approval-checkpoint.png`, `docs/screenshots/local-success-approved.png` |
| Health route | Return safe configuration status without a key or full provider URL. | `GET /api/health` returned HTTP 200 with provider, model, and configured status only. | Pass | Runtime check |

## Successful workflow evidence

The successful runtime activity log recorded:

1. Request validated
2. Qwen Cloud analysis completed
3. Deterministic pricing catalogue checked
4. Demo availability checked
5. Draft email prepared
6. Human approval requested
7. Human approval received
8. Demo email tool executed
9. Demo CRM tool executed

All timestamps were generated at runtime. Email and CRM actions were simulations; no external record or message was created.

## Quality checks

Final command results are recorded after the submission-document pass:

| Command | Status |
| --- | --- |
| `npm run lint` | Pass (exit 0) |
| `npm run build` | Pass (exit 0; static UI plus dynamic analysis and health routes) |
| `git diff --check` | Pass (exit 0; Windows line-ending notices only) |

## Production verification

- Deployment: Pass
- Alibaba Cloud service: Function Compute web function
- Primary region: Singapore, `ap-southeast-1`
- Backup region: China (Hangzhou), `cn-hangzhou` (unchanged)
- Runtime: Debian 12 custom runtime with bundled Node.js 20
- Public application URL: `https://quotepilot.summitunified.com`
- Health: HTTP 200, `status=ok`, `provider=Qwen Cloud`, `configured=true`
- Secret handling: Qwen variables are present only in Function Compute environment configuration; values were not printed or captured

The deployed workflow passed end to end at the HTTPS custom domain in an isolated Chrome Incognito session:

1. The production UI loaded from the Function Compute deployment.
2. Qwen completed intake analysis.
3. One clarification round was completed with the demo requirements.
4. Deterministic pricing selected the allow-listed Web Automation package at $11,800.
5. Availability completed and the workflow stopped at Human Approval.
6. Human approval completed the simulated email and CRM tools.
7. `/api/health` returned configured status without exposing credentials.

Production evidence:

- `docs/screenshots/production-singapore-function-compute-resource.png`
- `docs/screenshots/production-final-public-homepage.png`
- `docs/screenshots/production-final-qwen-analysis.png`
- `docs/screenshots/production-final-human-approval.png`
- `docs/screenshots/production-final-approved-state.png`
- `docs/screenshots/production-final-health.png`

The Singapore custom domain renders normally in browsers, routes to `quotepilot-ai-sg/LATEST`, and redirects HTTP to HTTPS. The original Hangzhou deployment remains unchanged as a backup.
