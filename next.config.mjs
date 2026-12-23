import { PHASE_DEVELOPMENT_SERVER } from 'next/constants.js';

/** @type {import('next').NextConfig} */
const nextConfig = (phase) => ({
  // Keep dev output separate so a production build cannot invalidate a running dev server.
  distDir: phase === PHASE_DEVELOPMENT_SERVER ? '.next-dev' : '.next',
  reactStrictMode: true,
  poweredByHeader: false,
  async rewrites() {
    if (process.env.NEXT_PUBLIC_API_URL?.trim() !== '/api') return [];
    const upstream = new URL(process.env.HOMUWAY_API_ORIGIN || '');
    if (upstream.protocol !== 'https:' || upstream.username || upstream.password ||
        upstream.pathname !== '/' || upstream.search || upstream.hash ||
        upstream.origin === process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, '')) {
      throw new Error('HOMUWAY_API_ORIGIN must be the separate HTTPS API origin');
    }
    return ['auth', 'tags', 'public'].map(prefix => ({
      source: '/api/' + prefix + '/:path*',
      destination: upstream.origin + '/' + prefix + '/:path*',
    }));
  },
  async redirects() {
    if (process.env.NEXT_PUBLIC_API_URL?.trim()) return [];
    return ['/dashboard', '/account', '/login', '/forgot-password', '/reset-password'].map(source => ({
      source, destination: '/demo', permanent: false,
    }));
  },
  async headers() {
    return [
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
