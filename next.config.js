/** @type {import('next').NextConfig} */

// Set by the deploy workflow for project pages (github.io/repo-name).
// Empty locally and for user/org pages or a custom domain.
const basePath = process.env.NEXT_BASE_PATH || "";

const nextConfig = {
  output: "export",
  reactStrictMode: true,
  trailingSlash: true,
  images: { unoptimized: true },
  basePath,
  assetPrefix: basePath ? `${basePath}/` : undefined,
};

module.exports = nextConfig;
