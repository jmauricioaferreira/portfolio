const createNextIntlPlugin = require("next-intl/plugin");

const withNextIntl = createNextIntlPlugin();

const nextConfig = {
  async redirects() {
    return [
      {
        source: "/versao-antiga",
        destination: "/versao-antiga/pt",
        permanent: false,
      },
    ];
  },
};

module.exports = withNextIntl(nextConfig);
