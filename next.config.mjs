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
        // Blog now mirrors Medium; keep the old post URLs working.
        const oldPosts = [
            ['youtube-vitess-scaling-mysql', 'how-youtube-scaled-mysql-beyond-its-limits-with-vitess'],
            ['cognis-chatbot-complete-guide', ''],
            ['system-design-principles', ''],
        ].flatMap(([from, to]) => [
            { source: `/blog/${from}`, destination: to ? `/blog/${to}` : '/blog', permanent: true },
            { source: `/:locale(en)/blog/${from}`, destination: to ? `/:locale/blog/${to}` : '/:locale/blog', permanent: true },
        ]);
        return [...legacy, ...about, ...oldPosts];
    },
    eslint: {
        ignoreDuringBuilds: true,
    },
};

export default withNextIntl(withMDX(nextConfig));