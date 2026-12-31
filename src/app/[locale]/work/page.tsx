import { setRequestLocale } from 'next-intl/server';

import { baseURL, person, social, work } from '@/app/resources';
import { getPosts } from '@/app/utils/utils';
import { sortProjects } from '@/app/utils/format';
import { jsonLd, breadcrumbSchema, personSchema, websiteSchema, SITE, PERSON_ID } from '@/app/utils/schema';
import { FrameSection, column, at } from '@/components/site/chrome';
import { ProjectGrid } from '@/components/home/ProjectGrid';

export async function generateMetadata() {
	const title = work.title;
	const description = work.description;
	const ogImage = `https://${baseURL}/og?title=${encodeURIComponent(title)}`;
	return {
		title,
		description,
		alternates: { canonical: `https://${baseURL}/work` },
		openGraph: { title, description, type: 'website', url: `https://${baseURL}/work`, images: [{ url: ogImage, alt: title }] },
		twitter: { card: 'summary_large_image', title, description, images: [ogImage] },
	};
}

export default async function Work({ params }: { params: Promise<{ locale: string }> }) {
	const { locale } = await params;
	setRequestLocale(locale);
	const projects = sortProjects(getPosts(['src', 'app', '[locale]', 'work', 'projects', locale]));
	const running = projects.filter((p) => p.metadata.live && !/github\.com/.test(p.metadata.live)).length;

	return (
		<>
			<script
				type="application/ld+json"
				suppressHydrationWarning
				dangerouslySetInnerHTML={jsonLd(
					websiteSchema(person),
					personSchema(person, social),
					{
						'@type': 'CollectionPage',
						name: work.title,
						description: work.description,
						url: `${SITE}/work`,
						author: { '@id': PERSON_ID },
						mainEntity: {
							'@type': 'ItemList',
							itemListElement: projects.map((project, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}/work/${project.slug}`, name: project.metadata.title })),
						},
					},
					breadcrumbSchema([['Projects', '/work']]),
				)}
			/>
			<header className={column}>
				<div className="flex flex-col gap-6 px-6 pt-40 pb-16 sm:px-10 md:pt-48">
					<p className="enter font-mono text-caption text-muted-foreground" style={at(0.1, '12px')}>
						{projects.length} projects · {running} running
					</p>
					<h1 className="enter max-w-[14ch] text-[48px] leading-[0.98] font-semibold tracking-[-0.045em] text-balance text-foreground sm:text-[88px]" style={at(0.2)}>
						Built in public.
					</h1>
					<p className="enter max-w-[52ch] text-lead text-pretty text-muted-foreground sm:text-[19px]" style={at(0.35, '12px')}>
						Every project here has public source code, and the ones marked Live or npm are running right now. Hold any glass button and drag it.
					</p>
				</div>
			</header>
			<FrameSection inner="px-3 pt-10 pb-24 sm:px-4">
				<ProjectGrid projects={projects} />
			</FrameSection>
		</>
	);
}
