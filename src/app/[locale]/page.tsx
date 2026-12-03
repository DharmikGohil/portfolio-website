import React from 'react';



import { baseURL, routes, renderContent } from '@/app/resources';
import { ContactForm } from '@/components';
import dynamic from 'next/dynamic';
import { getPosts } from '@/app/utils/utils';
import { jsonLd, personSchema, websiteSchema, SITE, PERSON_ID, WEBSITE_ID } from '@/app/utils/schema';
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
		title: { absolute: title },
		description,
		alternates: {
			canonical: `https://${baseURL}`,
		},
		openGraph: {
			title,
			description,
			type: 'profile',
			firstName: 'Dharmik',
			lastName: 'Gohil',
			url: `https://${baseURL}`,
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
				dangerouslySetInnerHTML={jsonLd(
					websiteSchema(person),
					personSchema(person, social),
					{
						'@type': 'ProfilePage',
						'@id': `${SITE}/#profile`,
						url: SITE,
						name: home.title,
						description: home.description,
						isPartOf: { '@id': WEBSITE_ID },
						mainEntity: { '@id': PERSON_ID },
					},
				)}
			/>

			<header className={styles.intro}>
				<div className={styles.introTop}>
					<img className={styles.avatar} src={person.avatar} alt="" width={64} height={64} />
					<div>
						<h1 className={styles.name}>{person.name}</h1>
						<span className={styles.status}>
							<span className={styles.dot} aria-hidden />
							AI Product Engineer at
							<a className={styles.orgLink} href="https://avestalabs.ai" target="_blank" rel="noreferrer">
								<img src="/images/logos/avestalabs.png" alt="" width={16} height={16} />
								Avesta Labs
							</a>
							· {person.location}
						</span>
					</div>
				</div>
				<p className={styles.headline}>I build agentic AI systems that businesses can rely on in production, and the evals that prove it</p>
				<SocialLinks social={social} />
			</header>

			<Section title="Summary" id="summary">
				<div>
					<p className={styles.prose}>
						My work spans agentic RAG, multi-agent workflows and evaluation: turning scattered company knowledge into answers AI agents can act on and trace back to the source. Most recently I co-built <a className={styles.link} href="https://www.ingestiq.ai" target="_blank" rel="noreferrer">IngestIQ.ai</a>, a platform that turns unstructured data into AI-ready knowledge through intelligent parsing, semantic chunking, embeddings, hybrid search and MCP-powered retrieval.
					</p>
					<p className={styles.prose}>
						I work where software engineering meets applied AI. An engineering mindset shapes how these systems are built, so they stay scalable, observable and maintainable, from distributed ingestion pipelines to retrieval and evaluation frameworks. A product mindset shapes why they matter, so what ships is accurate, measurable and worth paying for.
					</p>
				</div>
				<ul className={styles.lines} style={{ fontSize: 15 }}>
					<li><strong>Measure before tuning.</strong> An agent gets an eval before it gets a better prompt: LLM-as-a-Judge scores, tracked in MLflow.</li>
					<li><strong>Break it on purpose.</strong> Synthetic conversations built with HuggingFace models push agents into edge cases.</li>
					<li><strong>Let failures write the next version.</strong> A refinement loop rewrites agent instructions from eval results. On one launch it replaced 40+ manual test cycles.</li>
				</ul>
				<p className={styles.prose}>
					I use TypeScript most days, but I pick the language and framework that fit the problem instead of sticking to one ecosystem. Outside work I&apos;m usually trying new foundation models, reading ML papers, reverse engineering developer tools, contributing to open source and building side projects.
				</p>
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

			{routes['/blog'] && (
				<Section title="Writing" id="writing" action={{ href: `/${locale}/blog`, label: 'All posts' }}>
					<PostList posts={posts} locale={locale} limit={3} showSummary={false} />
				</Section>
			)}

			<Section title="Coding activity" id="activity">
				<CodingActivity />
			</Section>

			{contact.display && <ContactForm contact={contact} />}
		</div>
	);
}
