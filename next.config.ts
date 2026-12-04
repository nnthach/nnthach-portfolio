import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const nextConfig: NextConfig = {
  // the Portfolio tab was renamed to Projects; keep old shared links working
  redirects() {
    return [
      { source: '/portfolio', destination: '/projects', permanent: true },
      { source: '/vi/portfolio', destination: '/vi/projects', permanent: true },
      { source: '/portfolio/:path*', destination: '/projects/:path*', permanent: true },
      { source: '/vi/portfolio/:path*', destination: '/vi/projects/:path*', permanent: true },
      // the old Vercel host moves to the custom domain; only that exact host matches, so no loop
      { source: '/:path*', has: [{ type: 'host', value: 'nnthach-portfolio.vercel.app' }], destination: 'https://nnthach.id.vn/:path*', permanent: true },
    ];
  },
  turbopack: {
    rules: {
      '*.css': { loaders: ['@tailwindcss/turbopack'], as: '*.css' },
    },
  },
};

export default createNextIntlPlugin('./i18n/request.ts')(nextConfig);
