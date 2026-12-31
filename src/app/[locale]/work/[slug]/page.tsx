import Link from 'next/link';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowLeft02Icon, ArrowRight02Icon, ArrowUpRight01Icon, GithubIcon } from '@hugeicons/core-free-icons';

import { GlassBadge } from '@/components/liquid-glass';
import { baseURL, person, social } from '@/app/resources';
import { routing } from '@/i18n/routing';
import { getPosts } from '@/app/utils/utils';
import { liveWord, sortProjects, splitTitle } from '@/app/utils/format';
import { jsonLd, breadcrumbSchema, personSchema, websiteSchema, SITE, PERSON_ID } from '@/app/utils/schema';
import { CustomMDX, headingsOf } from '@/components/article/mdx';
import { ArticleDock } from '@/components/article/ArticleDock';
import { Toc } from '@/components/article/Toc';
import { FrameSection, column } from '@/components/site/chrome';
import ScrollToHash from '@/components/ScrollToHash';
import { GlassLink } from '@/components/site/GlassLink';

type Params = { params: Promise<{ slug: string; locale: string }> };

const projectsFor = (locale: string) => getPosts(['src', 'app', '[locale]', 'work', 'projects', locale]);
const BADGE: Record<string, string> = { Live: 'bg-[#0f8a4f]', npm: 'bg-[#cb3837]', Docs: 'bg-[#3a3896]' };

export async function generateStaticParams() {
	return routing.locales.flatMap((locale) => projectsFor(locale).map((p) => ({ slug: p.slug, locale })));
}

export async function generateMetadata({ params }: Params) {
	const { slug, locale } = await params;
	const post = projectsFor(locale).find((p) => p.slug === slug);
	if (!post) return;
	const { title, publishedAt: publishedTime, summary: description, image } = post.metadata;
	const ogImage = image ? `https://${baseURL}${image}` : `https://${baseURL}/og?title=${encodeURIComponent(title)}`;
	return {
		title,
		description,
		alternates: { canonical: `https://${baseURL}/work/${post.slug}` },
		openGraph: { title, description, type: 'article', publishedTime, url: `https://${baseURL}/work/${post.slug}`, images: [{ url: ogImage }] },
		twitter: { card: 'summary_large_image', title, description, images: [ogImage] },
	};
}

export default async function Project({ params }: Params) {
	const { slug, locale } = await params;
	setRequestLocale(locale);
	const all = sortProjects(projectsFor(locale));
	const i = all.findIndex((p) => p.slug === slug);
	if (i < 0) notFound();
	const post = all[i];
	const next = all[(i + 1) % all.length];
	const { name, tagline } = splitTitle(post.metadata.title);
	const cover = post.metadata.image || post.metadata.images?.[0];
	const word = liveWord(post);

	return (
		<article>
			<script
				type="application/ld+json"
				suppressHydrationWarning
				dangerouslySetInnerHTML={jsonLd(
					websiteSchema(person),
					personSchema(person, social),
					{
						'@type': 'SoftwareSourceCode',
						'@id': `${SITE}/work/${post.slug}#project`,
						name,
						description: post.metadata.summary,
						codeRepository: post.metadata.github || undefined,
						programmingLanguage: post.metadata.stack,
						image: cover ? `${SITE}${cover}` : undefined,
						url: `${SITE}/work/${post.slug}`,
						dateCreated: post.metadata.publishedAt,
						author: { '@id': PERSON_ID },
						...(post.metadata.live ? { sameAs: post.metadata.live } : {}),
					},
					breadcrumbSchema([
						['Projects', '/work'],
						[name, `/work/${post.slug}`],
					]),
				)}
			/>

			<header className={column}>
				<div className="mx-auto flex max-w-4xl flex-col items-start gap-6 px-6 pt-36 pb-12 sm:px-10 md:pt-44">
					<GlassLink href="/work" size="sm" tint={0.3} icon={<HugeiconsIcon icon={ArrowLeft02Icon} />} iconPosition="start">Projects</GlassLink>
					<h1 className="enter text-[44px] leading-[1] font-semibold tracking-[-0.045em] text-balance text-foreground sm:text-[72px]">{name}</h1>
					{tagline && <p className="enter max-w-[52ch] text-lead text-pretty text-muted-foreground sm:text-[20px] sm:leading-relaxed" style={{ '--d': '0.1s' } as React.CSSProperties}>{tagline}</p>}
					{post.metadata.stack && post.metadata.stack.length > 0 && (
						<ul aria-label="Stack" className="flex flex-wrap gap-1.5">
							{post.metadata.stack.map((t) => (
								<li key={t} className="rounded-full border border-border bg-muted px-2.5 py-1 font-mono text-micro text-muted-foreground">
									{t}
								</li>
							))}
						</ul>
					)}
				</div>
			</header>

			{/* The screenshot, with the actions as clear glass on it: they bend the picture. */}
			{cover && (
				<FrameSection inner="p-2 sm:p-3">
					<div className="relative isolate overflow-hidden rounded-[28px] border border-border">
						<img src={cover} alt={`Screenshot of ${name}`} width={1440} height={900} className="block w-full" />
						{word && <GlassBadge className={`absolute top-5 left-5 ${BADGE[word]}`}>{word}</GlassBadge>}
						<div className="absolute right-4 bottom-4 flex flex-wrap justify-end gap-2 sm:right-6 sm:bottom-6">
							{post.metadata.live && (
								<GlassLink href={post.metadata.live} external size="lg" tint={0.3} icon={<HugeiconsIcon icon={ArrowUpRight01Icon} />}>{post.metadata.liveLabel || 'Open live'}</GlassLink>
							)}
							{post.metadata.github && (
								<GlassLink href={post.metadata.github} external size="lg" tint={0.3} icon={<HugeiconsIcon icon={GithubIcon} />} iconPosition="start">Source code</GlassLink>
							)}
						</div>
					</div>
				</FrameSection>
			)}

			<FrameSection inner="px-6 py-14 sm:px-10 md:py-20">
				<div className="mx-auto grid max-w-[1100px] gap-10 xl:grid-cols-[minmax(0,1fr)_720px_minmax(0,1fr)]">
					<div className="hidden xl:block" />
					<div className="prose-glass min-w-0" data-face="sans">
						<CustomMDX source={post.content} />
					</div>
					<aside className="min-w-0">
						<Toc items={headingsOf(post.content)} />
					</aside>
				</div>
			</FrameSection>

			{next && next.slug !== post.slug && (
				<FrameSection inner="p-2 sm:p-3">
					<Link href={`/work/${next.slug}`} className="group relative flex flex-col gap-3 overflow-hidden rounded-[28px] bg-stage px-8 py-12 sm:px-12 sm:py-16">
						<span className="font-mono text-caption text-muted-foreground">Next project</span>
						<span className="flex items-center justify-between gap-6">
							<span className="text-[32px] leading-tight font-semibold tracking-[-0.035em] text-foreground sm:text-[48px]">{splitTitle(next.metadata.title).name}</span>
							<span aria-hidden className="flex size-12 shrink-0 items-center justify-center rounded-full bg-foreground text-background transition-transform duration-200 motion-safe:group-hover:translate-x-1">
								<HugeiconsIcon icon={ArrowRight02Icon} className="size-5" />
							</span>
						</span>
						<span className="max-w-[60ch] text-body text-muted-foreground">{splitTitle(next.metadata.title).tagline || next.metadata.summary}</span>
					</Link>
				</FrameSection>
			)}
			<ArticleDock back={{ href: '/work', label: 'Back to projects' }} title={name} />
			<ScrollToHash />
		</article>
	);
}
