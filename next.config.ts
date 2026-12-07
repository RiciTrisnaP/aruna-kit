import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // certificate PDFs are uploaded to a server action on /verifikasi (default limit is 1 MB)
  experimental: { serverActions: { bodySizeLimit: "5mb" } },
};

export default nextConfig;
