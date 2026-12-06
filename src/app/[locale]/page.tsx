import { setRequestLocale } from 'next-intl/server';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowRight02Icon } from '@hugeicons/core-free-icons';

import { about, baseURL, home, person, social } from '@/app/resources';
import { getPosts } from '@/app/utils/utils';
import { formatShort, readingTime, sortPosts, sortProjects } from '@/app/utils/format';
import { formatDuration, monthsIn, tidy } from '@/app/utils/dates';
import { jsonLd, personSchema, websiteSchema, SITE, PERSON_ID, WEBSITE_ID } from '@/app/utils/schema';
import { FrameSection, GlassGrid, SectionHead, at, column } from '@/components/site/chrome';
import { Reveal } from '@/components/site/Reveal';
import { Socials } from '@/components/site/Socials';
import { HeroSlide } from '@/components/home/HeroSlide';
import { NowWidgets } from '@/components/home/NowWidgets';
import { Principles } from '@/components/home/Principles';
import { Experience, type Company } from '@/components/home/Experience';
import { ProjectCard } from '@/components/home/ProjectCard';
import { SkillsStage } from '@/components/home/SkillsStage';
import { PostRows } from '@/components/home/PostRows';
import { CodingActivity } from '@/components/home/CodingActivity';
import { ContactForm, CopyEmailAction } from '@/components/home/Contact';
import { GlassLink } from '@/components/site/GlassLink';

// Re-render daily so "Present" durations stay current.
export const revalidate = 86400;

export async function generateMetadata() {
	const title = home.title;
	const description = home.description;
	const ogImage = `https://${baseURL}/og?title=${encodeURIComponent(title)}`;
	return {
		title: { absolute: title },
		description,
		alternates: { canonical: `https://${baseURL}` },
		openGraph: { title, description, type: 'profile', firstName: 'Dharmik', lastName: 'Gohil', url: `https://${baseURL}`, images: [{ url: ogImage, alt: title }] },
		twitter: { card: 'summary_large_image', title, description, images: [ogImage] },
	};
}


export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
	const { locale } = await params;
	setRequestLocale(locale);
	const projects = sortProjects(getPosts(['src', 'app', '[locale]', 'work', 'projects', locale]));
	const posts = sortPosts(getPosts(['src', 'app', '[locale]', 'blog', 'posts', locale]));
	const latest = posts[0];

	// Consecutive roles at one company become one entry, as LinkedIn groups them.
	const companies: Company[] = [];
	for (const e of about.work.experiences) {
		const role = {
			role: e.role,
			type: e.type,
			timeframe: tidy(e.timeframe),
			duration: formatDuration(monthsIn(e.timeframe)),
			location: e.location,
			achievements: e.achievements,
			techStack: e.techStack,
		};
		const prev = companies[companies.length - 1];
		if (prev && prev.company === e.company) prev.roles.push(role);
		else companies.push({ company: e.company, companyUrl: e.companyUrl, logo: e.logo, type: e.type, location: e.location, duration: '', roles: [role] });
	}
	for (const c of companies) {
		const first = c.roles[c.roles.length - 1].timeframe.split(' – ')[0];
		const end = c.roles[0].timeframe.split(' – ')[1] ?? first;
		c.duration = formatDuration(monthsIn(`${first} – ${end}`));
	}
	const school = about.studies.institutions[0];

	return (
		<>
			<script
				type="application/ld+json"
				suppressHydrationWarning
				dangerouslySetInnerHTML={jsonLd(websiteSchema(person), personSchema(person, social), {
					'@type': 'ProfilePage',
					'@id': `${SITE}/#profile`,
					url: SITE,
					name: home.title,
					description: home.description,
					isPartOf: { '@id': WEBSITE_ID },
					mainEntity: { '@id': PERSON_ID },
				})}
			/>

			{/* ── Hero: one promise, then the glass ── */}
			<section className="relative overflow-hidden" aria-labelledby="hero-title">
				<div className={`${column}`}>
					<div className="relative isolate flex min-h-[max(640px,100svh)] flex-col items-center justify-center px-4 pt-32 pb-24 text-center sm:px-6">
						<p className="enter inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-full border border-border bg-surface/60 py-1.5 pr-4 pl-1.5 text-ui text-muted-foreground" style={at(0.2, '12px')}>
							<img src={person.avatar} alt="" width={24} height={24} className="size-6 rounded-full object-cover" />
							<span className="relative flex size-2">
								<span className="absolute inset-0 animate-ping rounded-full bg-live opacity-60 motion-reduce:hidden" />
								<span className="relative size-2 rounded-full bg-live" />
							</span>
							<span>
								<span className="font-medium text-foreground">{person.name}</span> · AI Product Engineer at{' '}
								<a href="https://avestalabs.ai" target="_blank" rel="noreferrer" className="text-foreground underline decoration-border-strong underline-offset-4 hover:decoration-foreground">
									Avesta Labs
								</a>
							</span>
						</p>
						<h1 id="hero-title" className="mt-8 max-w-[15ch] text-[44px] leading-[0.98] font-semibold tracking-[-0.045em] text-balance text-foreground sm:text-[clamp(56px,7.4vw,104px)]">
							<span className="enter -m-6 block p-6" style={at(0.4)}>
								Agentic AI that holds up <span className="text-muted-foreground">in production.</span>
							</span>
						</h1>
						<p className="enter mt-6 max-w-[46ch] text-lead text-balance text-muted-foreground sm:text-[19px] sm:leading-relaxed" style={at(0.6, '12px')}>
							{home.headline} Agentic RAG, multi-agent workflows and evaluation, from {person.location.split(',')[0]}.
						</p>
						<div className="relative isolate mt-12 flex w-full flex-col items-center gap-10">
							<GlassGrid cols={17} rows={8} className="enter-fade" />
							<div className="enter flex w-full justify-center" style={at(0.75, '12px')}>
								<HeroSlide />
							</div>
							<div className="enter flex flex-wrap items-center justify-center gap-3" style={at(0.9, '12px')}>
								<GlassLink href="/#contact" size="lg" tint={0.3} icon={<HugeiconsIcon icon={ArrowRight02Icon} />}>Get in touch</GlassLink>
								<Socials size="lg" material="clear" />
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* ── Now: widgets over a wallpaper ── */}
			<FrameSection inner="p-2 sm:p-3" labelledBy="now-title">
				<h2 id="now-title" className="sr-only">
					Now
				</h2>
				<NowWidgets
					months={monthsIn(about.work.experiences[0].timeframe)}
					projectCount={projects.length}
					postCount={posts.length}
					latest={latest ? { title: latest.metadata.title, href: `/blog/${latest.slug}`, minutes: readingTime(latest.content), date: formatShort(latest.metadata.publishedAt) } : undefined}
				/>
			</FrameSection>

			{/* ── 01 Summary ── */}
			<FrameSection id="summary" inner="px-6 py-24 sm:px-10 md:py-32" labelledBy="summary-title">
				<div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
					<Reveal className="flex flex-col gap-6">
						<SectionHead index="01 · Summary" id="summary-title" title={<>Engineering mindset for how it&apos;s built. Product mindset for why.</>} />
						<p className="text-body leading-relaxed text-pretty text-muted-foreground">
							My work spans agentic RAG, multi-agent workflows and evaluation: turning scattered company knowledge into answers AI agents can act on and trace back to the source. Most recently I
							co-built{' '}
							<a className="text-foreground underline decoration-brand/60 underline-offset-4 hover:decoration-brand" href="https://www.ingestiq.ai" target="_blank" rel="noreferrer">
								IngestIQ.ai
							</a>
							, a platform that turns unstructured data into AI-ready knowledge through intelligent parsing, semantic chunking, embeddings, hybrid search and MCP-powered retrieval.
						</p>
						<p className="text-body leading-relaxed text-pretty text-muted-foreground">
							Systems should stay scalable, observable and maintainable, from distributed ingestion pipelines to retrieval and evaluation frameworks. What ships should be accurate, measurable and
							worth paying for. Outside work I&apos;m usually trying new foundation models, reading ML papers, reverse engineering developer tools and building side projects.
						</p>
					</Reveal>
					<Reveal delay={0.1}>
						<Principles />
					</Reveal>
				</div>
			</FrameSection>

			{/* ── 02 Experience ── */}
			<FrameSection id="experience" inner="px-6 py-24 sm:px-10 md:py-32" labelledBy="experience-title">
				<Reveal className="flex flex-col gap-12">
					<SectionHead index="02 · Experience" id="experience-title" title="Where I've shipped" lead="Two years at Avesta, from intern to building its AI platform." />
					<Experience companies={companies} />
					<div className="flex flex-col gap-5 border-t border-border pt-10">
						<h3 className="font-mono text-caption tracking-wide text-muted-foreground uppercase">Education</h3>
						<div className="flex gap-4 sm:gap-5">
							<span className="grid size-12 shrink-0 place-items-center overflow-hidden rounded-xl border border-border bg-white sm:size-14">
								<img src={school.logo} alt="" width={56} height={56} className="size-full object-contain p-1" />
							</span>
							<div className="min-w-0">
								<p className="text-[17px] leading-snug font-semibold tracking-[-0.01em] text-foreground sm:text-[19px]">{school.name}</p>
								<p className="text-body-sm text-muted-foreground">{school.degree}</p>
								<p className="text-body-sm text-muted-foreground">{tidy(school.timeframe)}</p>
								<p className="text-body-sm text-muted-foreground">Grade: 8.37 / 10 CGPA</p>
							</div>
						</div>
					</div>
				</Reveal>
			</FrameSection>

			{/* ── 03 Projects ── */}
			<FrameSection id="projects" inner="px-3 py-24 sm:px-4 md:py-32" labelledBy="projects-title">
				<Reveal className="flex flex-col gap-12">
					<div className="px-3 sm:px-6">
						<SectionHead
							index="03 · Projects"
							id="projects-title"
							title="Things I built in public"
							lead="Every one has public source code. Hold a glass button and drag it."
							action={
								<GlassLink href="/work" size="lg" tint={0.3} icon={<HugeiconsIcon icon={ArrowRight02Icon} />}>All projects</GlassLink>
							}
						/>
					</div>
					<div className="grid gap-3 md:grid-cols-2">
						{projects.slice(0, 5).map((p, i) => (
							<ProjectCard key={p.slug} project={p} wide={i === 0} />
						))}
					</div>
				</Reveal>
			</FrameSection>

			{/* ── 04 Skills ── */}
			<FrameSection id="skills" inner="py-24 md:py-32" labelledBy="skills-title">
				<Reveal className="flex flex-col gap-10">
					<div className="px-6 sm:px-10">
						<SectionHead index="04 · Skills" id="skills-title" title="The stack" lead="From the model call to the queue behind it." />
					</div>
					<SkillsStage />
				</Reveal>
			</FrameSection>

			{/* ── 05 Writing ── */}
			<FrameSection id="writing" inner="px-6 py-24 sm:px-10 md:py-32" labelledBy="writing-title">
				<Reveal className="flex flex-col gap-10">
					<SectionHead
						index="05 · Writing"
						id="writing-title"
						title="Notes from the build"
						lead="What I learn shipping RAG and agents, written up so you don't have to learn it the hard way."
						action={
							<GlassLink href="/blog" size="lg" tint={0.3} icon={<HugeiconsIcon icon={ArrowRight02Icon} />}>All writing</GlassLink>
						}
					/>
					<PostRows posts={posts} limit={3} summaries={false} />
				</Reveal>
			</FrameSection>

			{/* ── 06 Activity ── */}
			<FrameSection id="activity" inner="px-6 py-24 sm:px-10 md:py-32" labelledBy="activity-title">
				<Reveal className="flex flex-col gap-10">
					<SectionHead index="06 · Activity" id="activity-title" title="Commits, most days" />
					<CodingActivity />
				</Reveal>
			</FrameSection>

			{/* ── 07 Contact: an inset panel of colour the glass bends ── */}
			<FrameSection id="contact" inner="p-2 sm:p-3" labelledBy="contact-title">
				<div data-theme="dark" className="relative isolate overflow-hidden rounded-[32px] bg-[#0b1030] px-6 py-24 [color-scheme:dark] sm:px-12 md:py-32">
					<div aria-hidden className="absolute inset-0 -z-20">
						<span className="absolute -top-24 -left-16 size-80 rounded-full bg-[#22d3ee]" />
						<span className="absolute -top-32 right-4 size-72 rounded-full bg-[#a855f7]" />
						<span className="absolute -right-20 -bottom-28 size-96 rounded-full bg-[#ec4899]" />
						<span className="absolute -bottom-40 left-24 size-80 rounded-full bg-[#1d4ed8]" />
					</div>
					<div aria-hidden className="absolute inset-0 -z-10 bg-black/40" />
					<div className="mx-auto grid max-w-[1040px] items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
						<div className="flex flex-col items-center gap-6 text-center lg:items-start lg:text-left">
							<p className="font-mono text-caption text-white/70">07 · Contact</p>
							<h2 id="contact-title" className="text-[40px] leading-[1.02] font-semibold tracking-[-0.04em] text-balance text-white sm:text-[56px]">
								Let&apos;s build something that works.
							</h2>
							<p className="max-w-[44ch] text-lead text-pretty text-white/75">
								I&apos;m always happy to connect with engineers, researchers and founders building ambitious AI products. Send a note and I&apos;ll get back to you.
							</p>
							<div className="mt-2 flex flex-col items-center gap-4 lg:items-start">
								<p className="text-ui font-medium text-white/60">Rather email? Copy my address:</p>
								<CopyEmailAction />
							</div>
						</div>
						<ContactForm />
					</div>
				</div>
			</FrameSection>
		</>
	);
}
