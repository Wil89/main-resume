import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // The old CV was linked from past applications; send it to the current one.
      {
        source: "/Wilber_Ulloa_CV.pdf",
        destination: "/Wilber_Ulloa_Jorge_CV_EN.pdf",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
