# Homuway · Codex evidence pack

**Public scope** — Customer website and standalone recovery simulation. The connected API, mobile client and operations console are separate repositories. The original project name in early commits was TagBack.

## Problem and human direction

The original activation screen asked a new owner for a tag code. A user tried a sample value and received an error because the code did not belong to their account. The owner chose digital tags, automatic code generation and a free first tag. Later feedback moved messages into the navigation bar and made the login screen the first stop after onboarding. For the challenge, the owner prioritized a complete recovery over monetisation.

## Eight stages of work

These are descriptive labels for the activities. The supplied challenge brief named Understand and Automate as the endpoints.

| Stage | Decision and result | Evidence in the web repository |
| --- | --- | --- |
| Understand | A finder needs a way to help with no login. An owner needs to avoid publishing personal contact details. | `app/t/[code]/page.tsx` sends anonymous requests. |
| Define | Owners choose a category and name. The server issues the code. Finders may leave return contact information. | `components/dashboard/ActivateForm.tsx`, `lib/types.ts` |
| Design | Let a reviewer experience both roles. Distinguish a finder message from actual recovery. | `components/RecoveryDemo.tsx` and `components/recovery.css` |
| Build | Generate a printable QR, display Lost Mode information and collect a message. | `components/QrDownload.tsx`, `components/dashboard/TagCard.tsx`, `app/t/[code]/page.tsx` |
| Debug | The inbox was hard to find. Add a drawer and synchronize read state. Replace the previous demo headline check when the flow changed. | Commit `46e3b41`, `components/SiteHeader.tsx`, `app/dashboard/page.tsx`, `.github/workflows/web.yml` |
| Test | Check that a finder can send a message, the owner can mark the tag recovered and a new scan hides care notes. Exercise the standalone reset separately. | Two-device procedure in README, `scripts/check-demo.mjs` and verification record below |
| Release | Provide a credential-free interactive file built from the same React component as the web demo. | `scripts/demo.mjs` produces `out/Homuway.html` with dependency notices. |
| Automate | Install from the lockfile, lint, build, check types, request the production page and run browser assertions at four widths. | `.github/workflows/web.yml`, earlier workflow change `439623e` |

## Codex work record · 18 December 2026

The developer asked Codex to prepare the submission while deferring commercial features. Codex inspected the separate worktrees, adjusted customer navigation, added a browser-only release, updated checks and prepared presentation materials. The following decisions came from observable results.

- A previous integration test assigned inventory records before attempting a digital claim. Codex rewrote it to capture the generated identifiers from the API. Two concurrent requests returned one success and one plan-limit response. The isolated harness serialized database access, so this run does not establish concurrent locking behavior on a hosted database.
- A lint run caught an unused feature flag import. Codex removed it and repeated the web checks from a clean copy without local configuration.
- The API test exercised the recovery transition, then fetched the same tag and checked that the public care note had disappeared.
- The public demo shares no session data with the connected product. A separate offline build avoids exposing account endpoints or needing test credentials in a presentation.

- A connection error could send the owner to login. The account and dashboard now offer a retry when the session cannot be checked. A native dialog keeps keyboard navigation in the inbox and a failed inbox request has a retry action.
- The standalone demo moves focus to the new heading on each step. The browser workflow exercises keyboard navigation at 768 pixels and verifies reset restores the original bag name.

## Verification record

| Observed locally | Scope |
| --- | --- |
| Clean installs succeeded for all four projects | macOS environment, Node 25.6.1. The web project also passed a fresh install with Node 22.24.0 and npm 10.9.11, matching the hosted Node major version. |
| Web lint, production build, type-check and offline build passed | 20 generated pages. Clean and local builds produced identical offline HTML. |
| All five demo stages and reset executed | DOM simulation checked custom values, empty input rejection, focus movement and reset. Chromium could not start locally. CI contains the browser and responsive checks. |
| Seven web tests passed | Six mocked API checks cover cookie handling, 401, 503, malformed data, connectivity and timeout cleanup. A seventh checks that login redirects stay within the site. |
| 18 backend unit tests and two admin tests passed | Separate projects. Payment provider calls use test doubles. |
| The connected route exercise passed with submission mode on | In-process Express requests and an isolated embedded PostgreSQL database. The harness used built-in UUID generation and omitted the pgcrypto extension. No real email or push delivery. |
| Mobile type-check and Android and iOS JavaScript exports passed | Native installation and device scans remain unverified. |

## Follow-up checks · 20 December 2026

The finder page previously mounted the same header as the owner dashboard. It now renders a brand link without initializing account or inbox requests. The production route manifest includes a noindex directive for finder pages. Login preserves internal destinations and falls back to the dashboard for external or malformed links.

The web lockfile resolved 338 packages in an isolated npm 10 offline install targeting Linux x64 with scripts disabled. The check verified the installed Linux packages for Next SWC, esbuild, Sharp, libvips and the resolver. The packages came from a populated local cache on macOS. A hosted Linux run is still needed to confirm native execution. The seven web tests, lint, type check, standalone build and simulated recovery were repeated successfully.

## Model and reasoning discipline

The current submission pass used Codex based on GPT-6. The exact model variant and selected effort setting were unavailable for verification. Earlier model and effort selections were not reliably recorded. No effort levels, timings or costs are inferred. Preserve real session records for the challenge submission and remove credentials and private data before sharing.

Codex used repository search for navigation and configuration questions, compiler output for type errors, and a repeatable integration scenario for state transitions across owner and finder roles. A clean install was used to check dependency resolution separately from application behavior.

## Review boundaries

The illustrated video describes the scenario. The offline release is a simulation. A hosted CI result, live deployment and two-device recording are separate evidence and have not been verified here. The submission includes no claim of a live payment or ad integration.

## Vercel frontend preparation

Production forwards account, tag and finder requests through the website so that browser sessions use the website origin. Preview builds default to the demo to keep them separate from production data. Three new tests check production rewrites, preview isolation and local configuration. All ten web tests passed. A local production build with simulated Vercel variables confirmed the connected homepage, stable site origin and route manifest. Live API connectivity and the hosted deployment remain unverified.

## Android preview download

The first Git deployment omitted the Android preview because the APK ignore rule matched the public download. A single path exception now includes the signed homepage download while keeping other APKs excluded. The build checks for a nonempty `public/downloads/homuway.apk` and derives the displayed size from that file. This keeps the web demo usable when a source-only deployment omits the binary. The main homepage actions and navigation menu both link to the file so visitors can find it from the login page too. The download response specifies the APK media type and attachment filename.

Local checks covered production HTML with and without the file, the generated route headers, package alignment, ZIP integrity and Android v2/v3 signature verification. The preview uses a production Hermes bundle with cached native Android dependencies. Device installation and the deployed download still need verification.

## Homepage heading spacing

The negative margin on section labels pulled headings over the text above them. Centering both lines and reserving 10–14 pixels between them keeps wrapped labels clear of their headings on phones and desktops.
