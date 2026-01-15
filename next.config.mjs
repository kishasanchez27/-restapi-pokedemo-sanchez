/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'raw.githubusercontent.com',
        pathname: '/PokeAPI/sprites/**',
      },
    ],
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  // Disable CSS optimization to debug
  experimental: {
    optimizeCss: false,
  },
};

export default nextConfig;