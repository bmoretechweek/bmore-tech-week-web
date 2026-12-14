import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/events", destination: "/schedule", permanent: true },
      { source: "/summit", destination: "/", permanent: true },
      { source: "/build-summit", destination: "/", permanent: true },
      { source: "/bmore-build-summit", destination: "/", permanent: true },
      { source: "/build", destination: "/", permanent: false },
      { source: "/speak", destination: "/", permanent: false },
      { source: "/speakers", destination: "/", permanent: false },
      { source: "/apply/speak", destination: "/", permanent: false },
      { source: "/apply/partner", destination: "/corporate", permanent: false },
      { source: "/apply/sponsor", destination: "/corporate", permanent: true },
      { source: "/sponsor", destination: "/corporate", permanent: true },
      { source: "/sponsor/community", destination: "/corporate", permanent: true },
      { source: "/sponsor/corporate", destination: "/corporate", permanent: true },
      { source: "/apply/ambassador", destination: "/get-involved", permanent: false },
      { source: "/ambassador", destination: "/get-involved", permanent: false },
      { source: "/ambassadors", destination: "/get-involved", permanent: false },
      { source: "/the-week", destination: "/", permanent: true },
      { source: "/about", destination: "/", permanent: true },
      { source: "/volunteer", destination: "/", permanent: true },
      { source: "/expo", destination: "/corporate", permanent: false },
      { source: "/partners", destination: "/corporate", permanent: false },
      { source: "/partner", destination: "/corporate", permanent: false },
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=31536000; includeSubDomains; preload',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
