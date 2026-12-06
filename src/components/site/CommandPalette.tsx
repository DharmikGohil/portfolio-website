'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { HugeiconsIcon } from '@hugeicons/react';
import { BookOpen01Icon, Folder01Icon, GridViewIcon, LibraryIcon } from '@hugeicons/core-free-icons';

import { GlassSearch, type GlassSearchItem, type GlassSearchLayer } from '@/components/liquid-glass/glass-search';

import { onOpenPalette } from './palette-bus';

export type SearchIndex = {
    pages: GlassSearchItem[];
    projects: GlassSearchItem[];
    posts: GlassSearchItem[];
    resources: GlassSearchItem[];
};

/**
 * The site search: ⌘K (or the header's button) summons the kit's Find field over a dimmed page.
 * It looks in four layers at once (pages, projects, writing, resources); left empty for a moment,
 * the layers bud off its end as droplets. A choice opens the page, or the resource in a new tab.
 */
export default function CommandPalette({ index }: { index: SearchIndex }) {
    const [open, setOpen] = useState(false);
    const router = useRouter();
    const box = useRef<HTMLDivElement>(null);

    useEffect(() => onOpenPalette(() => setOpen(true)), []);
    useEffect(() => {
        const key = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                setOpen((o) => !o);
            } else if (e.key === 'Escape') setOpen(false);
        };
        addEventListener('keydown', key);
        return () => removeEventListener('keydown', key);
    }, []);
    useEffect(() => {
        if (!open) return;
        const id = requestAnimationFrame(() => box.current?.querySelector('input')?.focus());
        const prev = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            cancelAnimationFrame(id);
            document.body.style.overflow = prev;
        };
    }, [open]);

    if (!open) return null;

    const icon = (i: typeof GridViewIcon) => <HugeiconsIcon icon={i} />;
    const layers: GlassSearchLayer[] = [
        { value: 'pages', label: 'Pages', icon: icon(GridViewIcon), items: index.pages },
        { value: 'projects', label: 'Projects', icon: icon(Folder01Icon), items: index.projects },
        { value: 'posts', label: 'Writing', icon: icon(BookOpen01Icon), items: index.posts },
        { value: 'resources', label: 'Resources', icon: icon(LibraryIcon), items: index.resources },
    ];

    return createPortal(
        <div className="fixed inset-0 z-[60] flex justify-center px-4 pt-[14vh]" role="presentation">
            <button type="button" aria-label="Close search" tabIndex={-1} onClick={() => setOpen(false)} className="absolute inset-0 cursor-default bg-black/30 dark:bg-black/50" />
            <div ref={box} className="relative w-full max-w-xl">
                <GlassSearch
                    arrive
                    label="Search the site"
                    placeholder="Search projects, writing, resources…"
                    className="w-full"
                    layersAfter={900}
                    empty="Nothing here by that name"
                    layers={layers}
                    onAction={(item) => {
                        setOpen(false);
                        if (/^https?:/.test(item.value)) window.open(item.value, '_blank', 'noopener');
                        else router.push(item.value);
                    }}
                />
                <p className="mt-4 text-center font-mono text-micro text-white/70">↑ ↓ to move · ↵ to open · esc to close</p>
            </div>
        </div>,
        document.body,
    );
}
