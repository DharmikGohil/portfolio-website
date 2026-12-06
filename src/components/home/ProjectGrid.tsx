'use client';

import { useState } from 'react';

import { GlassTabs } from '@/components/liquid-glass';
import type { Project } from '@/app/utils/format';

import { ProjectCard } from './ProjectCard';

const FILTERS = [
    { value: 'all', label: 'All' },
    { value: 'live', label: 'Running' },
    { value: 'code', label: 'Code' },
] as const;
type Filter = (typeof FILTERS)[number]['value'];

/** Every project, filtered by a lens: all of them, the ones you can open, the ones that are code. */
export function ProjectGrid({ projects }: { projects: Project[] }) {
    const [filter, setFilter] = useState<Filter>('all');
    const shown = projects.filter((p) => (filter === 'all' ? true : filter === 'live' ? !!p.metadata.live && !/github\.com/.test(p.metadata.live) : !p.metadata.live || /github\.com/.test(p.metadata.live)));
    return (
        <div className="flex flex-col gap-8">
            <div className="px-3 sm:px-6">
                <GlassTabs aria-label="Filter projects" size="lg" value={filter} onValueChange={(v) => v && setFilter(v as Filter)} options={FILTERS.map((f) => ({ ...f }))} />
            </div>
            <div className="grid gap-3 md:grid-cols-2">
                {shown.map((p, i) => (
                    <ProjectCard key={p.slug} project={p} wide={filter === 'all' && i === 0} />
                ))}
            </div>
        </div>
    );
}
