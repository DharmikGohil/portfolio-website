import Link from 'next/link';
import { baseURL, renderContent } from '@/app/resources';
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import { useTranslations } from 'next-intl';
import { Section, ExperienceList } from '@/components/site/Blocks';
import styles from '@/components/site/Site.module.scss';

const PATH = [
    { year: '2020', title: 'Computer Engineering at VGEC', body: 'Four years of machine learning, distributed systems, databases and algorithms.' },
    { year: '2024', title: 'Intern at AvestaHQ', body: 'REST APIs in Node.js with TDD, and my first ML tooling with scikit-learn and PyTorch.' },
    { year: '2025', title: 'Backend engineer at AvestaHQ', body: 'Serverless ETL on AWS Lambda and Step Functions, and Elasticsearch search.' },
    { year: '2025', title: 'AI engineer at AvestaLabs.ai', body: 'Architected IngestIQ.ai, a production RAG platform, and the evaluation loop that keeps its agents honest.' },
];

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
                <p className={styles.prose}>
                    I&apos;m an AI engineer. The question I care about most with AI systems is a plain one: how do you know it works?
                    Most of what I build is an answer to that.
                </p>
            </header>

            <Section title="How I got here">
                <div className={styles.list}>
                    {PATH.map((step) => (
                        <div key={step.year + step.title} className={styles.yearGroup}>
                            <span className={`${styles.year} ${styles.mono}`}>{step.year}</span>
                            <div className={styles.rowMain} style={{ padding: '10px 0' }}>
                                <span className={styles.rowTitle}>{step.title}</span>
                                <span className={styles.rowSub}>{step.body}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </Section>

            <Section title="How I work">
                <ul className={styles.lines} style={{ fontSize: 15 }}>
                    <li><strong>Measure before tuning.</strong> An agent gets an eval before it gets a better prompt: LLM-as-a-Judge scores, tracked in MLflow.</li>
                    <li><strong>Break it on purpose.</strong> Synthetic conversations built with DSPy and HuggingFace models push agents into edge cases before users do.</li>
                    <li><strong>Let failures write the next version.</strong> A refinement loop rewrites agent instructions from eval results. On one launch it replaced 40+ manual test cycles.</li>
                    <li><strong>Tests are a habit.</strong> TDD came with me from backend work, and it still holds for AI code.</li>
                </ul>
            </Section>

            <Section title="Experience">
                <ExperienceList items={about.work.experiences} expandable />
            </Section>

            <Section title="Education">
                <div className={styles.list}>
                    <div className={styles.row}>
                        <span className={styles.tile} aria-hidden>V</span>
                        <span className={styles.rowMain}>
                            <span className={styles.rowTitle}>{degree.name}</span>
                            <span className={styles.rowSub}>{degree.degree} · CGPA 8.37/10</span>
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

            <Section title="Right now">
                <p className={styles.prose}>
                    Reading Designing Data-Intensive Applications and going deeper on fine-tuning and LLMOps.
                    I <Link className={styles.link} href={`/${locale}/blog`}>write</Link> when something is worth explaining.
                </p>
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
