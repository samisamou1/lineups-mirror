/** @type {import('next').NextConfig} */
const nextConfig = {
    typescript: {
        ignoreBuildErrors: true,
    },
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'media.valorant-api.com',
                port: '',
                pathname: '/**',
            },
        ],
    },
    env: {
        VALO_API_BASE: process.env.VALO_API_BASE,
        NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
    }
};

export default nextConfig;
