import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./i18n/request.ts');

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // The plan PDF lives in public/, outside the locale prefix.
      {
        source: "/:locale(en|sw|fr|ar|pt)/resources/the-bridge-plan.pdf",
        destination: "/resources/the-bridge-plan.pdf",
        permanent: true,
      },
    ];
  },
};

export default withNextIntl(nextConfig);
