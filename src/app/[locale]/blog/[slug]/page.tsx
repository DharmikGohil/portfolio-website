import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowLeft02Icon, ArrowUpRight01Icon } from '@hugeicons/core-free-icons';

import { baseURL, person, social } from '@/app/resources';
import { routing } from '@/i18n/routing';
import { getPosts } from '@/app/utils/utils';
import { formatDate } from '@/app/utils/formatDate';
import { prettyTag, readingTime, sortPosts } from '@/app/utils/format';
import { jsonLd, personSchema, breadcrumbSchema, SITE, PERSON_ID } from '@/app/utils/schema';
import { CustomMDX, headingsOf } from '@/components/article/mdx';
import { ArticleDock } from '@/components/article/ArticleDock';
import { Toc } from '@/components/article/Toc';
import { FrameSection, column } from '@/components/site/chrome';
import { PostRows } from '@/components/home/PostRows';
import ScrollToHash from '@/components/ScrollToHash';
import { GlassLink } from '@/components/site/GlassLink';

type Params = { params: Promise<{ slug: string; locale: string }> };

const postsFor = (locale: string) => getPosts(['src', 'app', '[locale]', 'blog', 'posts', locale]);

export async function generateStaticParams() {
	return routing.locales.flatMap((locale) => postsFor(locale).map((post) => ({ slug: post.slug, locale })));
}

export async function generateMetadata({ params }: Params) {
	const { slug, locale } = await params;
	const post = postsFor(locale).find((p) => p.slug === slug);
	if (!post) return;
	const { publishedAt: publishedTime, updatedAt, image } = post.metadata;
	const title = post.metadata.seoTitle || post.metadata.title;
	const description = post.metadata.description || post.metadata.subtitle || post.metadata.summary;
	const ogImage = image ? `https://${baseURL}${image}` : `https://${baseURL}/og?title=${encodeURIComponent(title)}`;
	return {
		title,
		description,
		alternates: { canonical: `https://${baseURL}/blog/${post.slug}`, types: { 'application/rss+xml': `https://${baseURL}/feed.xml` } },
		openGraph: {
			title,
			description,
			type: 'article',
			publishedTime,
			modifiedTime: updatedAt || publishedTime,
			authors: [`https://${baseURL}`],
			url: `https://${baseURL}/blog/${post.slug}`,
			images: [{ url: ogImage }],
		},
		twitter: { card: 'summary_large_image', title, description, images: [ogImage] },
	};
}

export default async function BlogPost({ params }: Params) {
	const { slug, locale } = await params;
	setRequestLocale(locale);
	const all = postsFor(locale);
	const post = all.find((p) => p.slug === slug);
	if (!post) notFound();
	const tag = prettyTag(post.metadata.tag);
	const more = sortPosts(all.filter((p) => p.slug !== slug));

	return (
		<article>
			<script
				type="application/ld+json"
				suppressHydrationWarning
				dangerouslySetInnerHTML={jsonLd(
					{
						'@type': 'BlogPosting',
						'@id': `${SITE}/blog/${post.slug}#article`,
						headline: post.metadata.seoTitle || post.metadata.title,
						name: post.metadata.title,
						description: post.metadata.description || post.metadata.subtitle || post.metadata.summary,
						datePublished: post.metadata.publishedAt,
						dateModified: post.metadata.updatedAt || post.metadata.publishedAt,
						image: post.metadata.image ? `${SITE}${post.metadata.image}` : `${SITE}/og?title=${encodeURIComponent(post.metadata.title)}`,
						url: `${SITE}/blog/${post.slug}`,
						mainEntityOfPage: `${SITE}/blog/${post.slug}`,
						wordCount: post.content.split(/\s+/).length,
						inLanguage: 'en',
						author: personSchema(person, social),
						publisher: { '@id': PERSON_ID },
						isPartOf: { '@type': 'Blog', url: `${SITE}/blog` },
						...(post.metadata.medium ? { sameAs: post.metadata.medium } : {}),
					},
					breadcrumbSchema([
						['Blog', '/blog'],
						[post.metadata.title, `/blog/${post.slug}`],
					]),
				)}
			/>

			<header className={column}>
				<div className="mx-auto flex max-w-3xl flex-col items-start gap-6 px-6 pt-36 pb-14 sm:px-10 md:pt-44">
					<GlassLink href="/blog" size="sm" tint={0.3} icon={<HugeiconsIcon icon={ArrowLeft02Icon} />} iconPosition="start">Writing</GlassLink>
					<div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-caption text-muted-foreground">
						{tag && <span className="rounded-full bg-brand-soft px-2.5 py-0.5 font-sans font-medium text-brand">{tag}</span>}
						<time dateTime={post.metadata.publishedAt}>{formatDate(post.metadata.publishedAt)}</time>
						<span aria-hidden>·</span>
						<span>{readingTime(post.content)} min read</span>
					</div>
					<h1 className="enter text-[36px] leading-[1.04] font-semibold tracking-[-0.04em] text-balance text-foreground sm:text-[56px]">{post.metadata.title}</h1>
					{post.metadata.subtitle && <p className="enter text-lead text-pretty text-muted-foreground sm:text-[20px] sm:leading-relaxed" style={{ '--d': '0.1s' } as React.CSSProperties}>{post.metadata.subtitle}</p>}
					<div className="flex items-center gap-3 text-body-sm">
						<img src={person.avatar} alt="" width={36} height={36} className="size-9 rounded-full object-cover ring-1 ring-border" />
						<span>
							<a href="/" rel="author" className="font-medium text-foreground">{person.name}</a>
							<span className="block text-caption text-muted-foreground">AI Product Engineer</span>
						</span>
					</div>
				</div>
			</header>

			<FrameSection inner="px-6 py-14 sm:px-10 md:py-20">
				<div className="mx-auto grid max-w-[1100px] gap-10 xl:grid-cols-[minmax(0,1fr)_720px_minmax(0,1fr)]">
					<div className="hidden xl:block" />
					<div className="prose-glass min-w-0" data-face="sans">
						<CustomMDX source={post.content} />
						{post.metadata.medium && (
							<p className="!mt-14 border-t border-border pt-6 font-sans text-body-sm text-muted-foreground">
								Originally published on{' '}
								<a href={post.metadata.medium} target="_blank" rel="noreferrer">
									Medium
								</a>
								.
							</p>
						)}
					</div>
					<aside className="min-w-0">
						<Toc items={headingsOf(post.content)} />
					</aside>
				</div>
			</FrameSection>

			{more.length > 0 && (
				<FrameSection inner="px-6 py-20 sm:px-10">
					<div className="mx-auto flex max-w-3xl flex-col gap-6">
						<div className="flex items-center justify-between">
							<h2 className="text-title font-semibold tracking-[-0.02em] text-foreground">Keep reading</h2>
							<GlassLink href="/blog" size="sm" tint={0.3} icon={<HugeiconsIcon icon={ArrowUpRight01Icon} />}>All writing</GlassLink>
						</div>
						<PostRows posts={more} limit={2} summaries={false} />
					</div>
				</FrameSection>
			)}
			<ArticleDock back={{ href: '/blog', label: 'Back to writing' }} title={post.metadata.title} />
			<ScrollToHash />
		</article>
	);
}
