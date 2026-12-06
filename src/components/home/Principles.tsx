'use client';

import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion';
import { GlassGrid } from '@/components/site/chrome';

const PRINCIPLES = [
    {
        value: 'measure',
        title: 'Measure before tuning',
        body: 'An agent gets an eval before it gets a better prompt: LLM-as-a-Judge scores, tracked in MLflow, so every change is a number that went up or down.',
    },
    {
        value: 'break',
        title: 'Break it on purpose',
        body: 'Synthetic conversations built with HuggingFace models push agents into the edge cases real users find on day one, before they ever see them.',
    },
    {
        value: 'failures',
        title: 'Let failures write the next version',
        body: 'A refinement loop rewrites agent instructions from eval results and re-runs them. On one launch it replaced 40+ manual test cycles.',
    },
    {
        value: 'fit',
        title: 'Pick the tool that fits',
        body: 'TypeScript most days, Python where the models live. The language and framework follow the problem, not the other way round.',
    },
];

/** How I work, as the kit's block of tiles that part to let one open, over a fine grid it bends. */
export function Principles() {
    return (
        <div className="relative isolate flex min-h-[30rem] w-full items-center justify-center py-8">
            <GlassGrid cols={13} rows={13} />
            <GlassAccordion variant="tiles" defaultValue={['measure']} className="w-full max-w-md">
                {PRINCIPLES.map((p) => (
                    <GlassAccordionItem key={p.value} value={p.value}>
                        <GlassAccordionTrigger>{p.title}</GlassAccordionTrigger>
                        <GlassAccordionContent>{p.body}</GlassAccordionContent>
                    </GlassAccordionItem>
                ))}
            </GlassAccordion>
        </div>
    );
}
