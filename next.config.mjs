/** @type {import('next').NextConfig} */
const nextConfig = {
    allowedDevOrigins: ['10.72.162.14', '10.13.1.58', 'localhost'],
    images: {
        unoptimized: true,
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'images.unsplash.com'
            }
        ]
    }
};

export default nextConfig;