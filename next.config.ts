import { withPayload } from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      { source: "/microsoft-365", destination: "/services/microsoft-365" },
      { source: "/business-email", destination: "/services/business-email" },
      { source: "/migration", destination: "/services/migration" },
      { source: "/security", destination: "/services/security" },
      { source: "/support", destination: "/services/support" },
    ];
  },
};

export default withPayload(nextConfig);