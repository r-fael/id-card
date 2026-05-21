import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        // Imagens do Prismic Media Library
        protocol: "https",
        hostname: "images.prismic.io",
        pathname: "/**",
      },
      {
        // CDN alternativo do Prismic
        protocol: "https",
        hostname: "*.cdn.prismic.io",
        pathname: "/**",
      },
      {
        // Prismic Imgix (processamento de imagem)
        protocol: "https",
        hostname: "*.imgix.net",
        pathname: "/**",
      },
    ],
  },

  // Headers de segurança (LGPD: evita frames de terceiros e sniffing)
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
