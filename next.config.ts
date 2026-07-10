import type { NextConfig } from "next";

/** Set GITHUB_PAGES=true for GitHub Pages (base path /goatwise-web). */
const isGitHubPages = process.env.GITHUB_PAGES === "true";
const repoName = "goatwise-web";
const basePath = isGitHubPages ? `/${repoName}` : "";

const nextConfig: NextConfig = {
  // Fully static so we can host on GitHub Pages without a server
  output: "export",
  trailingSlash: true,
  basePath,
  assetPrefix: isGitHubPages ? `${basePath}/` : undefined,
  images: {
    unoptimized: true,
  },
  // Exposed to client so public/ asset URLs include the base path
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;
