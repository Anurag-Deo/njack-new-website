const { PHASE_DEVELOPMENT_SERVER } = require('next/constants');

module.exports = (phase) => {
  const config = {
    reactStrictMode: true,
    trailingSlash: true,
    skipTrailingSlashRedirect: true,
    optimizeFonts: false,
    images: { unoptimized: true }
  };

  if (phase === PHASE_DEVELOPMENT_SERVER) {
    const backend = (process.env.API_UPSTREAM || 'http://127.0.0.1:4000').replace(/\/$/, '');
    config.rewrites = async () => [
      { source: '/api/:path*', destination: `${backend}/api/:path*` },
      { source: '/report/:id', destination: '/report?id=:id' },
      {
        source: '/:id([a-fA-F0-9]{32}|[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12})',
        destination: '/notion?id=:id'
      }
    ];
    config.redirects = async () => [
      { source: '/nsoc/games', destination: '/NSOC/Games/index.html', permanent: true }
    ];
  }

  return config;
};
