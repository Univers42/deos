import type { NextConfig } from 'next';

// Static export: the site is plain files served by any static host (`bin/deos serve riser`).
const config: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true }, // stills are pre-optimised by `bin/deos images optimize` (AVIF + WebP srcsets)
  reactStrictMode: true,
  poweredByHeader: false,
  // the repo root has its own lockfile; the app is this folder
  turbopack: { root: import.meta.dirname },
};

export default config;
