import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // ImgBB resolves via NAT64 on some networks; Next's optimizer blocks those IPs.
    // Load images directly in the browser instead.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.ibb.co",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
