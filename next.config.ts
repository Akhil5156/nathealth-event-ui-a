import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" }]
  },
  // The landing page (app/vnext) is served at / (app/page.tsx); /vnext forwards there so there is one address. The previous landing page
  // (app/v8) is still reachable at /v8. Inner pages are still /v7/*. Temporary redirect, so the paths can still change.
  redirects: async () => [
    { source: "/vnext", destination: "/", permanent: false }
  ],
  headers: async () => [
    {
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" }
      ]
    }
  ]
};

export default nextConfig;
