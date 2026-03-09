import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true, // Thêm dòng này
  images: {
    unoptimized: true,
  },
  reactCompiler: true,
};

export default nextConfig;
