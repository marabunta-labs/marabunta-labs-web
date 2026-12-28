import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Llavero does not currently have a project page.
  redirects: async () => [
    { source: "/projects/llavero", destination: "https://llavero-two.vercel.app", permanent: false },
  ],
  headers: async () => [
    {
      source: "/(.*)",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      ],
    },
  ],
};

export default nextConfig;
