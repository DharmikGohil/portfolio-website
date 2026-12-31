import { blog, person } from '@/app/resources';
import { getPosts } from '@/app/utils/utils';
import { sortPosts } from '@/app/utils/format';
import { SITE } from '@/app/utils/schema';

export const dynamic = 'force-static';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** RSS feed of the blog, so readers and crawlers hear about new posts. */
export function GET() {
    const posts = sortPosts(getPosts(['src', 'app', '[locale]', 'blog', 'posts', 'en']));
    const items = posts.map((p) => {
        const url = `${SITE}/blog/${p.slug}`;
        return `<item><title>${esc(p.metadata.title)}</title><link>${url}</link><guid isPermaLink="true">${url}</guid><pubDate>${new Date(p.metadata.publishedAt).toUTCString()}</pubDate><description>${esc(p.metadata.description || p.metadata.summary)}</description></item>`;
    });
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${esc(person.name)}</title><link>${SITE}/blog</link><description>${esc(blog.description)}</description><language>en</language><atom:link href="${SITE}/feed.xml" rel="self" type="application/rss+xml"/>${items.join('')}</channel></rss>`;
    return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
