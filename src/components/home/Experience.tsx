'use client';

import { useState, type ReactNode } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowDown01Icon, ArrowUpRight01Icon } from '@hugeicons/core-free-icons';

export type Role = {
    role: string;
    type?: string;
    timeframe: string;
    duration: string;
    location?: string;
    achievements: ReactNode[];
    techStack: string[];
};

export type Company = {
    company: string;
    companyUrl?: string;
    logo?: string;
    /** Whole time at the company, across its roles. */
    duration: string;
    type?: string;
    location?: string;
    roles: Role[];
};

const SHOWN = 3;

function Logo({ c }: { c: Company }) {
    return (
        <span className="grid size-12 shrink-0 place-items-center overflow-hidden rounded-xl border border-border bg-white sm:size-14">
            {c.logo ? <img src={c.logo} alt="" width={56} height={56} className="size-full object-contain p-1.5" /> : <span className="text-title font-semibold text-neutral-900">{c.company[0]}</span>}
        </span>
    );
}

function CompanyName({ c, className = '' }: { c: Company; className?: string }) {
    return c.companyUrl ? (
        <a href={c.companyUrl} target="_blank" rel="noreferrer" className={`group/co inline-flex items-center gap-1 hover:underline hover:underline-offset-4 ${className}`}>
            {c.company}
            <HugeiconsIcon icon={ArrowUpRight01Icon} className="size-3.5 opacity-50 transition-opacity group-hover/co:opacity-100" />
        </a>
    ) : (
        <span className={className}>{c.company}</span>
    );
}

/** What was done in a role: the first few points, the rest behind "show more", then the skills line. */
function Details({ r }: { r: Role }) {
    const [open, setOpen] = useState(false);
    const extra = r.achievements.length - SHOWN;
    const list = open || extra <= 0 ? r.achievements : r.achievements.slice(0, SHOWN);
    return (
        <div className="mt-4 flex flex-col gap-4">
            <ul className="flex max-w-[75ch] flex-col gap-2.5">
                {list.map((a, i) => (
                    <li key={i} className="relative pl-4 text-body-sm leading-relaxed text-pretty text-muted-foreground sm:text-body">
                        <span aria-hidden className="absolute top-[0.72em] left-0 size-1 rounded-full bg-muted-foreground/60" />
                        {a}
                    </li>
                ))}
            </ul>
            {extra > 0 && (
                <button
                    type="button"
                    onClick={() => setOpen((o) => !o)}
                    aria-expanded={open}
                    className="press inline-flex w-fit items-center gap-1 text-ui font-semibold text-foreground/80 hover:text-foreground"
                >
                    {open ? 'Show less' : `Show ${extra} more`}
                    <HugeiconsIcon icon={ArrowDown01Icon} className={`size-4 transition-transform ${open ? 'rotate-180' : ''}`} />
                </button>
            )}
            {r.techStack.length > 0 && (
                <p className="text-body-sm text-muted-foreground">
                    <span className="font-semibold text-foreground">Skills: </span>
                    {r.techStack.join(' · ')}
                </p>
            )}
        </div>
    );
}

function Meta({ children }: { children: ReactNode }) {
    return <p className="text-body-sm text-muted-foreground">{children}</p>;
}

/** One role at its company: the LinkedIn single-position layout. */
function Single({ c }: { c: Company }) {
    const r = c.roles[0];
    return (
        <div className="flex gap-4 sm:gap-5">
            <Logo c={c} />
            <div className="min-w-0 flex-1">
                <h3 className="text-[17px] leading-snug font-semibold tracking-[-0.01em] text-foreground sm:text-[19px]">{r.role}</h3>
                <Meta>
                    <CompanyName c={c} className="text-foreground" />
                    {r.type ? ` · ${r.type}` : ''}
                </Meta>
                <Meta>
                    {r.timeframe} · {r.duration}
                </Meta>
                {r.location && <Meta>{r.location}</Meta>}
                <Details r={r} />
            </div>
        </div>
    );
}

/** Several roles at one company: the company once, then its roles down a timeline. */
function Grouped({ c }: { c: Company }) {
    return (
        <div>
            <div className="flex items-center gap-4 sm:gap-5">
                <Logo c={c} />
                <div className="min-w-0">
                    <h3 className="text-[17px] leading-snug font-semibold tracking-[-0.01em] text-foreground sm:text-[19px]">
                        <CompanyName c={c} />
                    </h3>
                    <Meta>{c.duration}</Meta>
                    {c.location && <Meta>{c.location}</Meta>}
                </div>
            </div>
            <ol className="mt-5">
                {c.roles.map((r, i) => {
                    const last = i === c.roles.length - 1;
                    return (
                        <li key={r.role + r.timeframe} className="relative flex gap-4 sm:gap-5">
                            {/* The rail sits under the logo's centre: a dot per role, a line between them. */}
                            <span aria-hidden className="relative flex w-12 shrink-0 justify-center sm:w-14">
                                <span className="relative z-10 mt-[7px] size-2.5 rounded-full border-2 border-background bg-muted-foreground/70 ring-1 ring-border" />
                                {!last && <span className="absolute top-5 bottom-0 w-px bg-border-strong" />}
                            </span>
                            <div className={`min-w-0 flex-1 ${last ? '' : 'pb-8'}`}>
                                <h4 className="text-[16px] leading-snug font-semibold text-foreground sm:text-[17px]">{r.role}</h4>
                                {r.type && <Meta>{r.type}</Meta>}
                                <Meta>
                                    {r.timeframe} · {r.duration}
                                </Meta>
                                {r.location && r.location !== c.location && <Meta>{r.location}</Meta>}
                                <Details r={r} />
                            </div>
                        </li>
                    );
                })}
            </ol>
        </div>
    );
}

/** Experience the way LinkedIn lays it out: companies stacked, roles at the same company grouped. */
export function Experience({ companies }: { companies: Company[] }) {
    return (
        <ul className="flex flex-col">
            {companies.map((c) => (
                <li key={c.company + c.roles[0].timeframe} className="border-t border-border py-8 first:border-t-0 first:pt-0">
                    {c.roles.length > 1 ? <Grouped c={c} /> : <Single c={c} />}
                </li>
            ))}
        </ul>
    );
}
