# Homuway · One scan closer to home

A luggage label can help a stranger return your bag, but writing a phone number on it exposes that number to everyone who passes by. Homuway puts a QR code on the label instead. A finder can send the owner a private message from their browser.

## Try it in one minute

Open **Homuway.html** in the release package or build it locally with Node 22.

```sh
npm ci
npm run demo:build
```

Open `out/Homuway.html` in a browser. Name the backpack, turn on Lost Mode, play the finder and send a sample message. Switch back to the owner, read the message and mark the bag recovered. Start again to reset. Everything runs in memory without a login, API, payment or network connection.

## Run the website

Run `npm run dev` and open [the walkthrough](http://localhost:3000/demo). Without a configured API the home page points to the demo. The demo simulates the exchange on one device. It does not issue a live tag, save a message or send an alert.

## Deploy on Vercel

Import the web repository as a Next.js project. Use its root directory or select `web` in a combined checkout. Keep Vercel system environment variables enabled. Production defaults to the proxy path `/api`, forwarding customer requests to `https://backend-kappa-seven-82.vercel.app`. The stable production hostname supplies finder QR links and sitemap URLs. Leave the frontend API and site URL variables unset for these defaults. Remove any localhost overrides from the Vercel dashboard.

Set the backend project's `PUBLIC_WEB_URL` and `CORS_ORIGINS` to the exact production website origin including HTTPS without a trailing slash. Preserve existing authorized admin origins in the comma-separated CORS list. Leave `COOKIE_DOMAIN` unset and redeploy the backend. Verify login and an actual QR scan before sharing the production URL.

Unconfigured previews use the interactive demo. To connect a separate preview API, set `NEXT_PUBLIC_API_URL=/api`, `HOMUWAY_API_ORIGIN` to that API's HTTPS origin, and `NEXT_PUBLIC_SITE_URL` to the approved preview origin in the preview environment. Allow that origin on the preview backend.

## Connected product

The account dashboard and live finder pages require the separately hosted API. Set `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_CONTACT_EMAIL` in a local environment file before building. Configure the exact frontend origin on the API. Use an HTTPS site reachable from both devices for QR scans. Leave `NEXT_PUBLIC_COMMERCE` unset for the submission.

1. Use a disposable account and create a tag named Blue backpack. Download the QR. Keep the account signed in.
2. Scan the code with another phone. Confirm there is no login prompt, owner phone number, email or advertising.
3. Add a fictional care note, turn on Lost Mode and rescan. Send “Your bag is at the station desk.”
4. Check the owner's inbox and unread badge. Mark the message read, then mark the tag recovered.
5. Rescan the same code. Confirm that the lost banner and care note are gone.

## Engineering checks

Run `npm test`, `npm run lint`, `npm run build`, `npm run typecheck`, `npm run demo:build`, `npx playwright install chromium` and `npm run demo:test`. The workflow also starts the production server and checks the demo route. It publishes the offline HTML and captures screenshots at four viewport widths.

The public project covers the customer frontend. Subscription billing and ads are deferred. The demo can be repeated without a paid account.

[Evidence pack](EVIDENCE.md) · [Contributor guide](AGENTS.md) · [Asset credits](ASSET-CREDITS.md)

### Android preview

Place the signed, device-tested Android 7+ preview at `public/downloads/homuway.apk` before building. Keep signing material outside the website. APK files are ignored by Git, so a Git-only deployment hides the download. For a direct deployment, run `npx vercel --prod` from this directory and select the existing web project. Check that `/downloads/homuway.apk` returns the APK and compare its SHA-256 digest with the local file before sharing. Repeat the upload for each deployment that should include the preview.
