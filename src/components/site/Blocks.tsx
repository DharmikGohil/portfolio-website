import React from 'react';
import Link from 'next/link';
import styles from './Site.module.scss';

export function Section({
    title,
    action,
    children,
    id,
}: {
    title: string;
    action?: { href: string; label: string };
    children: React.ReactNode;
    id?: string;
}) {
    return (
        <section className={styles.section} id={id}>
            <div className={styles.sectionHead}>
                <h2 className={styles.sectionTitle}>{title}</h2>
                {action && (
                    <Link className={styles.sectionAction} href={action.href}>
                        {action.label} →
                    </Link>
                )}
            </div>
            {children}
        </section>
    );
}

type Experience = {
    company: string;
    companyUrl?: string;
    logo?: string;
    timeframe: string;
    role: string;
    type?: string;
    achievements?: React.ReactNode[];
    techStack?: string[];
};

/** Square logo tile; falls back to the first letter when there is no logo. */
export function Tile({ name, logo }: { name: string; logo?: string }) {
    return (
        <span className={`${styles.tile} ${logo ? styles.tileLogo : ''}`} aria-hidden>
            {logo ? <img src={logo} alt="" width={36} height={36} loading="lazy" decoding="async" /> : name.charAt(0)}
        </span>
    );
}

function Chevron() {
    return (
        <svg className={styles.chevron} width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
            <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

/** Compact experience rows. With `expandable`, each row opens to show highlights. */
export function ExperienceList({ items, expandable = false }: { items: Experience[]; expandable?: boolean }) {
    return (
        <div className={styles.list}>
            {items.map((e, i) => {
                const head = (
                    <>
                        <Tile name={e.company} logo={e.logo} />
                        <span className={styles.rowMain}>
                            <span className={styles.rowTitle}>{e.company}</span>
                            <span className={styles.rowSub}>
                                {e.role}
                                {e.type ? ` · ${e.type}` : ''}
                            </span>
                            <span className={`${styles.rowMetaInline} ${styles.mono}`}>{e.timeframe}</span>
                        </span>
                        <span className={`${styles.rowMeta} ${styles.mono}`}>{e.timeframe}</span>
                    </>
                );
                if (!expandable) {
                    return (
                        <div key={`${e.company}-${i}`} className={styles.row}>
                            {head}
                        </div>
                    );
                }
                return (
                    <details key={`${e.company}-${i}`} className={styles.details}>
                        <summary className={styles.row}>
                            {head}
                            <Chevron />
                        </summary>
                        <div className={styles.detailsBody}>
                            {e.achievements && e.achievements.length > 0 && (
                                <ul>
                                    {e.achievements.map((a, j) => (
                                        <li key={j}>{a}</li>
                                    ))}
                                </ul>
                            )}
                            {e.techStack && e.techStack.length > 0 && (
                                <div className={styles.chips}>
                                    {e.techStack.map((t) => (
                                        <span key={t} className={styles.chip}>{t}</span>
                                    ))}
                                </div>
                            )}
                            {e.companyUrl && (
                                <a className={`${styles.link} ${styles.rowSub}`} href={e.companyUrl} target="_blank" rel="noreferrer">
                                    {e.companyUrl.replace(/^https?:\/\//, '')}
                                </a>
                            )}
                        </div>
                    </details>
                );
            })}
        </div>
    );
}

type Project = { slug: string; metadata: { title: string; summary: string; publishedAt: string } };

function splitTitle(title: string) {
    const m = title.split(/\s*[:–—]\s+/);
    return m.length > 1 ? { name: m[0], tagline: m.slice(1).join(' ') } : { name: title, tagline: '' };
}

/** Projects grouped by year, newest first. */
export function ProjectList({ projects, locale }: { projects: Project[]; locale: string }) {
    const sorted = [...projects].sort(
        (a, b) => new Date(b.metadata.publishedAt).getTime() - new Date(a.metadata.publishedAt).getTime(),
    );
    const years = Array.from(new Set(sorted.map((p) => new Date(p.metadata.publishedAt).getFullYear())));
    return (
        <div className={styles.list}>
            {years.map((year) => (
                <div key={year} className={styles.yearGroup}>
                    <span className={`${styles.year} ${styles.mono}`}>{year}</span>
                    <div className={styles.list}>
                        {sorted
                            .filter((p) => new Date(p.metadata.publishedAt).getFullYear() === year)
                            .map((p) => {
                                const { name, tagline } = splitTitle(p.metadata.title);
                                return (
                                    <Link key={p.slug} href={`/${locale}/work/${p.slug}`} className={styles.row}>
                                        <span className={styles.rowMain}>
                                            <span className={styles.rowTitle}>{name}</span>
                                            <span className={styles.rowSub}>{tagline || p.metadata.summary}</span>
                                        </span>
                                        <Chevron />
                                    </Link>
                                );
                            })}
                    </div>
                </div>
            ))}
        </div>
    );
}

type Post = { slug: string; content: string; metadata: { title: string; summary: string; publishedAt: string } };

export function readingTime(content: string) {
    const words = content.replace(/```[\s\S]*?```/g, ' ').split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.round(words / 230));
}

function formatShort(date: string) {
    return new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

/** Medium-style list: date and reading time, title, one-line summary. */
export function PostList({ posts, locale, showSummary = true }: { posts: Post[]; locale: string; showSummary?: boolean }) {
    const sorted = [...posts].sort(
        (a, b) => new Date(b.metadata.publishedAt).getTime() - new Date(a.metadata.publishedAt).getTime(),
    );
    return (
        <div className={styles.list}>
            {sorted.map((p) => (
                <Link key={p.slug} href={`/${locale}/blog/${p.slug}`} className={styles.row} style={{ padding: '16px 0' }}>
                    <span className={styles.rowMain} style={{ gap: 6 }}>
                        <span className={`${styles.rowSub} ${styles.mono}`} style={{ fontSize: 12 }}>
                            {formatShort(p.metadata.publishedAt)} · {readingTime(p.content)} min read
                        </span>
                        <span className={styles.rowTitle} style={{ fontSize: 17 }}>{p.metadata.title}</span>
                        {showSummary && p.metadata.summary && (
                            <span className={styles.rowSub}>{p.metadata.summary}</span>
                        )}
                    </span>
                </Link>
            ))}
        </div>
    );
}
