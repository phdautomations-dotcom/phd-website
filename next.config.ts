import type { NextConfig } from "next";

// The ERP app (Vite/React SPA) is a separate Vercel project. These rewrites
// proxy its routes through this domain so the marketing site and the app
// share one origin: "/" and other marketing pages are served by this
// Next.js app, everything below is transparently forwarded to the ERP app.
const ERP_APP_URL = "https://erp-sooty-nine.vercel.app";

const nextConfig: NextConfig = {
  async headers() {
    return ["/admin/:path*", "/engineer/:path*", "/auth/:path*", "/verify/:path*", "/api/:path*"].map(source => ({
      source,
      headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
    }));
  },
  async rewrites() {
    return [
      { source: "/admin/:path*", destination: `${ERP_APP_URL}/admin/:path*` },
      { source: "/engineer/:path*", destination: `${ERP_APP_URL}/engineer/:path*` },
      { source: "/auth/:path*", destination: `${ERP_APP_URL}/auth/:path*` },
      { source: "/verify/:path*", destination: `${ERP_APP_URL}/verify/:path*` },
      { source: "/assets/:path*", destination: `${ERP_APP_URL}/assets/:path*` },
      { source: "/api/:path*", destination: `${ERP_APP_URL}/api/:path*` },
    ];
  },
};

export default nextConfig;
