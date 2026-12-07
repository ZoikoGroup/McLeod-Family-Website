import type { NextConfig } from "next";

// The rewrites and redirects that used to live here (including "/" -> "/home")
// are now handled by the web server (Caddy), because static export does not
// support Next.js rewrites() or redirects(). See the Caddyfile block for
// mcleodfamilyoffice.com.

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  experimental: {
    workerThreads: false,
    cpus: 1,
  },
};

export default nextConfig;
