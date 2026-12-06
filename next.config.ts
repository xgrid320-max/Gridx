import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // React 19's StrictMode double-mounts every component once in dev to
  // surface side-effect bugs. @react-three/drei's <Html> portals don't
  // tolerate that cleanly yet ("Attempted to synchronously unmount a root
  // while React was already rendering" / removeChild errors) — off until
  // that's fixed upstream.
  reactStrictMode: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
