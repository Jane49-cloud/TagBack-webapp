# Codex Evidence Pack
Public scope: TagBack customer web frontend. The eight rows below describe the project's work in chronological order of intent. The workshop brief shared here named Understand and Automate. The middle labels describe the activities and can be mapped to the workshop’s official terminology.

| Stage | Decision or work | Inspect or reproduce |
|---|---|---|
| Understand | A finder needs a way to contact the owner without seeing personal contact details. | Inspect the finder form in app/t/[code]/page.tsx. |
| Define | One digital tag is free. Premium unlocks more. The owner supplies the item name and category. | Compare components/PricingPanel.tsx and components/dashboard/ActivateForm.tsx. |
| Design | The owner and finder have different tasks. The finder can send a short message without signing in. | Follow the two perspectives in /demo and compare the connected screens. |
| Build | The frontend creates a tag, renders a downloadable QR for the finder URL and displays messages. | Follow the dashboard through ActivateForm, QrDownload and MessagesPanel. |
| Debug | “Get started” originally sent signed-in users to login. Codex traced both hardcoded links and extracted an account-aware action. | Inspect components/GetStartedLink.tsx and its homepage and guide callers. |
| Evaluate | During development the owner tried a sample tag code and got an activation error. Adding more placeholder text still left the wrong task on screen. The product owner chose digital-only creation. | Inspect the current creation payload. It contains item details and no entered tag code. This observation came from development feedback, not a user study. |
| Release | The public frontend includes a self-contained recovery walkthrough and a separate connected flow. | Use the README startup instructions. A local build does not establish public deployment. |
| Automate | CI installs locked dependencies, lints, builds, typechecks and requests the production demo route. | See .github/workflows/web.yml. The smoke check covers rendering. The connected two-device procedure is in README.md. |

## Codex use and human decisions
The project owner chose the free allowance, digital-only model and private finder flow. Codex traced navigation, edited React components, and used compiler and lint output during implementation. The QR download component uses the qrcode package; the owner’s address and phone are unnecessary for scanning.

## Model and reasoning records
The exact selected model and reasoning setting for each historical change have not been independently verified. No per-stage effort or cost figures are claimed. Attach actual session exports or screenshots with secrets removed before reporting specific settings. For future sessions record the date, task, selected model, effort, reason for the selection, result and corresponding commit.

## Evidence still to collect
Add the public URL or release, the first successful CI run link, and a two-device recording with disposable data. Record any observed usability issues and resulting changes. Preserve genuine commit dates and author attribution.
