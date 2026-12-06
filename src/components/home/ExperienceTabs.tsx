'use client';

import { useState, type ReactNode } from 'react';

import { GlassTabs } from '@/components/liquid-glass';

export type Role = {
    key: string;
    tab: string;
    company: string;
    companyUrl?: string;
    logo?: string;
    role: string;
    type?: string;
    timeframe: string;
    duration: string;
    location?: string;
    achievements: ReactNode[];
    techStack: string[];
};

/** One role at a time: the selection travels between them as a lens. */
export function ExperienceTabs({ roles }: { roles: Role[] }) {
    const [value, setValue] = useState(roles[0].key);
    const r = roles.find((x) => x.key === value) ?? roles[0];
    return (
        <div className="flex flex-col gap-8">
            <div className="-mx-1 overflow-x-auto px-1 pb-1">
                <GlassTabs aria-label="Roles" size="lg" value={value} onValueChange={(v) => v && setValue(v)} options={roles.map((x) => ({ value: x.key, label: x.tab }))} />
            </div>
            <article key={r.key} aria-live="polite" className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-14">
                <header className="flex flex-col gap-4">
                    <span className="grid size-14 place-items-center overflow-hidden rounded-2xl border border-border bg-white">
                        {r.logo ? <img src={r.logo} alt="" width={56} height={56} className="size-full object-contain p-1.5" /> : <span className="text-title font-semibold text-neutral-900">{r.company[0]}</span>}
                    </span>
                    <div>
                        <h3 className="text-title font-semibold tracking-[-0.02em] text-foreground">{r.role}</h3>
                        <p className="mt-1 text-body text-muted-foreground">
                            {r.companyUrl ? (
                                <a href={r.companyUrl} target="_blank" rel="noreferrer" className="text-foreground underline decoration-border-strong underline-offset-4 hover:decoration-foreground">
                                    {r.company}
                                </a>
                            ) : (
                                r.company
                            )}
                            {r.type ? ` · ${r.type}` : ''}
                        </p>
                    </div>
                    <dl className="flex flex-col gap-1 font-mono text-caption text-muted-foreground">
                        <div>
                            <dt className="sr-only">When</dt>
                            <dd>{r.timeframe}</dd>
                        </div>
                        <div>
                            <dt className="sr-only">How long</dt>
                            <dd>{r.duration}</dd>
                        </div>
                        {r.location && (
                            <div>
                                <dt className="sr-only">Where</dt>
                                <dd>{r.location}</dd>
                            </div>
                        )}
                    </dl>
                </header>
                <div className="flex flex-col gap-6">
                    <ul className="flex flex-col gap-3.5">
                        {r.achievements.map((a, i) => (
                            <li key={i} className="relative pl-5 text-body leading-relaxed text-pretty text-muted-foreground">
                                <span aria-hidden className="absolute top-[0.7em] left-0 size-1.5 rounded-full bg-brand" />
                                {a}
                            </li>
                        ))}
                    </ul>
                    <ul aria-label="Skills" className="flex flex-wrap gap-1.5">
                        {r.techStack.map((t) => (
                            <li key={t} className="rounded-full border border-border bg-muted px-2.5 py-1 text-caption font-medium text-foreground">
                                {t}
                            </li>
                        ))}
                    </ul>
                </div>
            </article>
        </div>
    );
}
