import type { NextConfig } from "next";

// Instructions sent to the browser with every page.
const securityHeaders = [
  // No website can show EthiChat inside a frame, so nobody can put a fake
  // page over it and trick people into clicking.
  { key: "X-Frame-Options", value: "DENY" },
  // Browsers must trust the file type we send, not guess it.
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Other websites see only EthiChat's address, not the exact page.
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
];

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  headers() {
    // "/:path*" matches every address, including the start page.
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
