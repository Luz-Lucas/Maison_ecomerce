import type { NextConfig } from "next";

// No GitHub Pages o site é estático e fica em /<repo>. O workflow de deploy
// define NEXT_PUBLIC_BASE_PATH e PAGES_EXPORT; na Vercel e no `next dev` nada muda.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const isPagesExport = process.env.PAGES_EXPORT === "1";

const nextConfig: NextConfig = {
  ...(isPagesExport && {
    output: "export",
    trailingSlash: true,
  }),
  basePath,
  assetPrefix: basePath || undefined,
  images: {
    unoptimized: isPagesExport,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
