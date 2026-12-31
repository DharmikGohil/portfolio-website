import { baseURL } from '@/app/resources'

export default function robots() {
    return {
        rules: [
            {
                userAgent: '*',
                allow: '/',
                // Crawlers need /_next/ (CSS, JS, images) to see the pages as people do.
                disallow: ['/api/'],
            },
        ],
        sitemap: `https://${baseURL}/sitemap.xml`,
    }
}