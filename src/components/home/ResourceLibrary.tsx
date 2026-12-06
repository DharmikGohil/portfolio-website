'use client';

import { useState } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowUpRight01Icon, Book02Icon, BookOpen01Icon, CodeIcon, LibraryIcon, SparklesIcon } from '@hugeicons/core-free-icons';

import { GlassSearch, type GlassSearchLayer } from '@/components/liquid-glass/glass-search';
import { GlassSelect } from '@/components/liquid-glass/glass-select';
import type { Resource } from '@/app/resources/helpful';

const ICONS = [SparklesIcon, BookOpen01Icon, CodeIcon, Book02Icon, LibraryIcon];

/**
 * The library: a glass search field that looks in every category at once (left empty, the first
 * categories bud off it as droplets; typed in, it grows into its results), and below it the
 * whole list, narrowed by a select whose list stretches out of its button.
 */
export function ResourceLibrary({ resources, categories }: { resources: Resource[]; categories: readonly string[] }) {
    const [category, setCategory] = useState<string>('all');
    const layers: GlassSearchLayer[] = categories.map((c, i) => ({
        value: c,
        label: c,
        icon: <HugeiconsIcon icon={ICONS[i % ICONS.length]} />,
        items: resources.filter((r) => r.category === c).map((r) => ({ value: r.link, label: r.title, description: `${r.type} · ${r.by}`, keywords: [r.type, r.by, r.description] })),
    }));
    const groups = categories.filter((c) => category === 'all' || c === category).map((c) => ({ name: c, items: resources.filter((r) => r.category === c) }));

    return (
        <div className="flex flex-col gap-10">
            {/* Something for the clear field to bend: the page's fine lines behind it. */}
            <div className="relative isolate flex flex-col gap-3 rounded-[28px] bg-[repeating-linear-gradient(0deg,var(--border)_0_1px,transparent_1px_28px)] px-4 py-10 sm:flex-row sm:items-start sm:justify-center sm:px-8">
                <GlassSearch
                    label="Search the library"
                    placeholder={`Search ${resources.length} resources`}
                    className="w-full sm:max-w-md"
                    empty="Nothing by that name yet"
                    layers={layers}
                    onAction={(item) => {
                        window.open(item.value, '_blank', 'noopener');
                    }}
                />
                <GlassSelect
                    label="Category"
                    className="w-full sm:w-60"
                    value={category}
                    onValueChange={(v) => setCategory(v ?? 'all')}
                    options={[{ value: 'all', label: 'Every category' }, ...categories.map((c) => ({ value: c, label: c }))]}
                />
            </div>

            {groups.map((g) => (
                <section key={g.name} aria-labelledby={`cat-${g.name}`} className="flex flex-col gap-4">
                    <h2 id={`cat-${g.name}`} className="flex items-baseline gap-3 text-title font-semibold tracking-[-0.02em] text-foreground">
                        {g.name}
                        <span className="font-mono text-caption font-normal text-faint">{g.items.length}</span>
                    </h2>
                    <ul className="grid gap-2 md:grid-cols-2">
                        {g.items.map((r) => (
                            <li key={r.link}>
                                <a href={r.link} target="_blank" rel="noreferrer" className="group flex h-full items-start justify-between gap-4 rounded-[22px] border border-border bg-surface/50 p-5 transition-colors duration-150 hover:bg-muted">
                                    <span className="flex min-w-0 flex-col gap-1">
                                        <span className="text-body font-semibold text-foreground">{r.title}</span>
                                        <span className="text-caption text-muted-foreground">{r.by}</span>
                                        <span className="mt-1 text-body-sm text-pretty text-muted-foreground">{r.description}</span>
                                    </span>
                                    <span className="flex shrink-0 flex-col items-end gap-3">
                                        <span className="rounded-full bg-muted px-2 py-0.5 font-mono text-micro text-muted-foreground">{r.type}</span>
                                        <HugeiconsIcon icon={ArrowUpRight01Icon} className="size-4 text-faint transition-[color,translate] duration-150 group-hover:text-foreground motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
                                    </span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </section>
            ))}
        </div>
    );
}
