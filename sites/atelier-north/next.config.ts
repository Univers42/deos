import type { NextConfig } from 'next';

// Static export: the site is plain files served by any static host (`bin/deos serve atelier-north`).
const config: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true }, // images are pre-optimised by `bin/deos images optimize` (AVIF + WebP srcsets)
  reactStrictMode: true,
  poweredByHeader: false,
};

export default config;
