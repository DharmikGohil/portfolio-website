import type { CSSProperties, ReactNode } from 'react';

// The frame is lines: rails at the column edges, full-bleed dividers, a rivet where they cross.
// The glass belongs to the controls, never to the frame.

/** The column every page shares, header to footer, with rails on both sides. */
export const column = 'relative mx-auto w-[calc(100%-2rem)] max-w-[1180px] border-x border-rail sm:w-[calc(100%-3rem)]';

const rivetAt: Record<'tl' | 'tr' | 'bl' | 'br', CSSProperties> = {
    tl: { left: -0.5, top: -0.5, translate: '-50% -50%' },
    tr: { right: -0.5, top: -0.5, translate: '50% -50%' },
    bl: { left: -0.5, bottom: -0.5, translate: '-50% 50%' },
    br: { right: -0.5, bottom: -0.5, translate: '50% 50%' },
};

/** Rivets on the corners of the nearest positioned box. */
export function Rivets({ at = ['tl', 'tr'] }: { at?: (keyof typeof rivetAt)[] }) {
    return (
        <>
            {at.map((k) => (
                <i key={k} aria-hidden className="rivet" style={rivetAt[k]} />
            ))}
        </>
    );
}

/** A full-bleed divider with the column inside it and rivets where the rails meet it. */
export function FrameSection({
    children,
    id,
    className = '',
    inner = '',
    labelledBy,
}: {
    children: ReactNode;
    id?: string;
    className?: string;
    inner?: string;
    labelledBy?: string;
}) {
    return (
        <section id={id} aria-labelledby={labelledBy} className={`border-t border-rail ${className}`}>
            <div className={`${column} ${inner}`}>
                <Rivets />
                {children}
            </div>
        </section>
    );
}

/** Small mono label: "01", "Fig 0.2". */
export function Eyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
    return <p className={`font-mono text-caption text-muted-foreground ${className}`}>{children}</p>;
}

/** A section's heading row: a numbered eyebrow, the title and an optional action. */
export function SectionHead({
    index,
    title,
    id,
    lead,
    action,
}: {
    index: string;
    title: ReactNode;
    id?: string;
    lead?: ReactNode;
    action?: ReactNode;
}) {
    return (
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex max-w-2xl flex-col gap-4">
                <Eyebrow>{index}</Eyebrow>
                <h2 id={id} className="text-[32px] leading-[1.06] font-semibold tracking-[-0.035em] text-balance text-foreground sm:text-[44px]">
                    {title}
                </h2>
                {lead && <p className="max-w-[56ch] text-lead text-pretty text-muted-foreground">{lead}</p>}
            </div>
            {action && <div className="shrink-0">{action}</div>}
        </div>
    );
}

/** Entrance delay (and, for blocks, a shorter rise than the default 20%). */
export const at = (d: number, rise?: string) => ({ '--d': `${d}s`, ...(rise ? { '--rise': rise } : {}) }) as CSSProperties;

/** A fine grid on the page's own colour, fading out from its middle: something for clear glass to bend. */
export function GlassGrid({ cols = 13, rows = 7, cell = 40, className = '' }: { cols?: number; rows?: number; cell?: number; className?: string }) {
    const fade = (c: number, r: number) => {
        const d = Math.hypot((c - (cols - 1) / 2) / (cols / 2), (r - (rows - 1) / 2) / (rows / 2));
        return Math.min(1, Math.max(0, (1 - d) / 0.45));
    };
    return (
        <div
            aria-hidden
            className={`pointer-events-none absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 ${className}`}
            style={{ gridTemplateColumns: `repeat(${cols}, ${cell}px)` }}
        >
            {Array.from({ length: cols * rows }, (_, i) => (
                <span key={i} className="relative" style={{ width: cell, height: cell, opacity: fade(i % cols, Math.floor(i / cols)) }}>
                    <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
                    <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
                </span>
            ))}
        </div>
    );
}
