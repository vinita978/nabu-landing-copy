/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  // Enable React strict mode
  reactStrictMode: true,
  
  // Configure image domains if you're using next/image
  images: {
    domains: [],
  },
  
  // App directory is now stable in Next.js 13+, no need for experimental flag
  
  // API routes proxy (equivalent to your Vite proxy)
  async rewrites() {
    return [
      {
        source: '/api/rewards',
        destination: '/api/rewards',
      },
      {
        source: '/api/vouchers',
        destination: '/api/vouchers',
      },
    ];
  },

  // Essential security headers only
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
