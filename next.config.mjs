/** @type {import('next').NextConfig} */
const basePath = process.env.PAGES_BASE_PATH ?? "/alexander-arslan-portfolio";
const siteUrl = process.env.PAGES_SITE_URL ?? "https://alexarslan.github.io/alexander-arslan-portfolio";

const nextConfig = {
  output: "export",
  basePath,
  assetPrefix: basePath ? `${basePath}/` : undefined,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_SITE_URL: siteUrl,
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
