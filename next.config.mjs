/** @type {import('next').NextConfig} */

const BACKEND_URL = process.env.BACKEND_URL || 'http://127.0.0.1:8000';

const nextConfig = {
  /* config options here */
  skipTrailingSlashRedirect: true,
  reactCompiler: true,

  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },

  async rewrites() {
    return [
      { source: '/api/:path*/', destination: `${BACKEND_URL}/api/:path*/` },
      { source: '/api/:path*', destination: `${BACKEND_URL}/api/:path*/` },
    ];
  },
};

export default nextConfig;
