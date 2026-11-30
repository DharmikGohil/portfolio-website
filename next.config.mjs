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
        // Send the legacy .in domain (apex + www) to the new .com, keeping path and query.
        return ['dharmikgohil.in', 'www.dharmikgohil.in', 'www.dharmikgohil.com'].map((host) => ({
            source: '/:path*',
            has: [{ type: 'host', value: host }],
            destination: 'https://dharmikgohil.com/:path*',
            permanent: true,
        }));
    },
    eslint: {
        ignoreDuringBuilds: true,
    },
};

export default withNextIntl(withMDX(nextConfig));