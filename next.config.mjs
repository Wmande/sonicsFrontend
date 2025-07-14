/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [
      "firebasestorage.googleapis.com",
      "storage.googleapis.com", // <-- Add this
      "render.com",
    ],
  },
};

export default nextConfig;
