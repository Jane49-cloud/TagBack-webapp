import { statSync } from 'node:fs';
import { PHASE_DEVELOPMENT_SERVER } from 'next/constants.js';

// Compute this at build time so deployments without the binary have no dead link.
const apk = statSync('public/downloads/homuway.apk', { throwIfNoEntry: false });
const production = process.env.VERCEL_ENV === 'production';
const apiUrl = process.env.NEXT_PUBLIC_API_URL?.trim().replace(/\/+$/, '') ||
  (production ? '/api' : '');
const apiOrigin = process.env.HOMUWAY_API_ORIGIN?.trim() ||
  'https://backend-kappa-seven-82.vercel.app';
const host = (production && process.env.VERCEL_PROJECT_PRODUCTION_URL) || process.env.VERCEL_URL;
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, '') ||
  (host ? 'https://' + host : 'http://localhost:3000');

if (production && (!siteUrl.startsWith('https://') || new URL(siteUrl).origin !== siteUrl)) {
  throw new Error('Set NEXT_PUBLIC_SITE_URL to the HTTPS origin of the frontend.');
}

/** @type {import('next').NextConfig} */
const nextConfig = (phase) => ({
  // Keep dev output separate so a production build cannot invalidate a running dev server.
  distDir: phase === PHASE_DEVELOPMENT_SERVER ? '.next-dev' : '.next',
  // Use the same resolved values in client code, redirects and static QR metadata.
  env: {
    NEXT_PUBLIC_API_URL: apiUrl, NEXT_PUBLIC_SITE_URL: siteUrl,
    HOMUWAY_APK_MB: apk?.isFile() && apk.size ? String(Math.ceil(apk.size / 1_000_000)) : '',
  },
  reactStrictMode: true,
  poweredByHeader: false,
  async rewrites() {
    if (apiUrl !== '/api') return [];
    const upstream = new URL(apiOrigin);
    if (upstream.protocol !== 'https:' || upstream.username || upstream.password ||
        upstream.pathname !== '/' || upstream.search || upstream.hash ||
        upstream.origin === siteUrl) {
      throw new Error('HOMUWAY_API_ORIGIN must be the separate HTTPS API origin');
    }
    return ['auth', 'tags', 'public'].map(prefix => ({
      source: '/api/' + prefix + '/:path*',
      destination: upstream.origin + '/' + prefix + '/:path*',
    }));
  },
  async redirects() {
    if (apiUrl) return [];
    return ['/dashboard', '/account', '/login', '/forgot-password', '/reset-password'].map(source => ({
      source, destination: '/demo', permanent: false,
    }));
  },
  async headers() {
    return [
      {
        source: '/downloads/homuway.apk',
        headers: [
          { key: 'Content-Type', value: 'application/vnd.android.package-archive' },
          { key: 'Content-Disposition', value: 'attachment; filename="Homuway.apk"' },
          { key: 'Cache-Control', value: 'public, max-age=0, must-revalidate' },
        ],
      },
      {
        source: '/t/:code',
        headers: [
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
        ],
      },
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
});

export default nextConfig;
