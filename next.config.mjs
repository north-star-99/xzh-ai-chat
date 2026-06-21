/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  devIndicators: false,
  // 完全禁用 Next.js 开发调试工具栏
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
