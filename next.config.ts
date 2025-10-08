// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   distDir: "out",
//   images: {
//     remotePatterns: [
//       {
//         protocol: "https",
//         hostname: "orize.s3.ap-south-1.amazonaws.com",
//         pathname: "**",
//       },
//     ],
//   },
// };

// export default nextConfig;

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  distDir: "out",
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**", // wildcard to allow all domains
        pathname: "**", // allow all paths
      },
    ],
  },
};

export default nextConfig;
