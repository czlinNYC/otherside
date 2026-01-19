import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    serverExternalPackages: ['knex'],
    // experimental: {
    //     serverComponentsExternalPackages: ['knex'],
    // },
};

export default nextConfig;
