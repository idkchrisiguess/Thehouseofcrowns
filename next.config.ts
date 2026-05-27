import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  // Parent ~/package-lock.json makes Turbopack pick the wrong root, which
  // breaks app dir resolution and causes HMR panic/reload loops in dev.
  turbopack: {
    root: path.join(__dirname),
  },
};

export default nextConfig;
