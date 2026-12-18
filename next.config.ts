import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,

  // Substitua pelo nome do repositório no GitHub.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",

  images: {
    unoptimized: true,
  },
};

export default withNextIntl(nextConfig);