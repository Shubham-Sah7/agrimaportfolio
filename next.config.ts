import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.prismic.io",
        pathname: "/studio-karo/**",
      },
      {
        protocol: "https",
        hostname: "studio-karo.cdn.prismic.io",
        pathname: "/studio-karo/**",
      },
      {
        protocol: "https",
        hostname: "cdn.shopify.com",
        pathname: "/s/files/**",
      },
      {
        protocol: "https",
        hostname: "www.karocrafts.com",
        pathname: "/**",
      },
    ],
  },
  async rewrites() {
    return [
      {
        source: "/fonts/:path*",
        destination: "https://www.karocrafts.com/fonts/:path*",
      },
      {
        source: "/img/:path*",
        destination: "https://www.karocrafts.com/img/:path*",
      },
      {
        source: "/video/:path*",
        destination: "https://www.karocrafts.com/video/:path*",
      },
    ];
  },
};

export default nextConfig;
