import type { NextConfig } from "next";
import { redirects } from "./src/data/site";

const config: NextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [...redirects];
  },
};

export default config;
