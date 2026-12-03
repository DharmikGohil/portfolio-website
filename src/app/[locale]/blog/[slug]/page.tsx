import ScrollToHash from '@/components/ScrollToHash';
import { notFound } from 'next/navigation'
import { CustomMDX } from '@/components/mdx'
import { getPosts } from '@/app/utils/utils'
import Link from 'next/link'
import { readingTime } from '@/components/site/Blocks'
import styles from '@/components/site/Site.module.scss'

import { baseURL, renderContent } from '@/app/resources'
import { unstable_setRequestLocale } from 'next-intl/server'
import { routing } from '@/i18n/routing';
import { useTranslations } from 'next-intl';
import { formatDate } from '@/app/utils/formatDate'
import { jsonLd, personSchema, breadcrumbSchema, SITE, PERSON_ID } from '@/app/utils/schema'

interface BlogParams {
	params: {
		slug: string;
		locale: string;
	};
}

export async function generateStaticParams() {
	const locales = routing.locales;

	// Create an array to store all posts from all locales
	const allPosts: { slug: string; locale: string }[] = [];

	// Fetch posts for each locale
	for (const locale of locales) {
		const posts = getPosts(['src', 'app', '[locale]', 'blog', 'posts', locale]);
		allPosts.push(...posts.map(post => ({
			slug: post.slug,
			locale: locale,
		})));
	}

	return allPosts;
}

export function generateMetadata({ params: { slug, locale } }: BlogParams) {
	let post = getPosts(['src', 'app', '[locale]', 'blog', 'posts', locale]).find((post) => post.slug === slug)

	if (!post) {
		return
	}

	const { publishedAt: publishedTime, updatedAt, image } = post.metadata;
	const title = post.metadata.seoTitle || post.metadata.title;
	const description = post.metadata.description || post.metadata.subtitle || post.metadata.summary;
	const ogImage = image
		? `https://${baseURL}${image}`
		: `https://${baseURL}/og?title=${encodeURIComponent(title)}`;

	return {
		title,
		description,
		alternates: {
			canonical: `https://${baseURL}/blog/${post.slug}`,
		},
		openGraph: {
			title,
			description,
			type: 'article',
			publishedTime,
			modifiedTime: updatedAt || publishedTime,
			authors: [`https://${baseURL}`],
			url: `https://${baseURL}/blog/${post.slug}`,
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

export default function Blog({ params }: BlogParams) {
	unstable_setRequestLocale(params.locale);
	let post = getPosts(['src', 'app', '[locale]', 'blog', 'posts', params.locale]).find((post) => post.slug === params.slug)

	if (!post) {
		notFound()
	}

	const t = useTranslations();
	const { person, social } = renderContent(t);

	return (
		<article className={styles.column} style={{ gap: 32 }}>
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
						image: post.metadata.image
							? `${SITE}${post.metadata.image}`
							: `${SITE}/og?title=${encodeURIComponent(post.metadata.title)}`,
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
			<Link href={`/${params.locale}/blog`} className={styles.sectionAction}>← Writing</Link>
			<header style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
				<h1 className={styles.postTitle}>{post.metadata.title}</h1>
				{post.metadata.subtitle && <p className={styles.postSummary}>{post.metadata.subtitle}</p>}
				<div className={styles.postMeta}>
					<img className={styles.avatar} style={{ width: 32, height: 32 }} src={person.avatar} alt="" width={32} height={32} />
					<a href="/" rel="author" style={{ color: 'inherit' }}>{person.name}</a>
					<span aria-hidden>·</span>
					<time dateTime={post.metadata.publishedAt}>{formatDate(post.metadata.publishedAt)}</time>
					<span aria-hidden>·</span>
					<span>{readingTime(post.content)} min read</span>
				</div>
			</header>
			<div className={styles.article}>
				<CustomMDX source={post.content} />
			</div>
			{post.metadata.medium && (
				<p className={styles.postMeta} style={{ borderTop: '1px solid var(--neutral-alpha-weak)', paddingTop: 24 }}>
					Originally published on&nbsp;<a className={styles.link} href={post.metadata.medium} target="_blank" rel="noreferrer">Medium</a>
				</p>
			)}
			<ScrollToHash />
		</article>
	)
}
