/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'i0.wp.com' },
      { protocol: 'https', hostname: 'jessie.life' },
    ],
  },
  async redirects() {
    // Old WordPress URLs. None of these prefixes are current routes.
    // `/?p=` cannot be matched by a path redirect, so it is left alone.
    const wordpressSources = [
      '/feed',
      '/feed/:path*',
      '/comments/feed',
      '/category/:path*',
      '/tag/:path*',
      '/author/:path*',
      '/wp-admin',
      '/wp-admin/:path*',
      '/wp-login.php',
      '/wp-content/:path*',
    ];

    return [
      {
        source: '/terms',
        destination: '/disclaimer',
        permanent: true,
      },
      ...wordpressSources.map((source) => ({
        source,
        destination: '/',
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
