import React from 'react';

import Link from 'next/link';


import { baseURL, routes, renderContent } from '@/app/resources';
import { ContactForm } from '@/components';
import dynamic from 'next/dynamic';
import { getPosts } from '@/app/utils/utils';
import { Section, ExperienceList, ProjectList, PostList } from '@/components/site/Blocks';
import { StackMarquee } from '@/components/site/StackMarquee';
import styles from '@/components/site/Site.module.scss';
const CodingActivity = dynamic(() => import('@/components/site/CodingActivity'));
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import { useTranslations } from 'next-intl';

export async function generateMetadata(
	{ params: { locale } }: { params: { locale: string } }
) {
	const t = await getTranslations({ locale });
	const { home } = renderContent(t);
	const title = home.title;
	const description = home.description;
	const ogImage = `https://${baseURL}/og?title=${encodeURIComponent(title)}`;

	return {
		title,
		description,
		alternates: {
			canonical: `https://${baseURL}`,
		},
		openGraph: {
			title,
			description,
			type: 'website',
			url: `https://${baseURL}/${locale}`,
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

export default function Home(
	{ params: { locale } }: { params: { locale: string } }
) {
	unstable_setRequestLocale(locale);
	const t = useTranslations();
	const { home, about, person, contact, social } = renderContent(t);
	const projects = getPosts(['src', 'app', '[locale]', 'work', 'projects', locale]);
	const posts = getPosts(['src', 'app', '[locale]', 'blog', 'posts', locale]);

	return (
		<div className={styles.column}>
			<script
				type="application/ld+json"
				suppressHydrationWarning
				dangerouslySetInnerHTML={{
					__html: JSON.stringify({
						'@context': 'https://schema.org',
						'@type': 'WebPage',
						name: home.title,
						description: home.description,
						url: `https://${baseURL}`,
						image: `https://${baseURL}/og?title=${encodeURIComponent(home.title)}`,
						publisher: {
							'@type': 'Person',
							name: person.name,
							image: { '@type': 'ImageObject', url: `https://${baseURL}${person.avatar}` },
						},
					}),
				}}
			/>

			<header className={styles.intro}>
				<div className={styles.introTop}>
					<img className={styles.avatar} src={person.avatar} alt="" width={64} height={64} />
					<div>
						<p className={styles.name}>{person.name}</p>
						<span className={styles.status}>
							<span className={styles.dot} aria-hidden />
							AI Engineer at AvestaLabs.ai · {person.location}
						</span>
					</div>
				</div>
				<h1 className={styles.headline}>I build production RAG and multi-agent systems, and the evals that keep them honest</h1>
				<ul className={styles.lines}>
					<li>Right now I&apos;m building <a className={styles.link} href="https://www.ingestiq.ai" target="_blank" rel="noreferrer">IngestIQ.ai</a>, a RAG platform that turns messy documents into something agents can retrieve from, using MCP-based workflows.</li>
					<li>Most of my week goes into the unglamorous part: evaluation with LLM-as-a-Judge, synthetic conversations with DSPy, and pipelines that refine agents from their own failures.</li>
					<li>Before AI, I built serverless ETL and search on AWS. I <Link className={styles.link} href={`/${locale}/blog`}>write</Link> about what I learn along the way.</li>
				</ul>
				<div className={styles.socials}>
					{social.filter((s: any) => s.link).map((s: any) => (
						<a key={s.name} className={styles.link} href={s.link} target="_blank" rel="noreferrer">{s.name}</a>
					))}
				</div>
			</header>

			<Section title="Experience" action={{ href: `/${locale}/about`, label: 'About' }}>
				<ExperienceList items={about.work.experiences} />
			</Section>

			<Section title="Work" action={{ href: `/${locale}/work`, label: 'All projects' }}>
				<ProjectList projects={projects} locale={locale} />
			</Section>

			<Section title="Stack">
				<StackMarquee />
			</Section>

			<Section title="Coding activity">
				<CodingActivity />
			</Section>

			{routes['/blog'] && (
				<Section title="Writing" action={{ href: `/${locale}/blog`, label: 'All posts' }}>
					<PostList posts={posts.slice(0, 3)} locale={locale} showSummary={false} />
				</Section>
			)}

			{contact.display && <ContactForm contact={contact} />}
		</div>
	);
}
