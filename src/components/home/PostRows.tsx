import Link from 'next/link';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowRight02Icon } from '@hugeicons/core-free-icons';

import { coverOf, formatShort, prettyTag, readingTime, sortPosts, type Post } from '@/app/utils/format';

/** Posts as rows: the words on the left, the cover on the right, an arrow that leans in on hover. */
export function PostRows({ posts, limit, summaries = true }: { posts: Post[]; limit?: number; summaries?: boolean }) {
    const rows = sortPosts(posts).slice(0, limit ?? posts.length);
    return (
        <ul className="flex flex-col">
            {rows.map((p) => {
                const cover = coverOf(p.content);
                const tag = prettyTag(p.metadata.tag);
                return (
                    <li key={p.slug} className="border-t border-border first:border-t-0">
                        <Link href={`/blog/${p.slug}`} className="group -mx-4 flex items-center gap-6 rounded-[24px] px-4 py-6 transition-colors duration-150 hover:bg-muted sm:gap-10">
                            <span className="flex min-w-0 flex-1 flex-col gap-2">
                                <span className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-micro text-muted-foreground">
                                    {tag && <span className="rounded-full bg-brand-soft px-2 py-0.5 font-sans text-caption font-medium text-brand">{tag}</span>}
                                    <time dateTime={p.metadata.publishedAt}>{formatShort(p.metadata.publishedAt)}</time>
                                    <span aria-hidden>·</span>
                                    <span>{readingTime(p.content)} min read</span>
                                </span>
                                <span className="text-[19px] leading-snug font-semibold tracking-[-0.02em] text-balance text-foreground sm:text-[22px]">{p.metadata.title}</span>
                                {summaries && (p.metadata.subtitle || p.metadata.summary) && (
                                    <span className="line-clamp-2 max-w-[62ch] text-body-sm text-muted-foreground">{p.metadata.subtitle || p.metadata.summary}</span>
                                )}
                            </span>
                            {cover && (
                                <span className="hidden aspect-[4/3] w-36 shrink-0 overflow-hidden rounded-2xl border border-border sm:block md:w-44">
                                    <img src={cover} alt="" loading="lazy" decoding="async" className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
                                </span>
                            )}
                            <span aria-hidden className="hidden size-10 shrink-0 items-center justify-center rounded-full bg-foreground/[0.06] text-foreground transition-[background-color,translate] duration-150 group-hover:bg-foreground/[0.11] motion-safe:group-hover:translate-x-0.5 lg:flex">
                                <HugeiconsIcon icon={ArrowRight02Icon} className="size-4" />
                            </span>
                        </Link>
                    </li>
                );
            })}
        </ul>
    );
}
