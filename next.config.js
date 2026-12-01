/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  // short address for the sound test, easy to pass on: www.grinsel.online/klangtest
  async rewrites() {
    return [{ source: '/klangtest/', destination: '/hearing/klangtest.html' }]
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
}

module.exports = nextConfig
