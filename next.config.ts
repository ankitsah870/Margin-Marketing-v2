import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // A lockfile higher up the folder tree would otherwise be picked as the workspace root.
  outputFileTracingRoot: path.join(__dirname),
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
  // V2 used to live under /v2 of the first site; links shared from that time still land on the right page.
  async redirects() {
    return [
      { source: "/review", destination: "/pricing", permanent: true },
      { source: "/early-access", destination: "/pricing", permanent: false },
      { source: "/waitlist", destination: "/pricing", permanent: false },
      { source: "/v2", destination: "/", permanent: true },
      { source: "/v2/:path*", destination: "/:path*", permanent: true },
    ];
  },
};

export default nextConfig;
