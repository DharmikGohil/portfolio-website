'use client';

import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';

/*
 * GitHub activity as a grid of numbered days. Each column is a week, Sunday at the top.
 *   no commits  → a faint dot
 *   1–3         → a filled dot with the count in it, darker for more
 *   4 and up    → the number itself, bolder as it grows
 *   a new repo  → a sticker, picked from the repo's name
 * The grid holds as many weeks as fit, ending this week; days still to come are empty rings.
 */

type Day = { date: string; count: number };
type Repo = { name: string; date: string };

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const STICKERS = ['⭐', '🌸', '☀️', '🍄', '🌵', '🐙', '🦀', '🌀', '🍀', '🌼', '🪐', '🐝', '🌺', '⚡', '🦋', '🍉'];

const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const nice = (s: string) => new Date(`${s}T00:00:00`).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
const sticker = (name: string) => {
    let h = 0;
    for (const c of name) h = (h * 31 + c.charCodeAt(0)) | 0;
    return STICKERS[Math.abs(h) % STICKERS.length];
};

async function load(user: string, signal: AbortSignal) {
    const [days, repos] = await Promise.all([
        fetch(`https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(user)}?y=last`, { signal })
            .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
            .then((j: { contributions?: Day[] }) => j.contributions ?? []),
        // New repos are a bonus: if GitHub's API is out of reach the grid still shows.
        fetch(`https://api.github.com/users/${encodeURIComponent(user)}/repos?per_page=100&sort=created`, { signal })
            .then((r) => (r.ok ? r.json() : []))
            .then((list: { name: string; created_at: string; fork: boolean }[]) =>
                Array.isArray(list) ? list.filter((r) => !r.fork).map((r) => ({ name: r.name, date: iso(new Date(r.created_at)) })) : [],
            )
            .catch((): Repo[] => []),
    ]);
    return { days, repos };
}

function Cell({ count, repo, future, size }: { count: number; repo?: Repo; future: boolean; size: number }) {
    const text = { fontSize: Math.round(size * (count >= 10 ? 0.44 : 0.5)) };
    if (future) return <span className="block size-full rounded-full border border-dashed border-border-strong/70" />;
    if (repo) return <span className="grid size-full place-items-center leading-none" style={{ fontSize: Math.round(size * 0.66) }}>{sticker(repo.name)}</span>;
    if (count === 0) return <span className="block size-full rounded-full bg-foreground/[0.07]" />;
    if (count <= 3) {
        const fill = ['', 'bg-[#a1a1c2] dark:bg-[#6e6e96]', 'bg-[#5d5d8a] dark:bg-[#8e8ebd]', 'bg-[#2a2a4a] dark:bg-[#c9c9ec]'][count];
        return (
            <span className={`grid size-full place-items-center rounded-full font-semibold text-white tabular-nums dark:text-[#14141f] ${fill}`} style={text}>
                {count}
            </span>
        );
    }
    const weight = count >= 30 ? 'font-bold text-brand' : count >= 12 ? 'font-bold text-foreground' : 'font-semibold text-foreground/85';
    return (
        <span className={`grid size-full place-items-center tabular-nums ${weight}`} style={text}>
            {count}
        </span>
    );
}

export function ActivityGrid({ user }: { user: string }) {
    const [data, setData] = useState<{ days: Day[]; repos: Repo[] } | null>(null);
    const [failed, setFailed] = useState(false);
    const [width, setWidth] = useState(0);
    const [seen, setSeen] = useState(false);
    const box = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctrl = new AbortController();
        setData(null);
        setFailed(false);
        load(user, ctrl.signal)
            .then(setData)
            .catch((e) => {
                if (!(e instanceof DOMException && e.name === 'AbortError')) setFailed(true);
            });
        return () => ctrl.abort();
    }, [user]);

    useEffect(() => {
        const el = box.current;
        if (!el) return;
        const ro = new ResizeObserver(([e]) => setWidth(e.contentRect.width));
        ro.observe(el);
        const io = new IntersectionObserver(([e]) => e.isIntersecting && (setSeen(true), io.disconnect()), { rootMargin: '0px 0px -10% 0px' });
        io.observe(el);
        return () => (ro.disconnect(), io.disconnect());
    }, []);

    // Cells grow with the room; on a phone they stay big enough to read.
    const size = width >= 900 ? 26 : width >= 600 ? 24 : 21;
    const gap = width >= 600 ? 4 : 3;
    const weeks = Math.max(8, Math.floor((width + gap) / (size + gap)));

    const grid = useMemo(() => {
        if (!data) return null;
        const counts = new Map(data.days.map((d) => [d.date, d.count]));
        const repos = new Map<string, Repo>();
        for (const r of data.repos) if (!repos.has(r.date)) repos.set(r.date, r);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const start = new Date(today);
        start.setDate(start.getDate() - today.getDay() - (weeks - 1) * 7);
        type Slot = { date: string; count: number; repo?: Repo; future: boolean };
        const cols: Slot[][] = [];
        const labels: { col: number; text: string }[] = [];
        let total = 0;
        let best = { date: '', count: 0 };
        let newRepos = 0;
        const d = new Date(start);
        for (let w = 0; w < weeks; w++) {
            const col: Slot[] = [];
            for (let i = 0; i < 7; i++) {
                const k = iso(d);
                const future = d > today;
                const count = counts.get(k) ?? 0;
                const repo = future ? undefined : repos.get(k);
                if (!future) {
                    total += count;
                    if (count > best.count) best = { date: k, count };
                    if (repo) newRepos++;
                }
                if (d.getDate() === 1 || (w === 0 && i === 0)) labels.push({ col: w, text: MONTHS[d.getMonth()] });
                col.push({ date: k, count, repo, future });
                d.setDate(d.getDate() + 1);
            }
            cols.push(col);
        }
        // Drop a first label crowded by the next month's.
        if (labels.length > 1 && labels[1].col - labels[0].col < 3) labels.shift();
        return { cols, labels, total, best, newRepos };
    }, [data, weeks]);

    const step = size + gap;
    return (
        <div ref={box} className="w-full">
            {!grid ? (
                <div className="grid h-[240px] place-items-center rounded-[28px] bg-stage text-body-sm text-muted-foreground">
                    {failed ? `Could not load activity for @${user}.` : 'Counting commits…'}
                </div>
            ) : (
                <div className="flex flex-col gap-5">
                    <div role="img" aria-label={`${grid.total.toLocaleString()} contributions by @${user} in the last ${weeks} weeks`}>
                        <div aria-hidden className="relative mb-2 h-5 font-mono text-caption text-muted-foreground">
                            {grid.labels.map((l) => (
                                <span key={l.col} className="absolute top-0" style={{ left: l.col * step + 2 }}>
                                    {l.text}
                                </span>
                            ))}
                        </div>
                        <div aria-hidden className="flex" style={{ gap }}>
                            {grid.cols.map((col, w) => (
                                <div key={w} className="flex flex-col" style={{ gap }}>
                                    {col.map((c, i) => (
                                        <span
                                            key={c.date}
                                            title={
                                                c.future
                                                    ? undefined
                                                    : c.repo
                                                      ? `New repo ${c.repo.name} · ${c.count} contribution${c.count === 1 ? '' : 's'} · ${nice(c.date)}`
                                                      : `${c.count || 'No'} contribution${c.count === 1 ? '' : 's'} · ${nice(c.date)}`
                                            }
                                            className={`activity-cell block transition-transform duration-150 hover:z-10 hover:scale-[1.35] ${seen ? 'is-in' : ''}`}
                                            style={{ width: size, height: size, '--d': `${(w * 0.018 + i * 0.012).toFixed(3)}s` } as CSSProperties}
                                        >
                                            <Cell count={c.count} repo={c.repo} future={c.future} size={size} />
                                        </span>
                                    ))}
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 font-mono text-caption text-muted-foreground">
                        <p>
                            <span className="font-semibold text-foreground">{grid.total.toLocaleString()}</span> contributions
                            {grid.best.count > 0 && (
                                <>
                                    {' '}· busiest day <span className="font-semibold text-foreground">{grid.best.count}</span>
                                </>
                            )}
                            {grid.newRepos > 0 && (
                                <>
                                    {' '}· <span className="font-semibold text-foreground">{grid.newRepos}</span> new repo{grid.newRepos === 1 ? '' : 's'}
                                </>
                            )}
                        </p>
                        <div aria-hidden className="flex items-center gap-1.5">
                            <span>Less</span>
                            {[0, 1, 2, 3, 12].map((n) => (
                                <span key={n} className="inline-block size-[18px]">
                                    <Cell count={n} future={false} size={18} />
                                </span>
                            ))}
                            <span>More</span>
                            <span className="ml-3 text-[14px] leading-none">☀️</span>
                            <span>New repo</span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
