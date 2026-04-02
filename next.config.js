/** @type {import('next').NextConfig} */
const nextConfig = {
  // basePath: '/Vida',
  reactStrictMode: true,
  swcMinify: true,
  typescript: {
    tsconfigPath: './tsconfig.json', ignoreBuildErrors: true,
  },
  eslint: {
    dirs: ['src'], ignoreDuringBuilds: true,
  },
  webpack: (config) => {
    return config;
  },
};

module.exports = nextConfig;
