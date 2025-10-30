import type { NextConfig } from 'next';
import createMDX from '@next/mdx';
import bundleAnalyzer from '@next/bundle-analyzer';

const nextConfig: NextConfig = {
  reactCompiler: true,
  experimental: {
    optimizePackageImports: ['lucide-react', 'motion/react'],
  },

  // Configure `pageExtensions` to include MDX files
  pageExtensions: ['js', 'jsx', 'md', 'mdx', 'ts', 'tsx'],
  typedRoutes: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'nrpcapitals.com',
      },
    ],
  },
  output: 'standalone',
};
const withMDX = createMDX({
  // Add markdown plugins here, as desired
});

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
});

// export default withBundleAnalyzer(nextConfig);
export default withBundleAnalyzer(withMDX(nextConfig));
