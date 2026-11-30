import React from 'react';



import { baseURL, routes, renderContent } from '@/app/resources';
import { ContactForm } from '@/components';
import dynamic from 'next/dynamic';
import { getPosts } from '@/app/utils/utils';
import { Section, ProjectList, PostList } from '@/components/site/Blocks';
import { StackMarquee } from '@/components/site/StackMarquee';
import { ExperienceTimeline, EducationList } from '@/components/site/Resume';
import { SocialLinks } from '@/components/site/SocialLinks';
import styles from '@/components/site/Site.module.scss';
const CodingActivity = dynamic(() => import('@/components/site/CodingActivity'));
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import { useTranslations } from 'next-intl';

// Re-render daily so "Present" durations stay current.
export const revalidate = 86400;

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
						<h1 className={styles.name}>{person.name}</h1>
						<span className={styles.status}>
							<span className={styles.dot} aria-hidden />
							AI Engineer at
							<a className={styles.orgLink} href="https://avestalabs.ai" target="_blank" rel="noreferrer">
								<img src="/images/logos/avestalabs.png" alt="" width={16} height={16} />
								AvestaLabs.ai
							</a>
							· {person.location}
						</span>
					</div>
				</div>
				<p className={styles.headline}>I build production RAG and multi-agent systems, and the evals that keep them honest</p>
				<SocialLinks social={social} />
			</header>

			<Section title="Summary" id="summary">
				<div>
					<p className={styles.prose}>
						I&apos;m an AI engineer. Right now I&apos;m building <a className={styles.link} href="https://www.ingestiq.ai" target="_blank" rel="noreferrer">IngestIQ.ai</a>, a RAG platform that turns messy documents into something agents can retrieve from, using MCP-based workflows.
					</p>
					<p className={styles.prose}>
						The question I care about most with AI systems is a plain one: how do you know it works? So most of my time goes into evaluation: LLM-as-a-Judge scoring, synthetic conversations that stress agents before users do, and loops that refine agents from their own failures. Before AI I built serverless ETL and search on AWS, and the testing habits came with me.
					</p>
				</div>
				<ul className={styles.lines} style={{ fontSize: 15 }}>
					<li><strong>Measure before tuning.</strong> An agent gets an eval before it gets a better prompt: LLM-as-a-Judge scores, tracked in MLflow.</li>
					<li><strong>Break it on purpose.</strong> Synthetic conversations built with DSPy and HuggingFace models push agents into edge cases.</li>
					<li><strong>Let failures write the next version.</strong> A refinement loop rewrites agent instructions from eval results. On one launch it replaced 40+ manual test cycles.</li>
				</ul>
			</Section>

			<Section title="Experience" id="experience">
				<ExperienceTimeline items={about.work.experiences as any} />
			</Section>

			<Section title="Projects" id="projects" action={{ href: `/${locale}/work`, label: 'All projects' }}>
				<ProjectList projects={projects} locale={locale} />
			</Section>

			<Section title="Skills" id="skills">
				<StackMarquee />
			</Section>

			<Section title="Education" id="education">
				<EducationList items={about.studies.institutions.slice(0, 1) as any} />
			</Section>

			<Section title="Achievements" id="achievements">
				<ul className={styles.lines} style={{ fontSize: 15 }}>
					{(about as any).certifications.items.map((item: string) => (
						<li key={item}>{item}</li>
					))}
				</ul>
			</Section>

			{routes['/blog'] && (
				<Section title="Writing" id="writing" action={{ href: `/${locale}/blog`, label: 'All posts' }}>
					<PostList posts={posts.slice(0, 3)} locale={locale} showSummary={false} />
				</Section>
			)}

			<Section title="Coding activity" id="activity">
				<CodingActivity />
			</Section>

			{contact.display && <ContactForm contact={contact} />}
		</div>
	);
}
