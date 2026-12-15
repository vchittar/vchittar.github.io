/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Static export for GitHub Pages (writes to ./out)
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
