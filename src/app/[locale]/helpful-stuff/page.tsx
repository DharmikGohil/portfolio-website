import { setRequestLocale } from 'next-intl/server';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowUpRight01Icon } from '@hugeicons/core-free-icons';

import { GlassCard } from '@/components/liquid-glass';
import { baseURL, person, social } from '@/app/resources';
import { resources, resourceCategories } from '@/app/resources/helpful';
import { jsonLd, breadcrumbSchema, personSchema, websiteSchema, SITE, PERSON_ID } from '@/app/utils/schema';
import { FrameSection, column, at } from '@/components/site/chrome';
import { ResourceLibrary } from '@/components/home/ResourceLibrary';

const title = 'Helpful Stuff: AI Engineering Resources';
const description =
	'A hand-checked library of the best guides, courses, papers and tools for AI engineers: AI agents, RAG, LLM evals, ML foundations and system design.';

export function generateMetadata() {
	const ogImage = `https://${baseURL}/og?title=${encodeURIComponent(title)}`;
	return {
		title,
		description,
		alternates: { canonical: `https://${baseURL}/helpful-stuff` },
		openGraph: { title, description, type: 'website', url: `https://${baseURL}/helpful-stuff`, images: [{ url: ogImage }] },
		twitter: { card: 'summary_large_image', title, description, images: [ogImage] },
	};
}

const DOT = ['#ffd60a', '#30d158', '#0a84ff', '#ff375f', '#ff9f0a', '#bf5af2'];

export default async function HelpfulStuffPage({ params }: { params: Promise<{ locale: string }> }) {
	const { locale } = await params;
	setRequestLocale(locale);
	const picks = resources.filter((r) => r.pick);
	const library = resources.filter((r) => !r.pick);
	const categories = resourceCategories.filter((c) => library.some((r) => r.category === c));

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
						name: title,
						description,
						url: `${SITE}/helpful-stuff`,
						author: { '@id': PERSON_ID },
						mainEntity: {
							'@type': 'ItemList',
							numberOfItems: resources.length,
							itemListElement: resources.map((r, i) => ({ '@type': 'ListItem', position: i + 1, name: r.title, url: r.link })),
						},
					},
					breadcrumbSchema([['Helpful Stuff', '/helpful-stuff']]),
				)}
			/>
			<header className={column}>
				<div className="flex flex-col gap-6 px-6 pt-40 pb-16 sm:px-10 md:pt-48">
					<p className="enter font-mono text-caption text-muted-foreground" style={at(0.1, '12px')}>
						{resources.length} links · each checked by hand
					</p>
					<h1 className="enter max-w-[16ch] text-[48px] leading-[0.98] font-semibold tracking-[-0.045em] text-balance text-foreground sm:text-[88px]" style={at(0.2)}>
						The good stuff, kept.
					</h1>
					<p className="enter max-w-[52ch] text-lead text-pretty text-muted-foreground sm:text-[19px]" style={at(0.35, '12px')}>
						The reading, courses and tools I keep coming back to as an AI engineer. Press ⌘K to search all of it from anywhere on the site.
					</p>
				</div>
			</header>

			{/* Start here: the picks as cards of glass over a wallpaper. */}
			<FrameSection inner="p-2 sm:p-3" labelledBy="picks-title">
				<div className="wallpaper relative overflow-hidden rounded-[32px] px-3 py-10 sm:px-8 sm:py-16">
					<h2 id="picks-title" className="mb-8 text-center text-[13px] font-semibold tracking-[0.18em] text-white uppercase drop-shadow">
						Start here
					</h2>
					<ul className="mx-auto grid max-w-[1000px] gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
						{picks.map((r, i) => (
							<li key={r.link} className={i === 0 && picks.length % 3 === 2 ? 'lg:col-span-1' : ''}>
								<GlassCard className="h-full">
									<a href={r.link} target="_blank" rel="noreferrer" className="flex h-full flex-col gap-3 p-5 sm:p-6">
										<span className="flex items-center justify-between gap-3">
											<span className="flex items-center gap-2 text-[11px] font-semibold tracking-wide uppercase opacity-70">
												<span className="size-2 rounded-full" style={{ background: DOT[i % DOT.length] }} />
												{r.type}
											</span>
											<HugeiconsIcon icon={ArrowUpRight01Icon} className="size-4 opacity-60" />
										</span>
										<span className="text-[18px] leading-snug font-semibold tracking-[-0.02em]">{r.title}</span>
										<span className="text-[13px] font-medium opacity-60">{r.by}</span>
										<span className="mt-auto text-[13px] leading-snug opacity-75">{r.description}</span>
									</a>
								</GlassCard>
							</li>
						))}
					</ul>
				</div>
			</FrameSection>

			<FrameSection inner="px-6 py-16 sm:px-10 md:py-24">
				<ResourceLibrary resources={library} categories={categories} />
			</FrameSection>
		</>
	);
}
