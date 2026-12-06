# TagBack
A finder should be able to return a backpack without seeing the owner's email or phone number. TagBack gives the owner a downloadable QR tag and the finder a private message form. Free accounts can create one active tag. Premium allows more.

## Run the public frontend
Use Node 22 and run these commands from the repository root.

```sh
npm ci
npm run dev
```

Open [the recovery walkthrough](http://localhost:3000/demo). Name a belonging, preview the finder’s scan, send a sample message, and read it as the owner. This standalone demo simulates both roles in browser memory. It requires no credentials.

## Try the connected product
The dashboard, authentication, billing and real finder messages require a separately hosted TagBack API. Set NEXT_PUBLIC_API_URL and NEXT_PUBLIC_SITE_URL in .env.local before building. Use the exact frontend origin in the API's CORS configuration. Set the public site URL to an HTTPS address accessible from both phones.

1. Sign in on the owner’s device. Create a digital tag called Blue backpack and download its QR.
2. Scan the displayed or printed QR with a second phone. The finder page opens without an account. Check that it shows no owner email or phone.
3. Send “I found your bag at reception.” Refresh the owner's dashboard and check the inbox and unread count.
4. Mark the message read. Enable lost mode, rescan and check that saved care notes appear only while the tag is lost.

## Review the build
Run `npm run lint`, `npm run build` and `npm run typecheck`. GitHub Actions runs these checks and smoke checks the built demo on pushes and pull requests. For hosting, use this folder as the Next.js project root. The standalone demo works without an API deployment.

[Codex Evidence Pack](EVIDENCE.md) · [Contributor instructions](AGENTS.md)
