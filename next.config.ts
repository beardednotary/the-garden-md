import type { NextConfig } from "next";
import { mergedPages } from "./lib/mergedPages";

const nextConfig: NextConfig = {
  outputFileTracingRoot: process.cwd(),
  async redirects() {
    return Object.entries(mergedPages).map(([source, destination]) => ({ source, destination, permanent: true }));
  }
};

export default nextConfig;
