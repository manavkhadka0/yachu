import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/:path*", has: [{ type: "host", value: "yachu.vercel.app" }], destination: "https://www.yachunepal.com/:path*", statusCode: 301 },
      { source: "/:path*", has: [{ type: "host", value: "yachunepal.com" }], destination: "https://www.yachunepal.com/:path*", statusCode: 301 },
      { source: "/blog/benifits-of-using-yachu-hair-oil", destination: "/blog/benefits-ofyachu-hair-oil", statusCode: 301 },
      ...Object.entries({ "1": "hairfall-case-250-ml", "2": "dandruff-case-250-ml", "3": "baldness-case-250-ml", "4": "sachet-oil-90-ml", "5": "yachu-shampoo-300-ml" }).map(([id, slug]) => ({ source: `/products/${id}`, destination: `/products/${slug}`, statusCode: 301 })),
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "yachu.baliyoventures.com",
        port: "",
      },
      {
        protocol: "http",
        hostname: "yachu.baliyoventures.com",
        port: "",
      },
      // images.unsplash.com"
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        port: "",
      },
      {
        protocol: "http",
        hostname: "supervisor-acceptable-palmer-snow.trycloudflare.com",
        port: "",
      },
      {
        protocol: "https",
        hostname: "supervisor-acceptable-palmer-snow.trycloudflare.com",
        port: "",
      },
    ],
  },
  // PostHog reverse proxy configuration
  async rewrites() {
    return [
      {
        source: "/ingest/static/:path*",
        destination: "https://us-assets.i.posthog.com/static/:path*",
      },
      {
        source: "/ingest/:path*",
        destination: "https://us.i.posthog.com/:path*",
      },
    ];
  },
  // This is required to support PostHog trailing slash API requests
  skipTrailingSlashRedirect: true,
};

export default nextConfig;
