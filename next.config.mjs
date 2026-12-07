
/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,

    // Generate static HTML website
    output: 'export',

    // Disable Next.js image optimization for static hosting
    images: {
        unoptimized: true,
    },
};

export default nextConfig;
