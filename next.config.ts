import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // WebP only: AVIF at default quality smooths away the small UI text in website mockups.
    formats: ["image/webp"],
    // 90 is used for work images (mockups, screenshots); 75 stays the default for everything else.
    qualities: [75, 90],
  },
};

export default nextConfig;
