import type { NextConfig } from "next";
import { basePath } from "./lib/paths";

const config: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  basePath,
  assetPrefix: basePath,
  devIndicators: false,
  reactStrictMode: true,
  poweredByHeader: false,
};
export default config;
