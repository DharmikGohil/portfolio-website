import Link from 'next/link';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowUpRight01Icon, GithubIcon } from '@hugeicons/core-free-icons';

import { GlassBadge } from '@/components/liquid-glass';
import { liveWord, splitTitle, type Project } from '@/app/utils/format';
import { GlassLink } from '@/components/site/GlassLink';

const BADGE: Record<string, string> = { Live: 'bg-[#0f8a4f]', npm: 'bg-[#cb3837]', Docs: 'bg-[#3a3896]' };

/**
 * A project: its real screenshot with clear glass laid on it (the buttons bend the picture, the
 * badge's word flows through glass), then what it is and what it is made of.
 */
export function ProjectCard({ project, wide = false }: { project: Project; wide?: boolean }) {
    const { name, tagline } = splitTitle(project.metadata.title);
    const cover = project.metadata.image || project.metadata.images?.[0];
    const href = `/work/${project.slug}`;
    const word = liveWord(project);
    return (
        <article className={`group relative flex min-w-0 flex-col overflow-hidden rounded-[28px] bg-stage ${wide ? 'md:col-span-2 md:grid md:grid-cols-[3fr_2fr]' : ''}`}>
            <div className="relative isolate z-10 overflow-hidden">
                {cover ? (
                    <Link href={href} tabIndex={-1} aria-hidden className="block">
                        <img
                            src={cover}
                            alt=""
                            width={1440}
                            height={900}
                            loading="lazy"
                            decoding="async"
                            className={`w-full object-cover object-top transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.025] ${wide ? 'aspect-[16/10] md:h-full md:aspect-auto' : 'aspect-[16/10]'}`}
                        />
                    </Link>
                ) : (
                    <div className="aspect-[16/10] w-full bg-[linear-gradient(135deg,#5e5ce6,#8b5cf6,#ff375f)]" />
                )}
                {word && <GlassBadge className={`absolute top-4 left-4 ${BADGE[word]}`}>{word}</GlassBadge>}
                <div className="absolute right-3 bottom-3 flex gap-2">
                    {project.metadata.live && (
                        <GlassLink href={project.metadata.live} aria-label={`${project.metadata.liveLabel || 'Live'}: ${name}`} external size="md" tint={0.3} icon={<HugeiconsIcon icon={ArrowUpRight01Icon} />}>{project.metadata.liveLabel || 'Live'}</GlassLink>
                    )}
                    {project.metadata.github && (
                        <GlassLink href={project.metadata.github} external size="md" tint={0.3} className="w-10 !px-0" aria-label={`Source code of ${name}`}><HugeiconsIcon icon={GithubIcon} /></GlassLink>
                    )}
                </div>
            </div>
            <div className={`flex flex-1 flex-col gap-3 px-6 pt-5 pb-6 sm:px-7 ${wide ? 'md:justify-center md:p-10' : ''}`}>
                <h3 className={`${wide ? 'text-[26px] sm:text-[30px]' : 'text-[20px]'} leading-tight font-semibold tracking-[-0.025em] text-foreground`}>
                    <Link href={href} className="after:absolute after:inset-0 after:z-0 focus-visible:outline-none [&:focus-visible]:underline">
                        {name}
                    </Link>
                </h3>
                <p className={`${wide ? 'text-lead' : 'text-body-sm'} text-pretty text-muted-foreground ${wide ? '' : 'line-clamp-3'}`}>{tagline || project.metadata.summary}</p>
                {project.metadata.stack && project.metadata.stack.length > 0 && (
                    <ul aria-label="Stack" className="mt-auto flex flex-wrap gap-1.5 pt-2">
                        {project.metadata.stack.slice(0, wide ? 6 : 4).map((t) => (
                            <li key={t} className="rounded-full border border-border bg-background/60 px-2.5 py-1 font-mono text-micro text-muted-foreground">
                                {t}
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </article>
    );
}
