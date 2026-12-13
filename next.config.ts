import createMDX from '@next/mdx';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Fully static portfolio: classic static generation keeps `dynamicParams = false` available
  // and avoids Cache Components' request-time rules (see ledger ruling, Task 1).
  cacheComponents: false,
  partialPrefetching: false,
  pageExtensions: ['ts', 'tsx', 'md', 'mdx'],
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
};

const withMDX = createMDX({});

export default withMDX(nextConfig);
