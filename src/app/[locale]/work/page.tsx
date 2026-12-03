import { getPosts } from '@/app/utils/utils';
import { jsonLd, breadcrumbSchema, SITE, PERSON_ID } from '@/app/utils/schema';
import { ProjectList } from '@/components/site/Blocks';
import styles from '@/components/site/Site.module.scss';
import { baseURL, renderContent } from '@/app/resources';
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import { useTranslations } from 'next-intl';

export async function generateMetadata(
    { params: { locale } }: { params: { locale: string } }
) {

    const t = await getTranslations();
    const { work } = renderContent(t);

    const title = work.title;
    const description = work.description;
    const ogImage = `https://${baseURL}/og?title=${encodeURIComponent(title)}`;

    return {
        title,
        description,
        alternates: {
            canonical: `https://${baseURL}/work`,
        },
        openGraph: {
            title,
            description,
            type: 'website',
            url: `https://${baseURL}/work`,
            images: [
                {
                    url: ogImage,
                    alt: title,
                },
            ],
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description,
            images: [ogImage],
        },
    };
}

export default function Work(
    { params: { locale } }: { params: { locale: string } }
) {
    unstable_setRequestLocale(locale);
    let allProjects = getPosts(['src', 'app', '[locale]', 'work', 'projects', locale]);

    const t = useTranslations();
    const { work } = renderContent(t);

    return (
        <div className={styles.column} style={{ gap: 40 }}>
            <script
                type="application/ld+json"
                suppressHydrationWarning
                dangerouslySetInnerHTML={jsonLd(
                    {
                        '@type': 'CollectionPage',
                        name: work.title,
                        description: work.description,
                        url: `${SITE}/work`,
                        author: { '@id': PERSON_ID },
                        mainEntity: {
                            '@type': 'ItemList',
                            itemListElement: allProjects.map((project, i) => ({
                                '@type': 'ListItem',
                                position: i + 1,
                                url: `${SITE}/work/${project.slug}`,
                                name: project.metadata.title,
                            })),
                        },
                    },
                    breadcrumbSchema([['Projects', '/work']]),
                )}
            />
            <header>
                <h1 className={styles.pageTitle}>Projects</h1>
                <p className={styles.pageLead}>Every project here has public source code, and four of them run live or ship on npm.</p>
            </header>
            <ProjectList projects={allProjects} locale={locale} />
        </div>
    );
}
