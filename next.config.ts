import { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  
  experimental: {
    
  },
  images: {
    domains: [
      "images.unsplash.com",
      "images.pexels.com",
      "images.unsplashusercontent.com"
    ]
  }
};

export default nextConfig;
