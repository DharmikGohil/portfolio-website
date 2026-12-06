'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowLeft02Icon, ArrowUp02Icon, Link01Icon, Linkedin01Icon, MoreHorizontalIcon, NewTwitterIcon, TextFontIcon } from '@hugeicons/core-free-icons';

import { GlassButtonGroup, GlassButtonGroupItem, GlassButtonGroupSeparator } from '@/components/liquid-glass';
import { GlassDropdownMenu, GlassDropdownMenuContent, GlassDropdownMenuItem, GlassDropdownMenuSeparator, GlassDropdownMenuTrigger } from '@/components/liquid-glass/glass-dropdown-menu';
import { GlassPopover, GlassPopoverContent, GlassPopoverDescription, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover';
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider';
import { Switch } from '@/components/liquid-glass/controls/Switch';
import { toast } from '@/components/liquid-glass/glass-toast';

const KEY = 'dg-reading';
type Reading = { size: number; serif: boolean };

function apply({ size, serif }: Reading) {
    for (const el of document.querySelectorAll<HTMLElement>('.prose-glass')) {
        el.style.setProperty('--reading-size', `${size / 16}rem`);
        el.dataset.face = serif ? 'serif' : 'sans';
    }
}

/** Reading settings: a slider for the text size and a switch for a serif face, unfolded from "Aa". */
function ReadingSettings() {
    const [r, setR] = useState<Reading>({ size: 17, serif: false });
    useEffect(() => {
        try {
            const saved = JSON.parse(localStorage.getItem(KEY) || 'null') as Reading | null;
            if (saved && typeof saved.size === 'number') {
                setR(saved);
                apply(saved);
            }
        } catch {}
    }, []);
    const update = (next: Reading) => {
        setR(next);
        apply(next);
        try {
            localStorage.setItem(KEY, JSON.stringify(next));
        } catch {}
    };
    return (
        <GlassPopover>
            <GlassPopoverTrigger aria-label="Reading settings" className="w-12 !px-0">
                <HugeiconsIcon icon={TextFontIcon} />
            </GlassPopoverTrigger>
            <GlassPopoverContent side="top">
                <GlassPopoverTitle>Reading</GlassPopoverTitle>
                <GlassPopoverDescription>Set the text the way you like it. It stays that way on every article.</GlassPopoverDescription>
                <div className="flex flex-col gap-5 px-1 pt-1 pb-2">
                    <RangeSlider startIcon="minus" endIcon="plus" label="Text size" min={15} max={23} step={1} value={r.size} onChange={(size) => update({ ...r, size })} color="#8b5cf6" />
                    <Switch label="Serif face" checked={r.serif} onChange={(serif) => update({ ...r, serif })} color="#8b5cf6" />
                </div>
            </GlassPopoverContent>
        </GlassPopover>
    );
}

/**
 * The article's dock, floating at the foot of the screen over the text it bends: back, the reading
 * settings, copy the link, share, and back to the top. It comes up once the reader starts reading.
 */
export function ArticleDock({ back, title }: { back: { href: string; label: string }; title: string }) {
    const [shown, setShown] = useState(false);
    useEffect(() => {
        const onScroll = () => setShown(scrollY > 480);
        onScroll();
        addEventListener('scroll', onScroll, { passive: true });
        return () => removeEventListener('scroll', onScroll);
    }, []);

    const url = () => window.location.href.split('#')[0];
    const copy = async () => {
        try {
            await navigator.clipboard.writeText(url());
            toast.success('Link copied', { description: title });
        } catch {
            toast.error('Could not copy the link');
        }
    };
    const share = (to: 'x' | 'linkedin') => {
        const u = encodeURIComponent(url());
        const t = encodeURIComponent(title);
        window.open(to === 'x' ? `https://x.com/intent/post?url=${u}&text=${t}` : `https://www.linkedin.com/sharing/share-offsite/?url=${u}`, '_blank', 'noopener');
    };

    return (
        <div
            className={`fixed inset-x-0 bottom-5 z-40 flex justify-center px-4 transition-[translate,opacity] duration-500 ease-[var(--ease-out)] ${shown ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'}`}
            inert={!shown}
        >
            <div className="flex items-center gap-2">
                <GlassDropdownMenu>
                    <GlassButtonGroup aria-label="Article" size="lg">
                        <GlassButtonGroupItem asChild>
                            <Link href={back.href} aria-label={back.label}>
                                <HugeiconsIcon icon={ArrowLeft02Icon} />
                            </Link>
                        </GlassButtonGroupItem>
                        <GlassButtonGroupSeparator />
                        <GlassButtonGroupItem aria-label="Copy link" onClick={copy}>
                            <HugeiconsIcon icon={Link01Icon} />
                        </GlassButtonGroupItem>
                        <GlassButtonGroupItem aria-label="Back to top" onClick={() => scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}>
                            <HugeiconsIcon icon={ArrowUp02Icon} />
                        </GlassButtonGroupItem>
                        <GlassDropdownMenuTrigger asChild>
                            <GlassButtonGroupItem aria-label="Share">
                                <HugeiconsIcon icon={MoreHorizontalIcon} />
                            </GlassButtonGroupItem>
                        </GlassDropdownMenuTrigger>
                    </GlassButtonGroup>
                    <GlassDropdownMenuContent side="top">
                        <GlassDropdownMenuItem onSelect={() => share('x')}>
                            <HugeiconsIcon icon={NewTwitterIcon} /> Share on X
                        </GlassDropdownMenuItem>
                        <GlassDropdownMenuItem onSelect={() => share('linkedin')}>
                            <HugeiconsIcon icon={Linkedin01Icon} /> Share on LinkedIn
                        </GlassDropdownMenuItem>
                        <GlassDropdownMenuSeparator />
                        <GlassDropdownMenuItem onSelect={copy}>
                            <HugeiconsIcon icon={Link01Icon} /> Copy link
                        </GlassDropdownMenuItem>
                    </GlassDropdownMenuContent>
                </GlassDropdownMenu>
                <ReadingSettings />
            </div>
        </div>
    );
}
