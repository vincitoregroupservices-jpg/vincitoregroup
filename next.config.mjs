/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [60, 75],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    minimumCacheTTL: 2678400,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/ttf5pq7w/**",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/dwriqxcdz/**",
      },
    ],
  },
};

export default nextConfig;
