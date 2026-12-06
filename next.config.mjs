/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  images: { unoptimized: true },
  reactStrictMode: true,
  allowedDevOrigins: ["192.168.0.0/16", "10.0.0.0/8"],
};

export default nextConfig;
