/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: "/technologies/:path*", destination: "/work", permanent: true },
    ];
  },
};
export default nextConfig;
