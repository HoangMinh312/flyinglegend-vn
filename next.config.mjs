/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: process.env.NODE_ENV === 'development',
    remotePatterns: [
      {
        protocol: "http",
        hostname: "127.0.0.1",
        port: "54321",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "wgwhboqbmsbaltmdnhnq.supabase.co",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
