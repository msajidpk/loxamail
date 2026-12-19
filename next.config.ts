import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // cPanel's Node environment has a low process limit. Avoid spawning the
  // webpack build worker and TypeScript CLI during production builds.
  experimental: {
    webpackBuildWorker: false,
    cpus: 1,
    workerThreads: false,
    staticGenerationMaxConcurrency: 1,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  async rewrites() {
    return [
      { source: "/microsoft-365", destination: "/services/microsoft-365" },
      { source: "/migration", destination: "/services/migration" },
      { source: "/security", destination: "/services/security" },
      { source: "/support", destination: "/services/support" },
    ];
  },
};

export default nextConfig;