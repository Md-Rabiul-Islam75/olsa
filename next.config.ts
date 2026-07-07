import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Static site for now. Uncomment `output: "export"` when you want a fully
  // static HTML export (no Node server). Kept off so the dynamic phase — API
  // routes, auth, server components with data — can be added without a rewrite.
  // output: "export",
  images: {
    // Assets currently live in /public/assets. When the dynamic phase moves
    // media to a CDN / storage bucket, add its host here.
    remotePatterns: [],
  },
};

export default nextConfig;
