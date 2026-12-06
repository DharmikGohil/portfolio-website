import { getPosts } from '@/app/utils/utils';
import { resources } from '@/app/resources/helpful';
import type { SearchIndex } from '@/components/site/CommandPalette';
import { splitTitle } from '@/app/utils/format';

/** Everything the ⌘K search looks in, built on the server from the same files the pages read. */
export function buildSearchIndex(locale: string): SearchIndex {
    const projects = getPosts(['src', 'app', '[locale]', 'work', 'projects', locale]);
    const posts = getPosts(['src', 'app', '[locale]', 'blog', 'posts', locale]);
    return {
        pages: [
            { value: '/', label: 'Home', description: 'Who I am and what I build', keywords: ['about', 'summary'] },
            { value: '/#experience', label: 'Experience', description: 'Avesta Labs and AvestaHQ', keywords: ['work', 'job', 'resume'] },
            { value: '/work', label: 'Projects', description: 'Everything with public source code', keywords: ['work', 'portfolio'] },
            { value: '/blog', label: 'Writing', description: 'RAG, agents and system design', keywords: ['blog', 'posts', 'articles'] },
            { value: '/helpful-stuff', label: 'Resources', description: 'Hand-checked reading, courses and tools', keywords: ['helpful', 'links', 'library'] },
            { value: '/#contact', label: 'Contact', description: 'Send a note', keywords: ['email', 'hire', 'message'] },
        ],
        projects: projects.map((p) => {
            const { name, tagline } = splitTitle(p.metadata.title);
            return { value: `/work/${p.slug}`, label: name, description: tagline || p.metadata.summary, keywords: p.metadata.stack };
        }),
        posts: posts.map((p) => ({
            value: `/blog/${p.slug}`,
            label: p.metadata.title,
            description: p.metadata.subtitle || p.metadata.summary,
            keywords: Array.isArray(p.metadata.tag) ? p.metadata.tag : p.metadata.tag ? [p.metadata.tag] : [],
        })),
        resources: resources.map((r) => ({ value: r.link, label: r.title, description: `${r.type} · ${r.by}`, keywords: [r.category, r.type] })),
    };
}
