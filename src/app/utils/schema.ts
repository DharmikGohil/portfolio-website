// JSON-LD building blocks shared by every page, so the Person behind the site is described once
// and every article, project and page points back to the same entity (@id).
import { baseURL } from '@/app/resources';

export const SITE = `https://${baseURL}`;
export const PERSON_ID = `${SITE}/#person`;
export const WEBSITE_ID = `${SITE}/#website`;

type Social = { name: string; link: string }[];
type PersonLike = { name: string; avatar: string; location: string };

export function personSchema(person: PersonLike, social: Social) {
    return {
        '@type': 'Person',
        '@id': PERSON_ID,
        name: person.name,
        url: SITE,
        image: `${SITE}${person.avatar}`,
        jobTitle: 'AI Product Engineer',
        description:
            "AI product engineer at Avesta Labs in Ahmedabad, India, who builds AI agents and tools that answer questions from a company's own documents.",
        email: 'mailto:mail@dharmikgohil.com',
        worksFor: { '@type': 'Organization', name: 'Avesta Labs', url: 'https://avestalabs.ai' },
        alumniOf: {
            '@type': 'CollegeOrUniversity',
            name: 'Vishwakarma Government Engineering College',
            url: 'https://www.vgecg.ac.in',
        },
        address: { '@type': 'PostalAddress', addressLocality: 'Ahmedabad', addressRegion: 'Gujarat', addressCountry: 'IN' },
        knowsAbout: [
            'Retrieval-augmented generation',
            'AI agents',
            'Multi-agent systems',
            'LLM evaluation',
            'Model Context Protocol',
            'Semantic search',
            'TypeScript',
            'Python',
            'AWS',
            'Distributed systems',
        ],
        sameAs: social.map((s) => s.link).filter((l) => l.startsWith('http')),
    };
}

export function websiteSchema(person: PersonLike) {
    return {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: SITE,
        name: person.name,
        inLanguage: 'en',
        publisher: { '@id': PERSON_ID },
    };
}

/** Breadcrumbs from [name, path] pairs, e.g. [['Blog', '/blog'], ['My post', '/blog/my-post']]. */
export function breadcrumbSchema(items: [string, string][]) {
    return {
        '@type': 'BreadcrumbList',
        itemListElement: [['Home', ''] as [string, string], ...items].map(([name, path], i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name,
            item: `${SITE}${path}`,
        })),
    };
}

/** Serialises a @graph for a <script type="application/ld+json">. */
export function jsonLd(...nodes: object[]) {
    return { __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }).replace(/</g, '\\u003c') };
}
