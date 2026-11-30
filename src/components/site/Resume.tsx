import React from 'react';
import { Tile } from './Blocks';
import styles from './Resume.module.scss';

/* ------------------------------------------------------------------ dates */

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

type YM = { y: number; m: number };

function parseMonth(s: string): YM {
    if (/present/i.test(s)) {
        const d = new Date();
        return { y: d.getFullYear(), m: d.getMonth() };
    }
    const [mon, yr] = s.trim().split(/\s+/);
    return { y: Number(yr), m: Math.max(0, MONTHS.indexOf(mon.slice(0, 3).toLowerCase())) };
}

function parseSpan(timeframe: string) {
    const [a, b = a] = timeframe.split(/\s+[–—-]\s+/);
    return { start: parseMonth(a), end: parseMonth(b) };
}

// LinkedIn counts both the first and the last month.
const monthsBetween = (a: YM, b: YM) => b.y * 12 + b.m - (a.y * 12 + a.m) + 1;

function formatDuration(months: number) {
    const y = Math.floor(months / 12);
    const m = months % 12;
    const parts: string[] = [];
    if (y) parts.push(`${y} yr${y > 1 ? 's' : ''}`);
    if (m) parts.push(`${m} mo${m > 1 ? 's' : ''}`);
    return parts.join(' ') || '1 mo';
}

const tidy = (timeframe: string) => timeframe.replace(/\s+[–—-]\s+/, ' – ');

/* ------------------------------------------------------------- experience */

type Experience = {
    company: string;
    companyUrl?: string;
    logo?: string;
    timeframe: string;
    role: string;
    location?: string;
    type?: string;
    achievements?: React.ReactNode[];
    techStack?: string[];
};

function groupByCompany(items: Experience[]) {
    const groups: { company: string; roles: Experience[] }[] = [];
    for (const e of items) {
        const last = groups[groups.length - 1];
        if (last && last.company === e.company) last.roles.push(e);
        else groups.push({ company: e.company, roles: [e] });
    }
    return groups;
}

function Dates({ e, showType }: { e: Experience; showType?: boolean }) {
    const { start, end } = parseSpan(e.timeframe);
    return (
        <p className={styles.dates}>
            {showType && e.type ? `${e.type} · ` : ''}
            {tidy(e.timeframe)} · {formatDuration(monthsBetween(start, end))}
        </p>
    );
}

function RoleDetails({ e }: { e: Experience }) {
    return (
        <>
            {e.achievements && e.achievements.length > 0 && (
                <ul className={styles.points}>
                    {e.achievements.map((a, i) => (
                        <li key={i}>{a}</li>
                    ))}
                </ul>
            )}
            {e.techStack && e.techStack.length > 0 && (
                <p className={styles.skills}>
                    <span>Skills:</span> {e.techStack.join(' · ')}
                </p>
            )}
        </>
    );
}

function CompanyName({ e }: { e: Experience }) {
    return e.companyUrl ? (
        <a href={e.companyUrl} target="_blank" rel="noreferrer">
            {e.company}
        </a>
    ) : (
        <>{e.company}</>
    );
}

/**
 * Experience the way LinkedIn lays it out: one block per company with its
 * logo; several roles at the same company hang off a vertical line, newest
 * first, each with its dates, duration, full description and skills.
 */
export function ExperienceTimeline({ items }: { items: Experience[] }) {
    return (
        <div className={styles.timeline}>
            {groupByCompany(items).map(({ company, roles }) => {
                const first = roles[0];
                if (roles.length === 1) {
                    return (
                        <article key={company} className={styles.company}>
                            <div className={styles.head}>
                                <span className={styles.logo}>
                                    <Tile name={company} logo={first.logo} />
                                </span>
                                <div className={styles.headText}>
                                    <h3 className={styles.title}>{first.role}</h3>
                                    <p className={styles.org}>
                                        <CompanyName e={first} />
                                        {first.type ? ` · ${first.type}` : ''}
                                    </p>
                                    <Dates e={first} />
                                    {first.location && <p className={styles.loc}>{first.location}</p>}
                                </div>
                            </div>
                            <div className={styles.single}>
                                <RoleDetails e={first} />
                            </div>
                        </article>
                    );
                }
                const spans = roles.map((r) => parseSpan(r.timeframe));
                const start = spans.reduce((a, s) => (s.start.y * 12 + s.start.m < a.y * 12 + a.m ? s.start : a), spans[0].start);
                const end = spans.reduce((a, s) => (s.end.y * 12 + s.end.m > a.y * 12 + a.m ? s.end : a), spans[0].end);
                return (
                    <article key={company} className={styles.company}>
                        <div className={styles.head}>
                            <span className={styles.logo}>
                                <Tile name={company} logo={first.logo} />
                            </span>
                            <div className={styles.headText}>
                                <h3 className={styles.title}>
                                    <CompanyName e={first} />
                                </h3>
                                <p className={styles.org}>{formatDuration(monthsBetween(start, end))}</p>
                                {first.location && <p className={styles.loc}>{first.location}</p>}
                            </div>
                        </div>
                        <ol className={styles.roles}>
                            {roles.map((r) => (
                                <li key={r.role + r.timeframe} className={styles.role}>
                                    <h4 className={styles.roleTitle}>{r.role}</h4>
                                    <Dates e={r} showType />
                                    <RoleDetails e={r} />
                                </li>
                            ))}
                        </ol>
                    </article>
                );
            })}
        </div>
    );
}

/* -------------------------------------------------------------- education */

type School = { name: string; degree: string; timeframe: string; description?: React.ReactNode; logo?: string; url?: string };

export function EducationList({ items }: { items: School[] }) {
    return (
        <div className={styles.timeline}>
            {items.map((s) => (
                <article key={s.name + s.degree} className={styles.company}>
                    <div className={styles.head}>
                        <span className={styles.logo}>
                            <Tile name={s.name} logo={s.logo} />
                        </span>
                        <div className={styles.headText}>
                            <h3 className={styles.title}>
                                {s.url ? (
                                    <a href={s.url} target="_blank" rel="noreferrer">
                                        {s.name}
                                    </a>
                                ) : (
                                    s.name
                                )}
                            </h3>
                            <p className={styles.org}>{s.degree}</p>
                            <p className={styles.loc}>{tidy(s.timeframe)}</p>
                            {s.description && <p className={styles.edu}>{s.description}</p>}
                        </div>
                    </div>
                </article>
            ))}
        </div>
    );
}
