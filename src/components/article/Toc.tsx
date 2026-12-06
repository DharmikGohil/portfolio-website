'use client';

import { useEffect, useState } from 'react';

/** On this page: the heading being read is marked as the page scrolls. */
export function Toc({ items }: { items: { id: string; text: string; level: 2 | 3 }[] }) {
    const [active, setActive] = useState<string | null>(null);
    useEffect(() => {
        const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
        const io = new IntersectionObserver(
            (entries) => {
                const seen = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
                if (seen[0]) setActive(seen[0].target.id);
            },
            { rootMargin: '-15% 0px -70% 0px' },
        );
        els.forEach((el) => io.observe(el));
        return () => io.disconnect();
    }, [items]);
    if (items.length < 3) return null;
    return (
        <nav aria-label="On this page" className="sticky top-28 hidden max-h-[calc(100svh-9rem)] overflow-y-auto xl:block">
            <p className="mb-3 font-mono text-micro text-faint">On this page</p>
            <ul className="flex flex-col gap-1 border-l border-border">
                {items.map((i) => (
                    <li key={i.id}>
                        <a
                            href={`#${i.id}`}
                            aria-current={active === i.id ? 'location' : undefined}
                            className={`-ml-px block border-l py-1 text-ui leading-snug transition-colors duration-150 ${i.level === 3 ? 'pl-6' : 'pl-3.5'} ${
                                active === i.id ? 'border-brand text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground'
                            }`}
                        >
                            {i.text}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
