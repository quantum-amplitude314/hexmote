import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
import type { NextConfig } from "next";

const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
  {
    key: "Content-Security-Policy",
    value: "frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self'",
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
];

// Only `next dev` sets API_URL; the web Worker forwards `/api` and `/admin/*` in preview and production.
const { API_URL: devApiUrl } = process.env;

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // No "This is NOT the Next.js you know" block in AGENTS.md; `next dev` removes an existing one.
  agentRules: false,
  experimental: {
    // Security warnings only, in `next dev` and `next build`. Also writes a short block to AGENTS.md;
    // setting this to false removes the warnings and the block.
    agentUpgrade: "security",
    // Should be off by default; set explicitly because some tools, such as create-next-app, turn it on.
    agentFeedback: false,
  },
  headers: async () => [{ source: "/(.*)", headers: securityHeaders }],
  rewrites: async () =>
    devApiUrl
      ? [
          { source: "/api/:path*", destination: `${devApiUrl}/api/:path*` },
          { source: "/admin/:path+", destination: `${devApiUrl}/admin/:path+` },
        ]
      : [],
};

export default nextConfig;

initOpenNextCloudflareForDev();
