/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath: '/Vida',
  reactStrictMode: true,
  swcMinify: true,
  typescript: {
    tsconfigPath: './tsconfig.json',
  },
  eslint: {
    dirs: ['src'],
  },
  webpack: (config) => {
    return config;
  },
};

module.exports = nextConfig;
