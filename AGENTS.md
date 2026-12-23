# Homuway web contributor guide

This repository is the public Next.js frontend. Keep it independently runnable with Node 22. Preserve a credential-free path through the demo. Never commit local environment files, personal details, session exports, raw secrets or generated builds.

## Recovery invariants

- A finder can send a message without an account. Never display owner email or phone, ads or account controls in the finder form.
- Show care notes only in Lost Mode. Marking a tag recovered must keep the same QR usable and hide the notes on rescan.
- The connected account flow uses session cookies and an exact API origin. A signed-in visitor should reach the dashboard directly.
- Keep checkout and ads disabled for the submission. Demo state stays in memory and must be labeled as simulated.

## Verification

Run `npm ci`, `npm test`, `npm run lint`, `npm run build`, `npm run typecheck` and `npm run demo:build`. Install Chromium with `npx playwright install chromium` and run `npm run demo:test`. Check narrow layouts, keyboard focus and the reset path. Use disposable data for the connected two-device exercise in README.md.

Document the reason for each change in the evidence pack. Link real commits and workflow runs. Record model and effort only when visible in the session record.
