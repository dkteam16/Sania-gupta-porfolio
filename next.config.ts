import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  redirects() {
    return [
      {
        source: "/Polished%20Corporate%20Portrait%20with%20Soft%20Bokeh.png",
        destination: "/sania-gupta-cro-strategist.png",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
