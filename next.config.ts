import { fileURLToPath } from 'node:url';
import type { NextConfig } from 'next';

/**
 * Static-first configuration.
 * `output: 'export'` removes the Node.js server: the build produces plain
 * HTML/CSS files in `out/`, deployable on any static host.
 */
// GitHub Pages project sites are served from /<repo-name>; root domains keep it empty.
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? '').replace(/\/$/, '');

const nextConfig: NextConfig = {
  basePath,
  // Pin the resolver root to this project (a parent directory also has a lockfile).
  turbopack: { root: fileURLToPath(new URL('.', import.meta.url)) },
  output: 'export',
  trailingSlash: true,
  poweredByHeader: false,
  reactStrictMode: true,
  compress: true,
};

export default nextConfig;
