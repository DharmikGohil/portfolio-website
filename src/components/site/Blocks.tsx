import React from 'react';
import Link from 'next/link';
import { FaGithub } from 'react-icons/fa6';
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

/** Square logo tile; falls back to the first letter when there is no logo. */
export function Tile({ name, logo }: { name: string; logo?: string }) {
    return (
        <span className={`${styles.tile} ${logo ? styles.tileLogo : ''}`} aria-hidden>
            {logo ? <img src={logo} alt="" width={36} height={36} loading="lazy" decoding="async" /> : name.charAt(0)}
        </span>
    );
}

type Project = {
    slug: string;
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

/** Project cards: a real screenshot, what it is, the stack, and links to the code and the live app. */
export function ProjectList({ projects, locale }: { projects: Project[]; locale: string }) {
    return (
        <div className={styles.projects}>
            {sortProjects(projects).map((p) => {
                const { name, tagline } = splitTitle(p.metadata.title);
                const cover = p.metadata.image || p.metadata.images?.[0];
                const href = `/${locale}/work/${p.slug}`;
                return (
                    <article key={p.slug} className={styles.projectCard}>
                        {cover && (
                            <Link href={href} className={styles.projectShot} tabIndex={-1} aria-hidden>
                                <img src={cover} alt="" width={1440} height={900} loading="lazy" decoding="async" />
                            </Link>
                        )}
                        <div className={styles.projectBody}>
                            <Link href={href} className={styles.projectTitle}>
                                {name}
                            </Link>
                            <p className={styles.rowSub}>{tagline || p.metadata.summary}</p>
                            {p.metadata.stack && p.metadata.stack.length > 0 && (
                                <div className={styles.chips}>
                                    {p.metadata.stack.slice(0, 4).map((t) => (
                                        <span key={t} className={styles.chip}>
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            )}
                            <div className={styles.projectLinks}>
                                {p.metadata.live && (
                                    <a href={p.metadata.live} target="_blank" rel="noreferrer">
                                        <span className={styles.liveDot} aria-hidden />
                                        {p.metadata.liveLabel || 'Live'} ↗
                                    </a>
                                )}
                                {p.metadata.github && (
                                    <a href={p.metadata.github} target="_blank" rel="noreferrer">
                                        <FaGithub aria-hidden />
                                        Code ↗
                                    </a>
                                )}
                            </div>
                        </div>
                    </article>
                );
            })}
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
