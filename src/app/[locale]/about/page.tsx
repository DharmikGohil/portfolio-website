import Link from 'next/link';
import { baseURL, renderContent } from '@/app/resources';
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import { useTranslations } from 'next-intl';
import { Section, ExperienceList } from '@/components/site/Blocks';
import styles from '@/components/site/Site.module.scss';

export async function generateMetadata(
    { params: { locale } }: { params: { locale: string } }
) {
    const t = await getTranslations({ locale });
    const { person, about, social } = renderContent(t);
    const title = about.title;
    const description = about.description;
    const ogImage = `https://${baseURL}/og?title=${encodeURIComponent(title)}`;

    return {
        title,
        description,
        alternates: {
            canonical: `https://${baseURL}/about`,
        },
        openGraph: {
            title,
            description,
            type: 'website',
            url: `https://${baseURL}/${locale}/about`,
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

export default function About(
    { params: { locale } }: { params: { locale: string } }
) {
    unstable_setRequestLocale(locale);
    const t = useTranslations();
    const { person, about, social } = renderContent(t);
    const degree = about.studies.institutions[0];

    return (
        <div className={styles.column}>
            <script
                type="application/ld+json"
                suppressHydrationWarning
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'Person',
                        name: person.name,
                        jobTitle: person.role,
                        description: about.intro.description,
                        url: `https://${baseURL}/about`,
                        image: `https://${baseURL}${person.avatar}`,
                        sameAs: social.filter((item: any) => item.link && !item.link.startsWith('mailto:')).map((item: any) => item.link),
                        worksFor: { '@type': 'Organization', name: about.work.experiences[0].company || '' },
                    }),
                }}
            />

            <header className={styles.intro}>
                <div className={styles.introTop} style={{ justifyContent: 'space-between' }}>
                    <div>
                        <h1 className={styles.pageTitle}>About</h1>
                        <p className={styles.pageLead} style={{ marginTop: 4 }}>{person.name} · {person.location}</p>
                    </div>
                    <img className={styles.avatar} src={person.avatar} alt="" width={64} height={64} />
                </div>
                <div>
                    <p className={styles.prose}>
                        <strong style={{ color: 'var(--neutral-on-background-strong)', fontWeight: 500 }}>Tl;dr:</strong> I&apos;m an AI engineer. I build RAG and multi-agent systems that hold up in production, and I care most about how you know they work.
                    </p>
                    <p className={styles.prose}>
                        I started on backend work, serverless ETL on AWS and Elasticsearch search, then moved into GenAI. At AvestaLabs.ai I architected <a className={styles.link} href="https://www.ingestiq.ai" target="_blank" rel="noreferrer">IngestIQ.ai</a> and the evaluation loop around it: synthetic conversations with DSPy, LLM-as-a-Judge scoring tracked in MLflow, and agents that refine their own instructions.
                    </p>
                    <p className={styles.prose}>
                        Outside work I&apos;m reading Designing Data-Intensive Applications and going deeper on fine-tuning and LLMOps. I <Link className={styles.link} href={`/${locale}/blog`}>write</Link> when something is worth explaining.
                    </p>
                </div>
            </header>

            <Section title="Experience">
                <ExperienceList items={about.work.experiences} expandable />
            </Section>

            <Section title="Education">
                <div className={styles.list}>
                    <div className={styles.row}>
                        <span className={styles.tile} aria-hidden>V</span>
                        <span className={styles.rowMain}>
                            <span className={styles.rowTitle}>{degree.name}</span>
                            <span className={styles.rowSub}>{degree.degree}</span>
                            <span className={`${styles.rowMetaInline} ${styles.mono}`}>{degree.timeframe}</span>
                        </span>
                        <span className={`${styles.rowMeta} ${styles.mono}`}>{degree.timeframe}</span>
                    </div>
                </div>
            </Section>

            <Section title="A few things I've done">
                <ul className={styles.lines} style={{ fontSize: 15 }}>
                    {about.certifications.items.map((item: string) => (
                        <li key={item}>{item}</li>
                    ))}
                </ul>
            </Section>

            <Section title="Elsewhere">
                <div className={styles.socials}>
                    {social.filter((s: any) => s.link).map((s: any) => (
                        <a key={s.name} className={styles.link} href={s.link} target="_blank" rel="noreferrer">{s.name}</a>
                    ))}
                </div>
            </Section>
        </div>
    );
}
