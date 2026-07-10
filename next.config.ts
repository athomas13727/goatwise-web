import type { NextConfig } from "next";

/** Set GITHUB_PAGES=true for GitHub Pages (base path /goatwise-web). */
const isGitHubPages = process.env.GITHUB_PAGES === "true";
const repoName = "goatwise-web";

const nextConfig: NextConfig = {
  // Fully static so we can host on GitHub Pages without a server
  output: "export",
  trailingSlash: true,
  basePath: isGitHubPages ? `/${repoName}` : "",
  assetPrefix: isGitHubPages ? `/${repoName}/` : undefined,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
