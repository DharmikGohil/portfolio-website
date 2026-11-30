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

	let {
		title,
		publishedAt: publishedTime,
		summary: description,
		image,
	} = post.metadata;
	let ogImage = image
		? `https://${baseURL}${image}`
		: `https://${baseURL}/og?title=${title}`;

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
			url: `https://${baseURL}/${locale}/blog/${post.slug}`,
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
	const { person } = renderContent(t);

	return (
		<article className={styles.column} style={{ gap: 32 }}>
			<script
				type="application/ld+json"
				suppressHydrationWarning
				dangerouslySetInnerHTML={{
					__html: JSON.stringify({
						'@context': 'https://schema.org',
						'@type': 'BlogPosting',
						headline: post.metadata.title,
						datePublished: post.metadata.publishedAt,
						dateModified: post.metadata.publishedAt,
						description: post.metadata.summary,
						image: post.metadata.image
							? `https://${baseURL}${post.metadata.image}`
							: `https://${baseURL}/og?title=${post.metadata.title}`,
						url: `https://${baseURL}/${params.locale}/blog/${post.slug}`,
						author: {
							'@type': 'Person',
							name: person.name,
						},
					}),
				}}
			/>
			<Link href={`/${params.locale}/blog`} className={styles.sectionAction}>← Writing</Link>
			<header style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
				<h1 className={styles.postTitle}>{post.metadata.title}</h1>
				{post.metadata.subtitle && <p className={styles.postSummary}>{post.metadata.subtitle}</p>}
				<div className={styles.postMeta}>
					<img className={styles.avatar} style={{ width: 32, height: 32 }} src={person.avatar} alt="" width={32} height={32} />
					<span>{person.name}</span>
					<span aria-hidden>·</span>
					<span>{formatDate(post.metadata.publishedAt)}</span>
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
