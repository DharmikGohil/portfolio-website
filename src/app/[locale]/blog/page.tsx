import { getPosts } from '@/app/utils/utils';
import { PostList } from '@/components/site/Blocks';
import styles from '@/components/site/Site.module.scss';
import { baseURL, renderContent } from '@/app/resources'
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import { useTranslations } from 'next-intl';

export async function generateMetadata(
	{ params: { locale } }: { params: { locale: string } }
) {

	const t = await getTranslations({ locale });
	const { blog } = renderContent(t);

	const title = blog.title;
	const description = blog.description;
	const ogImage = `https://${baseURL}/og?title=${encodeURIComponent(title)}`;

	return {
		title,
		description,
		alternates: {
			canonical: `https://${baseURL}/blog`,
		},
		openGraph: {
			title,
			description,
			type: 'website',
			url: `https://${baseURL}/${locale}/blog`,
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

export default function Blog(
	{ params: { locale } }: { params: { locale: string } }
) {
	unstable_setRequestLocale(locale);

	const t = useTranslations();
	const { person, blog } = renderContent(t);
	const posts = getPosts(['src', 'app', '[locale]', 'blog', 'posts', locale]);
	return (
		<div className={styles.column} style={{ gap: 40 }}>
			<script
				type="application/ld+json"
				suppressHydrationWarning
				dangerouslySetInnerHTML={{
					__html: JSON.stringify({
						'@context': 'https://schema.org',
						'@type': 'Blog',
						headline: blog.title,
						description: blog.description,
						url: `https://${baseURL}/blog`,
						image: `https://${baseURL}/og?title=${encodeURIComponent(blog.title)}`,
						author: { '@type': 'Person', name: person.name },
					}),
				}}
			/>
			<header>
				<h1 className={styles.pageTitle}>Writing</h1>
				<p className={styles.pageLead}>
					Notes from building RAG and agent systems, plus system design and Python for AI engineers. Also on{' '}
					<a className={styles.link} href="https://medium.com/@dharmikgohil" target="_blank" rel="noreferrer">Medium</a>.
				</p>
			</header>
			<PostList posts={posts} locale={locale} featured />
		</div>
	);
}
