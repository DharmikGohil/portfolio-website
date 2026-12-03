import { notFound } from 'next/navigation'
import { CustomMDX } from '@/components/mdx'
import { getPosts } from '@/app/utils/utils'
import Link from 'next/link'
import { FaGithub } from 'react-icons/fa6'
import { splitTitle } from '@/components/site/Blocks'
import styles from '@/components/site/Site.module.scss'
import { baseURL } from '@/app/resources';
import { routing } from '@/i18n/routing';
import { unstable_setRequestLocale } from 'next-intl/server';
import ScrollToHash from '@/components/ScrollToHash';
import { jsonLd, breadcrumbSchema, SITE, PERSON_ID } from '@/app/utils/schema';

interface WorkParams {
	params: {
		slug: string;
		locale: string;
	};
}

export async function generateStaticParams(): Promise<{ slug: string; locale: string }[]> {
	const locales = routing.locales;

	// Create an array to store all posts from all locales
	const allPosts: { slug: string; locale: string }[] = [];

	// Fetch posts for each locale
	for (const locale of locales) {
		const posts = getPosts(['src', 'app', '[locale]', 'work', 'projects', locale]);
		allPosts.push(...posts.map(post => ({
			slug: post.slug,
			locale: locale,
		})));
	}

	return allPosts;
}

export function generateMetadata({ params: { slug, locale } }: WorkParams) {
	let post = getPosts(['src', 'app', '[locale]', 'work', 'projects', locale]).find((post) => post.slug === slug)

	if (!post) {
		return
	}

	let {
		title,
		publishedAt: publishedTime,
		summary: description,
		image,
	} = post.metadata
	let ogImage = image
		? `https://${baseURL}${image}`
		: `https://${baseURL}/og?title=${title}`;

	return {
		title,
		description,
		alternates: {
			canonical: `https://${baseURL}/work/${post.slug}`,
		},
		openGraph: {
			title,
			description,
			type: 'article',
			publishedTime,
			url: `https://${baseURL}/work/${post.slug}`,
			images: [
				{
					url: ogImage,
				},
			],
		},
		twitter: {
			card: 'summary_large_image',
			title,
			description,
			images: [ogImage],
		},
	}
}

export default function Project({ params }: WorkParams) {
	unstable_setRequestLocale(params.locale);
	let post = getPosts(['src', 'app', '[locale]', 'work', 'projects', params.locale]).find((post) => post.slug === params.slug)

	if (!post) {
		notFound()
	}

	
	const { name, tagline } = splitTitle(post.metadata.title);
	const cover = post.metadata.image || post.metadata.images?.[0];

	return (
		<article className={styles.column} style={{ gap: 32 }}>
			<script
				type="application/ld+json"
				suppressHydrationWarning
				dangerouslySetInnerHTML={jsonLd(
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
			<Link href={`/${params.locale}/work`} className={styles.sectionAction}>← Projects</Link>
			<header style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
				<h1 className={styles.postTitle}>{name}</h1>
				{tagline && <p className={styles.postSummary}>{tagline}</p>}
				<div className={styles.projectLinks} style={{ fontSize: 14 }}>
					{post.metadata.live && (
						<a href={post.metadata.live} target="_blank" rel="noreferrer">
							<span className={styles.liveDot} aria-hidden />
							{post.metadata.liveLabel || 'Live'} ↗
						</a>
					)}
					{post.metadata.github && (
						<a href={post.metadata.github} target="_blank" rel="noreferrer">
							<FaGithub aria-hidden />
							Source code ↗
						</a>
					)}
				</div>
				{post.metadata.stack && post.metadata.stack.length > 0 && (
					<div className={styles.chips}>
						{post.metadata.stack.map((t) => (
							<span key={t} className={styles.chip}>{t}</span>
						))}
					</div>
				)}
			</header>
			{cover && (
				<a href={post.metadata.live || post.metadata.github || cover} target="_blank" rel="noreferrer" className={styles.projectShot} style={{ borderRadius: 12, border: '1px solid var(--neutral-alpha-weak)' }}>
					<img src={cover} alt={`Screenshot of ${name}`} width={1440} height={900} />
				</a>
			)}
			<div className={styles.article}>
				<CustomMDX source={post.content} />
			</div>
			<ScrollToHash />
		</article>
	)
}
