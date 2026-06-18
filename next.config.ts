import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Allows the bundled .svg placeholders to render through next/image.
    // Once you swap in real .jpg/.png photos you can safely remove this block.
    dangerouslyAllowSVG: true,
    contentDispositionType: "inline",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
