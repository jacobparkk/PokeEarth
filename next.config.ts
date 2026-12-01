import type { NextConfig } from "next";

// Set by the GitHub Pages workflow (e.g. "/PokeEarth"). Empty for local dev and other hosts.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const staticExport = process.env.STATIC_EXPORT === "true";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // three.js ships modern ESM; transpiling keeps older browsers + Turbopack happy.
  transpilePackages: ["three"],
  ...(staticExport
    ? {
        // Static HTML export for GitHub Pages. Custom headers are not available there.
        output: "export",
        basePath,
        images: { unoptimized: true },
        trailingSlash: true,
      }
    : {
        async headers() {
          return [
            {
              // Long-lived caching for heavy static assets (music, ambience, .glb models).
              source: "/:dir(audio|models)/:path*",
              headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
            },
          ];
        },
      }),
};

export default nextConfig;
