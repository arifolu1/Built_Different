/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    // This tells Next.js: don't fail the production build because of ESLint errors
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
