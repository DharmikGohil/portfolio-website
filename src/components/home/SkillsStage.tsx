import { GlassCard } from '@/components/liquid-glass';
import { skills } from '@/app/resources/skills';

/** One row of the stack, twice over so the loop is seamless. */
function Row({ items, seconds, reverse = false }: { items: (typeof skills)[number]['items']; seconds: number; reverse?: boolean }) {
    // Enough pills that one copy is wider than the column, so the loop never shows a gap.
    const base = Array.from({ length: Math.ceil(12 / items.length) }, () => items).flat();
    const pills = (copy: number) =>
        base.map((s, i) => (
            <li key={`${copy}-${i}`} className="flex shrink-0 items-center gap-2 rounded-full border border-border bg-surface px-4 py-2.5 text-body-sm font-medium whitespace-nowrap text-foreground">
                {typeof s.icon === 'string' ? <img src={s.icon} alt="" width={16} height={16} loading="lazy" className="size-4" /> : s.icon ? <s.icon size={16} aria-hidden /> : <span aria-hidden className="size-1.5 rounded-full bg-brand" />}
                {s.name}
            </li>
        ));
    return (
        <div className="overflow-hidden">
            <ul
                className="marquee-track flex w-max gap-3 pr-3"
                style={{ '--marquee-duration': `${seconds}s`, '--marquee-direction': reverse ? 'reverse' : 'normal' } as React.CSSProperties}
            >
                {pills(0)}
                {pills(1)}
            </ul>
        </div>
    );
}

/**
 * The stack as slow rows that run under a card of glass: the card is `live`, so its rim bends
 * the pills as they slide behind it. Reduced motion stops the rows.
 */
export function SkillsStage() {
    const total = skills.reduce((n, g) => n + g.items.length, 0);
    return (
        <div className="relative isolate flex flex-col gap-3 py-6">
            <div aria-hidden className="edge-fade flex flex-col gap-3">
                {skills.map((g, i) => (
                    <Row key={g.category} items={g.items} seconds={46 + i * 7} reverse={i % 2 === 1} />
                ))}
            </div>
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <GlassCard live className="pointer-events-auto flex w-[min(320px,calc(100%-2rem))] flex-col gap-4 p-6">
                    <p className="text-[11px] font-semibold tracking-wide uppercase opacity-60">The stack</p>
                    <p className="text-[44px] leading-none font-semibold tracking-[-0.05em] tabular-nums">{total}</p>
                    <p className="text-[13px] leading-snug font-medium opacity-70">
                        tools across {skills.length} groups. Daily drivers: TypeScript, Python, AWS, LangGraph and MCP.
                    </p>
                </GlassCard>
            </div>
            <div className="sr-only">
                {skills.map((g) => (
                    <p key={g.category}>
                        {g.category}: {g.items.map((s) => s.name).join(', ')}
                    </p>
                ))}
            </div>
        </div>
    );
}
