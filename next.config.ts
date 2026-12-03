import type { NextConfig } from "next";
const config: NextConfig = {
  devIndicators: false,
  async redirects() {
    return [
      {
        source: "/san-pham/presmile-toothpaste-dispenser",
        destination: "/san-pham/ihave-compact",
        permanent: true,
      },
      { source: "/ve-presmile", destination: "/ve-ihave", permanent: true },
    ];
  },
};
export default config;
