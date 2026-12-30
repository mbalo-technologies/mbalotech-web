import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  // The end-to-end suite builds a second copy of the site beside the main one.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  // Next.js edits the tsconfig it builds with, so those builds get their own.
  typescript: {
    tsconfigPath: process.env.NEXT_DIST_DIR ? "tsconfig.e2e.json" : "tsconfig.json",
  },
  poweredByHeader: false,
  // MDX is read from disk, so it must ship with the server bundle for hourly revalidation.
  outputFileTracingIncludes: {
    "/*": ["./src/content/**/*", "./src/assets/fonts/*.woff"],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
