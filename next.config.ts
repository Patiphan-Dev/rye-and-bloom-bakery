import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static site (cart, checkout and membership are client-side mocks),
  // deployed as plain assets on Cloudflare Workers — see wrangler.jsonc.
  output: "export",
  images: {
    // Static export has no image optimizer; Unsplash images are requested at
    // exact widths via ?w= and local /media files are pre-sized .webp.
    unoptimized: true,
  },
  trailingSlash: false,
};

export default nextConfig;
