/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  // short addresses, easy to pass on: www.grinsel.online/klangtest and /noiser
  async rewrites() {
    return [
      { source: '/klangtest/', destination: '/hearing/klangtest.html' },
      { source: '/noiser/', destination: '/hearing/noiser.html' },
    ]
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
