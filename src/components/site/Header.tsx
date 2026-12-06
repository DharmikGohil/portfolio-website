'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import { Menu01Icon, MoonStarIcon, Search01Icon, Sun01Icon } from '@hugeicons/core-free-icons';

import { GlassButton, GlassLens } from '@/components/liquid-glass';
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuSeparator, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu';

import { openPalette } from './palette-bus';
import { turnTheme, useTheme, warmTheme } from './theme';

export const NAV = [
    { href: '/', label: 'Home' },
    { href: '/work', label: 'Work' },
    { href: '/blog', label: 'Writing' },
    { href: '/helpful-stuff', label: 'Resources' },
] as const;

function current(pathname: string) {
    const p = pathname.replace(/^\/en(?=\/|$)/, '') || '/';
    if (p === '/') return '/';
    return NAV.find((n) => n.href !== '/' && p.startsWith(n.href))?.href ?? null;
}

/** The name as written in the header: first name light, last name heavy, run together. */
export function Wordmark({ className = '' }: { className?: string }) {
    return (
        <span className={`text-[1.1875rem] leading-none tracking-[-0.035em] ${className}`}>
            <span className="font-light">Dharmik</span>
            <span className="font-semibold">Gohil</span>
        </span>
    );
}

function ThemeToggle() {
    const theme = useTheme();
    return (
        <GlassButton
            size="md"
            tint={0.25}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="w-10 !px-0"
            onPointerEnter={warmTheme}
            onFocus={warmTheme}
            onClick={(event) => turnTheme(theme === 'dark' ? 'light' : 'dark', event.currentTarget)}
        >
            <HugeiconsIcon icon={theme === 'dark' ? Sun01Icon : MoonStarIcon} />
        </GlassButton>
    );
}

/** The dock: one lens that travels between the pages. */
function Dock({ value }: { value: string | null }) {
    return (
        <nav aria-label="Main" className="hidden md:block">
            <div role="tablist" aria-label="Pages" className="relative isolate flex items-center gap-0.5 rounded-full border border-border bg-surface/70 p-1 shadow-[0_8px_30px_-12px_rgb(0_0_0/0.25)]">
                <GlassLens value={value} />
                {NAV.map((n) => {
                    const on = n.href === value;
                    return (
                        <Link
                            key={n.href}
                            href={n.href}
                            role="tab"
                            aria-selected={on}
                            aria-current={on ? 'page' : undefined}
                            className={`relative flex h-9 items-center rounded-full px-4 text-ui font-medium ${
                                on ? 'text-background [[data-glass-traveling]_&]:text-muted-foreground' : 'text-muted-foreground hover:text-foreground'
                            }`}
                        >
                            {on && <span data-glass-highlight className="absolute inset-0 rounded-full bg-foreground [[data-glass-moving]_&]:opacity-0" />}
                            <span className="relative z-20">{n.label}</span>
                        </Link>
                    );
                })}
            </div>
        </nav>
    );
}

/** Phones: the pages in a menu that grows out of its button. */
function PhoneMenu() {
    const router = useRouter();
    return (
        <div className="md:hidden">
            <GlassMenu>
                <GlassMenuTrigger aria-label="Open menu" className="h-10 w-10 !px-0">
                    <HugeiconsIcon icon={Menu01Icon} />
                </GlassMenuTrigger>
                <GlassMenuContent side="bottom" align="end">
                    {NAV.map((n) => (
                        <GlassMenuItem key={n.href} onSelect={() => router.push(n.href)}>
                            {n.label}
                        </GlassMenuItem>
                    ))}
                    <GlassMenuSeparator />
                    <GlassMenuItem onSelect={() => router.push("/#contact")}>Contact</GlassMenuItem>
                </GlassMenuContent>
            </GlassMenu>
        </div>
    );
}

export function Header() {
    const pathname = usePathname() ?? '/';
    const value = current(pathname);
    const [mac, setMac] = useState(true);
    useEffect(() => setMac(/Mac|iPhone|iPad/.test(navigator.platform)), []);

    return (
        <>
            {/* What the header's glass bends at the top of the page: the page fading into the bar. */}
            <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-40 h-24 bg-[linear-gradient(to_bottom,var(--background)_20%,transparent)]" />
            <header className="fixed inset-x-0 top-0 z-50">
                <div className="mx-auto flex h-[72px] w-[calc(100%-2rem)] max-w-[1180px] items-center justify-between gap-4 sm:w-[calc(100%-3rem)]">
                    <Link href="/" aria-label="Dharmik Gohil, home" className="press flex shrink-0 items-center gap-2.5 text-foreground">
                        <span aria-hidden className="relative size-7 overflow-hidden rounded-full ring-1 ring-border">
                            <img src="/images/avatar.png" alt="" width={28} height={28} className="size-full object-cover" />
                        </span>
                        <Wordmark />
                    </Link>
                    <Dock value={value} />
                    <div className="flex items-center gap-2">
                        <GlassButton
                            size="md"
                            tint={0.25}
                            onClick={() => openPalette()}
                            aria-label="Search the site"
                            aria-keyshortcuts={mac ? 'Meta+K' : 'Control+K'}
                            icon={<HugeiconsIcon icon={Search01Icon} />}
                            iconPosition="start"
                            className="!px-0 w-10 sm:w-auto sm:!px-4"
                        >
                            <span className="hidden items-center gap-2 sm:inline-flex">
                                Search
                                <kbd className="font-mono text-micro text-muted-foreground">{mac ? '⌘K' : 'Ctrl K'}</kbd>
                            </span>
                        </GlassButton>
                        <ThemeToggle />
                        <PhoneMenu />
                    </div>
                </div>
            </header>
        </>
    );
}
