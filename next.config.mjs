import { shortLinks } from './short-links.mjs';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  redirects: async () => shortLinks('aurionfuture.com'),
  // Finished posts for our own channels. AION fetches them here, search engines have no business there
  headers: async () => [{ source: '/social/:file*', headers: [{ key: 'X-Robots-Tag', value: 'noindex' }] }]
};

export default nextConfig;
