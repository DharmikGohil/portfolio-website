// Small helpers shared by the pages and the search index.

export type Project = {
    slug: string;
    content: string;
    metadata: {
        title: string;
        summary: string;
        publishedAt: string;
        image?: string;
        images?: string[];
        github?: string;
        live?: string;
        liveLabel?: string;
        stack?: string[];
        order?: number;
    };
};

export type Post = {
    slug: string;
    content: string;
    metadata: { title: string; summary: string; publishedAt: string; tag?: string | string[]; subtitle?: string; medium?: string };
};

export function splitTitle(title: string) {
    const m = title.split(/\s*[:–—]\s+/);
    return m.length > 1 ? { name: m[0], tagline: m.slice(1).join(' ') } : { name: title, tagline: '' };
}

export function sortProjects<T extends Project>(projects: T[]) {
    return [...projects].sort(
        (a, b) =>
            (a.metadata.order ?? 99) - (b.metadata.order ?? 99) ||
            new Date(b.metadata.publishedAt).getTime() - new Date(a.metadata.publishedAt).getTime(),
    );
}

export function sortPosts<T extends Post>(posts: T[]) {
    return [...posts].sort((a, b) => new Date(b.metadata.publishedAt).getTime() - new Date(a.metadata.publishedAt).getTime());
}

export function readingTime(content: string) {
    const words = content.replace(/```[\s\S]*?```/g, ' ').split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.round(words / 230));
}

export function formatShort(date: string) {
    return new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

/** First image in a post's markdown, used as its cover. */
export function coverOf(content: string) {
    const m = content.match(/!\[[^\]]*\]\(([^)\s]+)[^)]*\)/);
    return m ? m[1] : '';
}

const TAGS: Record<string, string> = {
    'ai-agent': 'AI agents',
    'machine-learning': 'Machine learning',
    'artificial-intelligence': 'AI',
    'design-systems': 'System design',
    'system-design-concepts': 'System design',
};

export function prettyTag(tag?: string | string[]) {
    const t = Array.isArray(tag) ? tag[0] : tag;
    if (!t) return '';
    return TAGS[t] || t.replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase());
}

/** A project's short "is it running" word for its badge: npm, or Live. */
export function liveWord(p: Project) {
    if (!p.metadata.live) return '';
    if (/npmjs\.com/.test(p.metadata.live) || /npm/i.test(p.metadata.liveLabel || '')) return 'npm';
    if (/api|docs|reference/i.test(p.metadata.liveLabel || '')) return 'Docs';
    return 'Live';
}
