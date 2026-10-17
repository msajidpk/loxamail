import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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