import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // Emit /page/index.html instead of /page.html so Apache (cPanel) serves
  // every route natively without rewrite rules.
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
