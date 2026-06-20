import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Internal "just-in-time" packages ship TypeScript source; Next must transpile them.
  transpilePackages: [
    '@candidate-edge/ui',
    '@candidate-edge/tokens',
    '@candidate-edge/types',
    '@candidate-edge/config',
  ],
  // Lint + typecheck run as dedicated Turborepo tasks, not during `next build`.
  eslint: { ignoreDuringBuilds: true },
};

export default nextConfig;
