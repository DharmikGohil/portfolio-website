import { skills } from '@/app/resources/skills';

/** One row of the stack, twice over so the loop is seamless. Hovering a row holds it still. */
function Row({ items, seconds, reverse = false }: { items: (typeof skills)[number]['items']; seconds: number; reverse?: boolean }) {
    // Enough pills that one copy is wider than the column, so the loop never shows a gap.
    const base = Array.from({ length: Math.ceil(12 / items.length) }, () => items).flat();
    const pills = (copy: number) =>
        base.map((s, i) => (
            <li
                key={`${copy}-${i}`}
                className="flex shrink-0 items-center gap-2 rounded-full border border-border bg-surface px-4 py-2.5 text-body-sm font-medium whitespace-nowrap text-foreground transition-[translate,border-color,background-color] duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:bg-muted"
            >
                {typeof s.icon === 'string' ? <img src={s.icon} alt="" width={16} height={16} loading="lazy" className={`size-4 ${s.whiteMark ? 'invert dark:invert-0' : ''}`} /> : <s.icon size={16} />}
                {s.name}
            </li>
        ));
    return (
        <div className="group/row overflow-hidden py-0.5">
            <ul
                className="marquee-track flex w-max gap-3 pr-3 group-hover/row:[animation-play-state:paused]"
                style={{ '--marquee-duration': `${seconds}s`, '--marquee-direction': reverse ? 'reverse' : 'normal' } as React.CSSProperties}
            >
                {pills(0)}
                {pills(1)}
            </ul>
        </div>
    );
}

/** The stack as slow rows sliding past in alternate directions. Reduced motion stops them. */
export function SkillsStage() {
    return (
        <div className="relative flex flex-col gap-3 py-6">
            <div aria-hidden className="edge-fade flex flex-col gap-3">
                {skills.map((g, i) => (
                    <Row key={g.category} items={g.items} seconds={46 + i * 7} reverse={i % 2 === 1} />
                ))}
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
