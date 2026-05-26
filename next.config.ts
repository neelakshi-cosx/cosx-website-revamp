import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Serve modern formats; Next negotiates the best for each browser.
    formats: ["image/avif", "image/webp"],
  },
  // Strip the X-Powered-By header (minor security/perf hygiene).
  poweredByHeader: false,
};

export default nextConfig;
