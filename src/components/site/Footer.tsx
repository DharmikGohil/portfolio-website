import Link from 'next/link';

import { person } from '@/app/resources/content';

import { Rivets, column } from './chrome';
import { CopyEmail } from './CopyEmail';
import { Wordmark } from './Header';
import { Socials } from './Socials';

const head = 'pb-3 text-caption font-medium text-foreground';
const link = 'text-ui text-muted-foreground transition-colors duration-150 hover:text-foreground';

export function Footer() {
    const year = new Date().getFullYear();
    return (
        <footer className="w-full border-t border-rail">
            <div className={`${column} grid gap-10 px-6 pt-14 pb-12 sm:grid-cols-2 sm:px-10 lg:grid-cols-[1.6fr_1fr_1fr]`}>
                <Rivets />
                <div className="flex flex-col items-start gap-5">
                    <Link href="/" className="text-foreground">
                        <Wordmark className="text-[1.5rem]" />
                    </Link>
                    <p className="max-w-[34ch] text-ui leading-relaxed text-muted-foreground">
                        AI Product Engineer in {person.location.split(',')[0]}. Agentic RAG, multi-agent workflows and the evals that prove they work.
                    </p>
                    {/* Something for the toolbar's clear glass to bend: a strip of colour under it. */}
                    <div className="relative isolate -ml-1 flex items-center rounded-full p-1">
                        <span aria-hidden className="absolute inset-y-2 left-6 right-6 -z-10 rounded-full bg-[linear-gradient(90deg,#0a84ff,#8b5cf6,#ff375f,#ff9f0a)] opacity-80 blur-[1px]" />
                        <Socials size="md" material="clear" />
                    </div>
                </div>
                <nav aria-label="Site" className="flex flex-col gap-2">
                    <p className={head}>Site</p>
                    <Link href="/" className={link}>Home</Link>
                    <Link href="/work" className={link}>Work</Link>
                    <Link href="/blog" className={link}>Writing</Link>
                    <Link href="/helpful-stuff" className={link}>Resources</Link>
                    <Link href="/#contact" className={link}>Contact</Link>
                </nav>
                <div className="flex flex-col items-start gap-2">
                    <p className={head}>Say hello</p>
                    <p className="max-w-[28ch] text-ui leading-relaxed text-muted-foreground">Engineers, researchers and founders building ambitious AI products: write any time.</p>
                    <CopyEmail size="md" tint={0.3} className="mt-2" />
                </div>
            </div>
            <div className="border-t border-rail">
                <div className={`${column} flex flex-wrap items-center justify-between gap-3 px-6 py-5 text-caption text-faint sm:px-10`}>
                    <Rivets />
                    <p>
                        © {year} {person.name}
                    </p>
                    <p>
                        Glass by{' '}
                        <a href="https://github.com/bilalgursen/liquid-glass" target="_blank" rel="noreferrer" className="text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">
                            Liquid Glass UI
                        </a>{' '}
                        · <span className="font-mono">Next.js · React 19 · WebGL2</span>
                    </p>
                </div>
            </div>
        </footer>
    );
}
