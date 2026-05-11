import type { NextConfig } from "next";

const nextConfig: NextConfig = {

  async redirects() {
return [
{
source: '/old-route',
destination: '/new-route',
permanent: true, // Use true for 308 (Permanent), false for 307 (Temporary)
},
];
}





  /* config options here */
};

export default nextConfig;
