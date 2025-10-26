import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  async redirects() {
    return [
      // Redirect old /auction/ paths to new /auctions/live-auctions/ paths
      {
        source: '/auction/:id',
        destination: '/auctions/live-auctions/:id',
        permanent: true,
      },
      {
        source: '/auction/completed/:id',
        destination: '/auctions/completed/:id',
        permanent: true,
      },
      {
        source: '/auction/pending/:id',
        destination: '/auctions/pending/:id',
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      { source: '/seller/:path*', destination: '/seller/:path*' },
      { source: '/admin/:path*', destination: '/admin/:path*' },
      { source: '/:path*', destination: '/buyer/:path*' },
    ];
  },
  reactStrictMode: false,
  images: {
    unoptimized: true,
  },
  eslint: {
    dirs: ['src/app', 'src/components', 'src/config', 'src/lib'],
    ignoreDuringBuilds: false,
  },
  modularizeImports: {
    '@ant-design/icons': {
      transform: '@ant-design/icons/lib/icons/{{member}}',
      preventFullImport: true,
    },
    antd: {
      transform: 'antd/lib/{{ kebabCase member }}',
      preventFullImport: true,
    },
    lodash: {
      transform: 'lodash/{{member}}',
      preventFullImport: true,
    },
  },
  compress: true,
  poweredByHeader: false,
};

export default nextConfig;
