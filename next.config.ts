import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{
      source: "/:path*",
      has: [{ type: "host", value: "hemant-polineni[.]vercel[.]app" }],
      destination: "https://hemanth-polineni.vercel.app/:path*",
      permanent: true,
    }];
  },
};

export default nextConfig;
