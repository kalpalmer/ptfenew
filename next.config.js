module.exports = {
  env: {
    API_URL: process.env.API_URL,
    API_URL_: process.env.API_URL_,
    DASHBOARD_URL: process.env.DASHBOARD_URL,
    WP_URL: process.env.WP_URL,
    GMAPS_API_KEY: process.env.GMAPS_API_KEY,
  },
  swcMinify: true,
  compress: false,
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    domains: [
      "project.gethome.id",
      "storage.googleapis.com",
      "asset-gethome.aether.id",
      "asset.gethome.id",
    ],
  },
};