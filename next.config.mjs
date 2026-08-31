/** @type {import('next').NextConfig} */
const nextConfig = {
  // Hide the on-screen Next.js dev tools indicator (compile/runtime errors still surface).
  devIndicators: false,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "cdn.dummyjson.com" },
    ],
  },
};

export default nextConfig;
