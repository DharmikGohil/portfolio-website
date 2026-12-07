'use client';

import { useEffect, useMemo, useRef, useState, type CSSProperties, type SyntheticEvent } from 'react';

/*
 * GitHub activity as a grid of numbered days. Each column is a week, Sunday at the top.
 *   no commits  → a faint dot
 *   1–3         → a filled dot with the count in it, darker for more
 *   4 and up    → the number itself, bolder as it grows
 *   a new repo  → a sticker, picked from the repo's name
 * It covers the last 12 months: one strip of weeks where that fits, else 12 month calendars.
 * Days still to come are empty rings. Below, a legend and a key of which sticker is which repo.
 */

type Day = { date: string; count: number };
type Repo = { name: string; date: string };
type Slot = { date: string; count: number; repo?: Repo; future: boolean; out: boolean };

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
    const text = { fontSize: Math.max(8, Math.round(size * (count >= 10 ? 0.46 : 0.52))) };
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
    const [tip, setTip] = useState<{ date: string; x: number; y: number; below: boolean } | null>(null);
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

    // The last 12 calendar months, this one included, on every screen and without sideways
    // scrolling. Where a year of weeks fits in one row with readable days, it is one strip;
    // where it would not, it is twelve little month calendars, as many across as fit.
    const GAP = 3;
    const WEEKS = (() => {
        const t = new Date();
        t.setHours(0, 0, 0, 0);
        const f = new Date(t.getFullYear(), t.getMonth() - 11, 1);
        f.setDate(f.getDate() - f.getDay());
        return Math.round((t.getTime() - f.getTime()) / 864e5 / 7 - t.getDay() / 7) + 1;
    })();
    const stripSize = Math.min(24, Math.floor((width + GAP) / WEEKS) - GAP);
    const strip = stripSize >= 15;
    const across = width >= 900 ? 6 : width >= 600 ? 4 : width >= 420 ? 3 : 2;
    const size = strip ? stripSize : Math.min(24, Math.floor(((width - (across - 1) * 20) / across - 6 * GAP) / 7));
    const monthW = 7 * size + 6 * GAP;

    const grid = useMemo(() => {
        if (!data) return null;
        const counts = new Map(data.days.map((d) => [d.date, d.count]));
        const repos = new Map<string, Repo>();
        for (const r of data.repos) if (!repos.has(r.date)) repos.set(r.date, r);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const first = new Date(today.getFullYear(), today.getMonth() - 11, 1);
        const byDate = new Map<string, Slot>();
        const slot = (d: Date): Slot => {
            const k = iso(d);
            const future = d > today;
            const s: Slot = { date: k, count: future ? 0 : (counts.get(k) ?? 0), repo: future ? undefined : repos.get(k), future, out: d < first };
            byDate.set(k, s);
            return s;
        };

        // Totals over the twelve months.
        let total = 0;
        let best = { date: '', count: 0 };
        const newRepos: Repo[] = [];
        for (const d = new Date(first); d <= today; d.setDate(d.getDate() + 1)) {
            const c = slot(d);
            total += c.count;
            if (c.count > best.count) best = { date: c.date, count: c.count };
            if (c.repo) newRepos.unshift(c.repo);
        }

        // The strip: weeks from the Sunday on or before the first day, to the end of this week.
        const cols: Slot[][] = [];
        const labels: { col: number; text: string }[] = [];
        const d = new Date(first);
        d.setDate(d.getDate() - d.getDay());
        for (let w = 0; d <= today || d.getDay() !== 0; w++) {
            const col: Slot[] = [];
            for (let i = 0; i < 7; i++) {
                if (d.getDate() === 1 && d >= first && d <= today) labels.push({ col: w, text: MONTHS[d.getMonth()] });
                col.push(slot(d));
                d.setDate(d.getDate() + 1);
            }
            cols.push(col);
        }

        // The calendars: one per month, its first day under the right weekday.
        const months = Array.from({ length: 12 }, (_, m) => {
            const start = new Date(first.getFullYear(), first.getMonth() + m, 1);
            const days: (Slot | null)[] = Array.from({ length: start.getDay() }, () => null);
            for (const x = new Date(start); x.getMonth() === start.getMonth(); x.setDate(x.getDate() + 1)) days.push(slot(x));
            return { label: `${MONTHS[start.getMonth()]} ${start.getFullYear()}`, days };
        });

        const active = [...byDate.values()].filter((x) => !x.future && !x.out && x.count > 0).length;
        return { cols, labels, months, total, best, newRepos, byDate, average: active ? total / active : 0 };
    }, [data]);

    const day = (c: Slot, delay: number) => (
        <span
            key={c.date}
            data-date={c.out ? undefined : c.date}
            className={`activity-cell block transition-transform duration-150 hover:z-10 hover:scale-[1.35] ${tip?.date === c.date ? 'z-10 scale-[1.35]' : ''} ${seen ? 'is-in' : ''} ${c.out ? 'invisible' : ''}`}
            style={{ width: size, height: size, '--d': `${delay.toFixed(3)}s` } as CSSProperties}
        >
            <Cell count={c.count} repo={c.repo} future={c.future} size={size} />
        </span>
    );

    // One hover card for the whole grid: it follows the mouse, and a tap shows it on phones.
    const point = (e: SyntheticEvent) => {
        const cell = (e.target as HTMLElement).closest<HTMLElement>('[data-date]');
        const host = box.current;
        if (!cell || !host) return setTip(null);
        const r = cell.getBoundingClientRect();
        const h = host.getBoundingClientRect();
        const x = Math.min(Math.max(r.left + r.width / 2 - h.left, 104), h.width - 104);
        // Above the day, unless that would run off the top of the screen.
        const below = r.top < 110;
        setTip({ date: cell.dataset.date!, x, y: below ? r.bottom - h.top + 8 : r.top - h.top - 8, below });
    };

    // On a phone the card stays after a tap; a tap anywhere else puts it away.
    useEffect(() => {
        if (!tip) return;
        const away = (e: PointerEvent) => !box.current?.contains(e.target as Node) && setTip(null);
        addEventListener('pointerdown', away);
        return () => removeEventListener('pointerdown', away);
    }, [tip]);
    const shown = tip && grid?.byDate.get(tip.date);

    const step = size + GAP;
    return (
        <div ref={box} className="relative w-full">
            {!grid || !width ? (
                <div className="grid h-[240px] place-items-center rounded-[28px] bg-stage text-body-sm text-muted-foreground">
                    {failed ? `Could not load activity for @${user}.` : 'Counting commits…'}
                </div>
            ) : (
                <div className="flex flex-col gap-5">
                    <div
                        role="img"
                        aria-label={`${grid.total.toLocaleString()} contributions by @${user} in the last 12 months`}
                        onPointerOver={point}
                        onClick={point}
                        onPointerLeave={(e) => e.pointerType === 'mouse' && setTip(null)}
                    >
                        {strip ? (
                            <>
                                <div aria-hidden className="relative mb-2 h-5 font-mono text-caption text-muted-foreground">
                                    {grid.labels.map((l) => (
                                        <span key={l.col} className="absolute top-0" style={{ left: l.col * step }}>
                                            {l.text}
                                        </span>
                                    ))}
                                </div>
                                <div aria-hidden className="flex" style={{ gap: GAP }}>
                                    {grid.cols.map((col, w) => (
                                        <div key={w} className="flex flex-col" style={{ gap: GAP }}>
                                            {col.map((c, i) => day(c, w * 0.012 + i * 0.01))}
                                        </div>
                                    ))}
                                </div>
                            </>
                        ) : (
                            <div aria-hidden className="grid justify-between gap-x-5 gap-y-6" style={{ gridTemplateColumns: `repeat(${across}, ${monthW}px)` }}>
                                {grid.months.map((m, mi) => (
                                    <div key={m.label} className="flex flex-col gap-2">
                                        <p className="font-mono text-caption text-muted-foreground">{m.label}</p>
                                        <div className="grid" style={{ gridTemplateColumns: `repeat(7, ${size}px)`, gap: GAP }}>
                                            {m.days.map((c, i) => (c ? day(c, (mi % across) * 0.05 + Math.floor(mi / across) * 0.08 + i * 0.006) : <span key={`b${i}`} />))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 font-mono text-caption text-muted-foreground">
                        <p>
                            <span className="font-semibold text-foreground">{grid.total.toLocaleString()}</span> contributions
                            {grid.best.count > 0 && (
                                <>
                                    {' '}· busiest day <span className="font-semibold text-foreground">{grid.best.count}</span>
                                </>
                            )}
                            {grid.newRepos.length > 0 && (
                                <>
                                    {' '}· <span className="font-semibold text-foreground">{grid.newRepos.length}</span> new repo{grid.newRepos.length === 1 ? '' : 's'}
                                </>
                            )}
                        </p>
                        <ul aria-label="Legend" className="flex flex-wrap items-center gap-x-5 gap-y-2">
                            <li className="flex items-center gap-1.5">
                                <span>Less</span>
                                {[0, 1, 2, 3, 12].map((n) => (
                                    <span key={n} aria-hidden className="inline-block size-[18px]">
                                        <Cell count={n} future={false} size={18} />
                                    </span>
                                ))}
                                <span>More</span>
                            </li>
                            <li className="flex items-center gap-1.5">
                                <span aria-hidden className="inline-block size-[18px]">
                                    <Cell count={0} future size={18} />
                                </span>
                                <span>Upcoming</span>
                            </li>
                            <li className="flex items-center gap-1.5">
                                <span aria-hidden className="text-[14px] leading-none">⭐</span>
                                <span>New repo</span>
                            </li>
                        </ul>
                    </div>
                    {grid.newRepos.length > 0 && (
                        <div className="flex flex-col gap-2.5 border-t border-border pt-4">
                            <p className="font-mono text-caption text-muted-foreground">Which sticker is which repo</p>
                            <ul className="flex flex-wrap gap-2">
                                {grid.newRepos.map((r) => (
                                    <li key={r.name}>
                                        <a
                                            href={`https://github.com/${user}/${r.name}`}
                                            target="_blank"
                                            rel="noreferrer"
                                            title={`Created ${nice(r.date)}`}
                                            className="flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 font-mono text-caption text-foreground transition-colors hover:border-border-strong hover:bg-muted"
                                        >
                                            <span aria-hidden className="text-[14px] leading-none">{sticker(r.name)}</span>
                                            <span className="max-w-[18ch] truncate">{r.name}</span>
                                            <span className="hidden text-muted-foreground sm:inline">{new Date(`${r.date}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</span>
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            )}
            {shown && grid && (
                <div
                    role="tooltip"
                    className={`pointer-events-none absolute z-20 w-max max-w-[200px] -translate-x-1/2 rounded-2xl border border-white/10 bg-[#121218]/95 px-3.5 py-2.5 text-left text-white shadow-[0_14px_40px_-12px_rgb(0_0_0/0.6)] backdrop-blur-md ${tip.below ? '' : '-translate-y-full'}`}
                    style={{ left: tip.x, top: tip.y }}
                >
                    <p className="font-mono text-[11px] text-white/55">{nice(shown.date)}</p>
                    {shown.future ? (
                        <p className="mt-0.5 text-[14px] font-semibold">Still to come</p>
                    ) : (
                        <>
                            <p className="mt-0.5 text-[14px] font-semibold">
                                {shown.count ? `${shown.count} contribution${shown.count === 1 ? '' : 's'}` : 'No contributions'}
                            </p>
                            {shown.count > 0 && grid.average > 0 && (
                                <p className="mt-0.5 text-[12px] text-white/60">
                                    {grid.best.date === shown.date
                                        ? '🏆 Busiest day of the year'
                                        : shown.count >= grid.average * 1.5
                                          ? `${(shown.count / grid.average).toFixed(1)}× a usual day`
                                          : shown.count < grid.average * 0.67
                                            ? 'A light day'
                                            : 'About a usual day'}
                                </p>
                            )}
                            {shown.repo && (
                                <p className="mt-1.5 flex items-center gap-1.5 border-t border-white/10 pt-1.5 text-[12px]">
                                    <span aria-hidden>{sticker(shown.repo.name)}</span>
                                    <span className="truncate">
                                        New repo <span className="font-mono font-semibold">{shown.repo.name}</span>
                                    </span>
                                </p>
                            )}
                        </>
                    )}
                </div>
            )}
        </div>
    );
}
