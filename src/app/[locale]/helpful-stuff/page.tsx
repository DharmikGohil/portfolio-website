import React from 'react';
import { unstable_setRequestLocale } from 'next-intl/server';
import { baseURL } from '@/app/resources';
import { jsonLd, breadcrumbSchema, SITE, PERSON_ID } from '@/app/utils/schema';
import { resources, resourceCategories } from '@/app/resources/helpful';
import ResourceLibrary from '@/components/site/ResourceLibrary';
import site from '@/components/site/Site.module.scss';
import styles from '@/components/site/Resources.module.scss';

const title = 'Helpful Stuff: AI Engineering Resources';
const description =
    'A hand-checked library of the best guides, courses, papers and tools for AI engineers: AI agents, RAG, LLM evals, ML foundations and system design.';

export function generateMetadata({ params: { locale } }: { params: { locale: string } }) {
    const ogImage = `https://${baseURL}/og?title=${encodeURIComponent(title)}`;
    return {
        title,
        description,
        alternates: { canonical: `https://${baseURL}/helpful-stuff` },
        openGraph: { title, description, type: 'website', url: `https://${baseURL}/helpful-stuff`, images: [{ url: ogImage }] },
        twitter: { card: 'summary_large_image', title, description, images: [ogImage] },
    };
}

export default function HelpfulStuffPage({ params: { locale } }: { params: { locale: string } }) {
    unstable_setRequestLocale(locale);
    const picks = resources.filter((r) => r.pick);
    const library = resources.filter((r) => !r.pick);
    const categories = resourceCategories.filter((c) => library.some((r) => r.category === c));

    return (
        <div className={site.column} style={{ gap: 48 }}>
            <script
                type="application/ld+json"
                suppressHydrationWarning
                dangerouslySetInnerHTML={jsonLd(
                    {
                        '@type': 'CollectionPage',
                        name: title,
                        description,
                        url: `${SITE}/helpful-stuff`,
                        author: { '@id': PERSON_ID },
                        mainEntity: {
                            '@type': 'ItemList',
                            numberOfItems: resources.length,
                            itemListElement: resources.map((r, i) => ({ '@type': 'ListItem', position: i + 1, name: r.title, url: r.link })),
                        },
                    },
                    breadcrumbSchema([['Helpful Stuff', '/helpful-stuff']]),
                )}
            />
            <header>
                <h1 className={site.pageTitle}>Helpful Stuff</h1>
                <p className={site.pageLead}>
                    The reading, courses and tools I keep coming back to as an AI engineer. {resources.length} links, each one
                    checked by hand.
                </p>
            </header>

            <section className={site.section}>
                <div className={site.sectionHead}>
                    <h2 className={site.sectionTitle}>Start here</h2>
                </div>
                <div className={styles.picks}>
                    {picks.map((r) => (
                        <a key={r.link} href={r.link} target="_blank" rel="noreferrer" className={styles.pick}>
                            <span className={styles.pickHead}>
                                <span className={styles.itemTitle}>
                                    {r.title} <span aria-hidden>↗</span>
                                </span>
                                <span className={styles.type} data-type={r.type}>{r.type}</span>
                            </span>
                            <span className={styles.itemBy}>{r.by}</span>
                            <span className={styles.itemDesc}>{r.description}</span>
                        </a>
                    ))}
                </div>
            </section>

            <ResourceLibrary resources={library} categories={categories} />
        </div>
    );
}
