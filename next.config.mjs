import mdx from '@next/mdx';
import createNextIntlPlugin from 'next-intl/plugin';

const withMDX = mdx({
    extension: /\.mdx?$/,
    options: { },
});

const withNextIntl = createNextIntlPlugin();

/** @type {import('next').NextConfig} */
const nextConfig = {
    pageExtensions: ['ts', 'tsx', 'md', 'mdx'],
    images: {
        formats: ['image/avif', 'image/webp'],
        minimumCacheTTL: 31536000,
    },
    compress: true,
    poweredByHeader: false,
    async redirects() {
        // Send the legacy .in domain (apex + www) to https://www.dharmikgohil.com, keeping path and query.
        const legacy = ['dharmikgohil.in', 'www.dharmikgohil.in'].map((host) => ({
            source: '/:path*',
            has: [{ type: 'host', value: host }],
            destination: 'https://www.dharmikgohil.com/:path*',
            permanent: true,
        }));
        // The about page is now part of the home page.
        const about = [
            { source: '/about', destination: '/', permanent: true },
            { source: '/:locale(en)/about', destination: '/:locale', permanent: true },
        ];
        return [...legacy, ...about];
    },
    eslint: {
        ignoreDuringBuilds: true,
    },
};

export default withNextIntl(withMDX(nextConfig));