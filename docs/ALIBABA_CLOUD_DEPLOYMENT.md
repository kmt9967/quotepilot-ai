# Alibaba Cloud Function Compute deployment

## Target

- Service: Alibaba Cloud Function Compute
- Function type: Web function
- Primary region: Singapore, `ap-southeast-1`
- Backup region: China (Hangzhou), `cn-hangzhou` (unchanged)
- Runtime: Custom Runtime (Debian 12), Node.js 20
- Startup mode: Array Mode
- Command array: `/code/node/bin/node`
- Args array: `server.js`
- Listening port: `9000`
- Health path: `/api/health`

## Build the standalone bundle

```powershell
npm ci
npm run build
Copy-Item -Recurse -Force public .next/standalone/public
New-Item -ItemType Directory -Force .next/standalone/.next/static
Copy-Item -Recurse -Force .next/static/* .next/standalone/.next/static
Compress-Archive -Path .next/standalone/* -DestinationPath quotepilot-function-compute.zip -Force
```

Do not copy `.env.local` into the standalone directory or deployment package.

## Function settings

1. Create a Function Compute web function in the desired region.
2. Upload the standalone ZIP.
3. Select the Debian 12 custom runtime and bundle a Linux Node.js 20 executable with Unix execute permissions preserved.
4. Configure Array Mode with `/code/node/bin/node` in the command array and `server.js` in the args array.
5. Set the listening port to `9000`, with `PORT=9000` and `HOSTNAME=0.0.0.0`.
6. Configure a public HTTP trigger and require HTTPS.
7. Set a 60-second execution timeout and enough memory for Next.js startup.

## Production environment variables

Configure these only in Function Compute; never paste them into source, screenshots, tickets, or chat logs:

```text
QWEN_API_KEY=<secret>
QWEN_BASE_URL=<regional OpenAI-compatible endpoint>
QWEN_MODEL=<enabled model name>
```

After deployment, verify that `/api/health` reports `configured: true` without returning credentials or the full base URL.

## Verification checklist

- Open the public URL in a clean browser session.
- Verify the initial empty states.
- Run the complete Qwen workflow.
- Capture the approval-required checkpoint.
- Approve the quote and verify simulated Email + CRM completion.
- Open `/api/health` and confirm a safe 200 response.
- Review deployment logs for secret leakage before sharing evidence.

## Public browser access

The production URL is:

`https://quotepilot.summitunified.com`

The domain is CNAME-bound to the Singapore Function Compute custom-domain target, routes `/*` to `quotepilot-ai-sg/LATEST`, redirects HTTP to HTTPS, and uses a publicly trusted TLS certificate. The default Hangzhou `fcapp.run` endpoint is retained only as a backup because its browser response is downloaded rather than rendered.
