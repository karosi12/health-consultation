import type { NextConfig } from "next";

/* Static export: use @clerk/clerk-react (not @clerk/nextjs ClerkProvider) to avoid server actions.
 * API: FastAPI. Local dev: set NEXT_PUBLIC_API_ORIGIN=http://127.0.0.1:8000 in .env.local */

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
