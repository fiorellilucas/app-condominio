import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Libera abrir o servidor de dev pelo celular (rede local e Tailscale)
  allowedDevOrigins: ["192.168.0.7", "100.81.210.92"],
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
