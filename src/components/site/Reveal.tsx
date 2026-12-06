'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

/** Rises in, out of a blur, the first time it reaches the screen. Reduced motion: just there. */
export function Reveal({ children, delay = 0, className = '', as: Tag = 'div' }: { children: ReactNode; delay?: number; className?: string; as?: 'div' | 'li' | 'article' }) {
    const ref = useRef<HTMLDivElement>(null);
    const [state, setState] = useState<'idle' | 'hidden' | 'shown'>('idle');
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        if (r.top < innerHeight * 0.92) return setState('shown');
        setState('hidden');
        const io = new IntersectionObserver(
            (entries) => {
                if (entries.some((e) => e.isIntersecting)) {
                    setState('shown');
                    io.disconnect();
                }
            },
            { rootMargin: '0px 0px -8% 0px' },
        );
        io.observe(el);
        return () => io.disconnect();
    }, []);
    const El = Tag as 'div';
    return (
        <El ref={ref} data-reveal={state} className={className} style={{ '--d': `${delay}s` } as CSSProperties}>
            {children}
        </El>
    );
}
