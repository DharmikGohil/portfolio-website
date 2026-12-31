import Link from 'next/link';
import { setRequestLocale } from 'next-intl/server';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowRight02Icon } from '@hugeicons/core-free-icons';

import { GlassBadge } from '@/components/liquid-glass';
import { baseURL, blog, person, social } from '@/app/resources';
import { getPosts } from '@/app/utils/utils';
import { coverOf, formatShort, prettyTag, readingTime, sortPosts } from '@/app/utils/format';
import { jsonLd, breadcrumbSchema, personSchema, websiteSchema, SITE, PERSON_ID } from '@/app/utils/schema';
import { FrameSection, column, at } from '@/components/site/chrome';
import { PostRows } from '@/components/home/PostRows';
import { PostFilter } from '@/components/home/PostFilter';
import { GlassLink } from '@/components/site/GlassLink';

export async function generateMetadata() {
	const title = blog.title;
	const description = blog.description;
	const ogImage = `https://${baseURL}/og?title=${encodeURIComponent(title)}`;
	return {
		title,
		description,
		alternates: { canonical: `https://${baseURL}/blog`, types: { 'application/rss+xml': `https://${baseURL}/feed.xml` } },
		openGraph: { title, description, type: 'website', url: `https://${baseURL}/blog`, images: [{ url: ogImage, alt: title }] },
		twitter: { card: 'summary_large_image', title, description, images: [ogImage] },
	};
}

const AI = ['ai-agent', 'machine-learning', 'artificial-intelligence'];

export default async function Blog({ params }: { params: Promise<{ locale: string }> }) {
	const { locale } = await params;
	setRequestLocale(locale);
	const posts = sortPosts(getPosts(['src', 'app', '[locale]', 'blog', 'posts', locale]));
	const [lead, ...rest] = posts;
	const tagOf = (p: (typeof posts)[number]) => (Array.isArray(p.metadata.tag) ? p.metadata.tag[0] : p.metadata.tag) || '';
	const ai = rest.filter((p) => AI.includes(tagOf(p)));
	const systems = rest.filter((p) => !AI.includes(tagOf(p)));
	const cover = lead ? coverOf(lead.content) : '';

	return (
		<>
			<script
				type="application/ld+json"
				suppressHydrationWarning
				dangerouslySetInnerHTML={jsonLd(
					websiteSchema(person),
					personSchema(person, social),
					{
						'@type': 'Blog',
						name: blog.title,
						description: blog.description,
						url: `${SITE}/blog`,
						author: { '@id': PERSON_ID },
						blogPost: posts.map((post) => ({ '@type': 'BlogPosting', headline: post.metadata.title, url: `${SITE}/blog/${post.slug}`, datePublished: post.metadata.publishedAt, author: { '@id': PERSON_ID } })),
					},
					breadcrumbSchema([['Blog', '/blog']]),
				)}
			/>
			<header className={column}>
				<div className="flex flex-col gap-6 px-6 pt-40 pb-16 sm:px-10 md:pt-48">
					<p className="enter font-mono text-caption text-muted-foreground" style={at(0.1, '12px')}>
						{posts.length} posts · also on Medium
					</p>
					<h1 className="enter max-w-[14ch] text-[48px] leading-[0.98] font-semibold tracking-[-0.045em] text-balance text-foreground sm:text-[88px]" style={at(0.2)}>
						Notes from the build.
					</h1>
					<p className="enter max-w-[52ch] text-lead text-pretty text-muted-foreground sm:text-[19px]" style={at(0.35, '12px')}>
						Building RAG and agent systems, plus system design and Python for AI engineers. Also on{' '}
						<a className="text-foreground underline decoration-brand/60 underline-offset-4 hover:decoration-brand" href="https://medium.com/@dharmikgohil" target="_blank" rel="noreferrer">
							Medium
						</a>
						.
					</p>
				</div>
			</header>

			{/* The newest post, large: its cover with the glass laid on it. */}
			{lead && (
				<FrameSection inner="p-2 sm:p-3">
					<article className="group relative grid overflow-hidden rounded-[28px] bg-stage md:grid-cols-[3fr_2fr]">
						<div className="relative isolate z-10 overflow-hidden">
							{cover ? (
								<img src={cover} alt="" loading="eager" decoding="async" className="aspect-[16/10] size-full object-cover transition-transform duration-700 group-hover:scale-[1.02] md:aspect-auto" />
							) : (
								<div className="aspect-[16/10] size-full bg-[linear-gradient(135deg,#5e5ce6,#8b5cf6,#ff375f)]" />
							)}
							<GlassBadge className="absolute top-5 left-5 bg-[#7c3aed]">New</GlassBadge>
							<div className="absolute right-4 bottom-4">
								<GlassLink href={`/blog/${lead.slug}`} aria-label={`Read: ${lead.metadata.title}`} size="lg" tint={0.3} icon={<HugeiconsIcon icon={ArrowRight02Icon} />}>Read</GlassLink>
							</div>
						</div>
						<div className="flex flex-col justify-center gap-4 p-7 sm:p-10">
							<span className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-micro text-muted-foreground">
								{prettyTag(lead.metadata.tag) && <span className="rounded-full bg-brand-soft px-2 py-0.5 font-sans text-caption font-medium text-brand">{prettyTag(lead.metadata.tag)}</span>}
								<time dateTime={lead.metadata.publishedAt}>{formatShort(lead.metadata.publishedAt)}</time>
								<span aria-hidden>·</span>
								<span>{readingTime(lead.content)} min read</span>
							</span>
							<h2 className="text-[26px] leading-tight font-semibold tracking-[-0.03em] text-balance text-foreground sm:text-[32px]">
								<Link href={`/blog/${lead.slug}`} className="after:absolute after:inset-0">
									{lead.metadata.title}
								</Link>
							</h2>
							<p className="text-body text-pretty text-muted-foreground">{lead.metadata.subtitle || lead.metadata.summary}</p>
						</div>
					</article>
				</FrameSection>
			)}

			<FrameSection inner="px-6 py-16 sm:px-10 md:py-20">
				<PostFilter
					groups={[
						{ value: 'all', label: 'All', list: <PostRows posts={rest} /> },
						...(ai.length ? [{ value: 'ai', label: 'AI & agents', list: <PostRows posts={ai} /> }] : []),
						...(systems.length ? [{ value: 'systems', label: 'Systems', list: <PostRows posts={systems} /> }] : []),
					]}
				/>
			</FrameSection>
		</>
	);
}
