import type { NextConfig } from "next";

const preview = process.env.STATIC_PREVIEW === "1";
const config: NextConfig = {
  ...(preview ? { output: "export" as const } : {}),
  env: { NEXT_PUBLIC_STATIC_PREVIEW: preview ? "1" : "0" },
  images: { unoptimized: true },
  trailingSlash: true,
  poweredByHeader: false,
  devIndicators: false,
  experimental: { cpus: 3 },
};
export default config;
