/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Retired service pages: send old links and search results to the Engineering service.
  async redirects() {
    return [
      // One primary domain: www.uniaiverse.ai → uniaiverse.ai, same path and query, 301 (lib/site.ts).
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.uniaiverse.ai' }],
        destination: 'https://uniaiverse.ai/:path*',
        statusCode: 301,
      },
      ...['data-science', 'data-analytics', 'computer-vision', 'nlp'].map((slug) => ({
        source: `/services/${slug}`,
        destination: '/services#engineering',
        permanent: true,
      })),
      // Retired pages.
      { source: '/pricing', destination: '/#contact', permanent: true },
      { source: '/tools/readiness-audit', destination: '/tools', permanent: true },
      // Training moved to the Academy (old catalogue and course URLs).
      { source: '/services/training', destination: '/academy', permanent: true },
      { source: '/services/training/:slug', destination: '/academy/:slug', permanent: true },
    ]
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
}

module.exports = nextConfig

