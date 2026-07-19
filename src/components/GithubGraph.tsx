"use client";

import React, {
    useEffect,
    useMemo,
    useRef,
    useState,
    type CSSProperties,
} from "react";

export interface GithubContribution {
    /** Contribution date in YYYY-MM-DD format. */
    date: string;
    /** Number of public contributions for that day. */
    count: number;
    /** Optional visual level from 0 to 4. Invalid/missing levels are derived from count. */
    level?: number;
}

type Variant = "github" | "graphite" | "ocean" | "violet";
type Animation = "wave" | "scan" | "cascade";
type AmbientEffect = "none" | "tide" | "drift" | "twinkle";

export interface GithubGraphProps {
    /** Public GitHub username. A leading @ is accepted and removed automatically. */
    account?: string;
    /** Recent calendar months to show (rounded, clamped 1–12). */
    months?: number;
    /** Color palette for the five contribution levels. */
    variant?: Variant;
    /** Entrance choreography used when the graph loads or changes. */
    animation?: Animation;
    /** Multiplier for the entrance choreography. Higher is faster. */
    animationSpeed?: number;
    /** Square cell size in pixels. */
    cellSize?: number;
    /** Fixed space between cells in pixels. */
    cellGap?: number;
    /** Corner radius of cells in pixels. Capped at half the cell size. */
    cellRadius?: number;
    /** Shows the five-level activity legend below the graph. */
    showLegend?: boolean;
    /** Shows the normalized account name above the graph. */
    showAccount?: boolean;
    /** Persistent, low-key cell motion. Never changes the grid layout. */
    ambientEffect?: AmbientEffect;
    /** Strength of the ambient effect, clamped between 0 and 1. */
    ambientIntensity?: number;
    /** Contribution entries to render instead of fetching the public endpoint. */
    data?: GithubContribution[];
    /** Additional classes applied to the root element. */
    className?: string;
}

const PALETTES: Record<Variant, [string, string, string, string, string]> = {
    github: ["#161b22", "#0e4429", "#006d32", "#26a641", "#39d353"],
    graphite: ["#161b22", "#30363d", "#57606a", "#8b949e", "#c9d1d9"],
    ocean: ["#0d1b2a", "#1b4965", "#2a6f97", "#468faf", "#61a5c2"],
    violet: ["#1a132f", "#3c2a6d", "#5b3fa0", "#7c5cd4", "#a78bfa"],
};

const MONTH_LABELS = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

const clamp = (value: number, min: number, max: number) =>
    Math.min(max, Math.max(min, value));

const normalizeAccount = (account: string) =>
    account.trim().replace(/^@+/, "");

/** Derive a 0–4 level from a raw count when a valid level is not supplied. */
const levelFromCount = (count: number): number => {
    if (count <= 0) return 0;
    if (count <= 3) return 1;
    if (count <= 6) return 2;
    if (count <= 9) return 3;
    return 4;
};

const toISODate = (date: Date): string => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
};

interface Day {
    date: string;
    count: number;
    level: number;
    inRange: boolean;
}

/**
 * Build a week-column grid (7 rows, Sunday-first) spanning the most recent
 * `months`, filling any missing days with empty cells.
 */
function buildWeeks(
    map: Map<string, { count: number; level: number }>,
    months: number,
): { weeks: Day[][]; monthSpans: { label: string; span: number }[] } {
    const end = new Date();
    end.setHours(0, 0, 0, 0);

    const start = new Date(end);
    start.setMonth(start.getMonth() - months);
    start.setDate(start.getDate() + 1);
    // Align the grid start to the beginning of its week (Sunday).
    start.setDate(start.getDate() - start.getDay());

    const weeks: Day[][] = [];
    const cursor = new Date(start);

    while (cursor <= end || cursor.getDay() !== 0) {
        if (cursor.getDay() === 0) weeks.push([]);
        const iso = toISODate(cursor);
        const entry = map.get(iso);
        const inRange = cursor <= end;
        weeks[weeks.length - 1].push({
            date: iso,
            count: entry?.count ?? 0,
            level: entry?.level ?? 0,
            inRange,
        });
        cursor.setDate(cursor.getDate() + 1);
        if (cursor > end && cursor.getDay() === 0) break;
    }

    // Month labels aligned to the week each month first appears in.
    const monthSpans: { label: string; span: number }[] = [];
    let lastMonth = -1;
    weeks.forEach((week) => {
        const firstInRange = week.find((d) => d.inRange) ?? week[0];
        const month = new Date(firstInRange.date + "T00:00:00").getMonth();
        if (month !== lastMonth) {
            monthSpans.push({ label: MONTH_LABELS[month], span: 1 });
            lastMonth = month;
        } else if (monthSpans.length) {
            monthSpans[monthSpans.length - 1].span += 1;
        }
    });

    return { weeks, monthSpans };
}

function usePrefersReducedMotion(): boolean {
    const [reduced, setReduced] = useState(false);
    useEffect(() => {
        if (typeof window === "undefined" || !window.matchMedia) return;
        const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
        const update = () => setReduced(mq.matches);
        update();
        mq.addEventListener("change", update);
        return () => mq.removeEventListener("change", update);
    }, []);
    return reduced;
}

export function GithubGraph({
    account = "shadcn",
    months = 6,
    variant = "github",
    animation = "wave",
    animationSpeed = 1,
    cellSize = 18,
    cellGap = 4,
    cellRadius = 3,
    showLegend = false,
    showAccount = true,
    ambientEffect = "twinkle",
    ambientIntensity = 0.65,
    data,
    className,
}: GithubGraphProps) {
    const normalizedAccount = useMemo(
        () => normalizeAccount(account),
        [account],
    );
    const safeMonths = clamp(Math.round(months), 1, 12);
    const safeIntensity = clamp(ambientIntensity, 0, 1);
    const safeRadius = clamp(cellRadius, 0, cellSize / 2);
    const speed = animationSpeed > 0 ? animationSpeed : 1;
    const palette = PALETTES[variant] ?? PALETTES.github;
    const reducedMotion = usePrefersReducedMotion();

    const [contributions, setContributions] = useState<
        GithubContribution[] | null
    >(data ?? null);
    const [loading, setLoading] = useState(!data);
    const [error, setError] = useState<string | null>(null);

    // Fetch public contribution data unless data is provided directly.
    useEffect(() => {
        if (data) {
            setContributions(data);
            setLoading(false);
            setError(null);
            return;
        }

        const controller = new AbortController();
        setLoading(true);
        setError(null);

        fetch(
            `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(
                normalizedAccount,
            )}?y=last`,
            { signal: controller.signal },
        )
            .then((res) => {
                if (!res.ok) throw new Error(`Request failed (${res.status})`);
                return res.json();
            })
            .then((json: { contributions?: GithubContribution[] }) => {
                setContributions(json.contributions ?? []);
                setLoading(false);
            })
            .catch((err: unknown) => {
                if (err instanceof DOMException && err.name === "AbortError") {
                    return; // Superseded by a newer request.
                }
                setError(
                    err instanceof Error
                        ? err.message
                        : "Unable to load contributions",
                );
                setLoading(false);
            });

        return () => controller.abort();
    }, [normalizedAccount, data]);

    const { weeks, monthSpans } = useMemo(() => {
        const map = new Map<string, { count: number; level: number }>();
        (contributions ?? []).forEach((c) => {
            const level =
                typeof c.level === "number" && c.level >= 0 && c.level <= 4
                    ? Math.round(c.level)
                    : levelFromCount(c.count);
            map.set(c.date, { count: c.count, level });
        });
        return buildWeeks(map, safeMonths);
    }, [contributions, safeMonths]);

    const containerRef = useRef<HTMLDivElement>(null);
    const [tooltip, setTooltip] = useState<
        { label: string; x: number; y: number } | null
    >(null);
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    const handleActivate = (index: number, label: string, el: HTMLElement) => {
        const container = containerRef.current;
        if (!container) return;
        const cRect = container.getBoundingClientRect();
        const r = el.getBoundingClientRect();
        setActiveIndex(index);
        setTooltip({
            label,
            x: r.left - cRect.left + r.width / 2,
            y: r.top - cRect.top,
        });
    };

    const handleDeactivate = () => {
        setActiveIndex(null);
        setTooltip(null);
    };

    const enterDuration = 0.5 / speed;
    const stepDelay = 0.025 / speed;

    const enterDelay = (col: number, row: number): number => {
        switch (animation) {
            case "scan":
                return col * stepDelay;
            case "cascade":
                return row * stepDelay * 3 + col * stepDelay * 0.4;
            case "wave":
            default:
                return (col + row) * stepDelay;
        }
    };

    const totalCells = weeks.length * 7;
    const gridWidth = weeks.length * (cellSize + cellGap) - cellGap;

    return (
        <div
            className={className}
            style={{ display: "inline-block", maxWidth: "100%" }}
        >
            <style>{`
                @keyframes gg-enter {
                    from { opacity: 0; transform: scale(0.35); }
                    to   { opacity: 1; transform: scale(1); }
                }
                @keyframes gg-twinkle {
                    0%, 100% { opacity: 1; }
                    50%      { opacity: var(--gg-min-opacity, 0.6); }
                }
                @keyframes gg-tide {
                    0%, 100% { opacity: 1; }
                    50%      { opacity: var(--gg-min-opacity, 0.75); }
                }
                @keyframes gg-drift {
                    0%, 100% { transform: translateY(0); }
                    50%      { transform: translateY(var(--gg-drift, 1px)); }
                }
                @keyframes gg-skeleton {
                    0%, 100% { opacity: 0.35; }
                    50%      { opacity: 0.8; }
                }
            `}</style>

            {showAccount && (
                <div
                    style={{
                        fontSize: 13,
                        fontWeight: 600,
                        marginBottom: 10,
                        color: "var(--neutral-on-background-strong, #e6edf3)",
                    }}
                >
                    @{normalizedAccount}
                </div>
            )}

            {error ? (
                <div
                    role="alert"
                    style={{
                        fontSize: 13,
                        color: "var(--neutral-on-background-weak, #8b949e)",
                        padding: "24px 8px",
                    }}
                >
                    Could not load contributions for @{normalizedAccount}.
                </div>
            ) : (
                <div ref={containerRef} style={{ position: "relative" }}>
                    {/* Floating pill tooltip */}
                    <div
                        role="status"
                        aria-live="polite"
                        style={{
                            position: "absolute",
                            left: tooltip?.x ?? 0,
                            top: (tooltip?.y ?? 0) - 8,
                            transform: "translate(-50%, -100%)",
                            padding: "6px 12px",
                            fontSize: 12,
                            fontWeight: 500,
                            lineHeight: 1,
                            whiteSpace: "nowrap",
                            color: "var(--neutral-on-background-strong, #e6edf3)",
                            background: "var(--surface-background, #1c1f26)",
                            border: "1px solid var(--neutral-alpha-medium, rgba(255,255,255,0.12))",
                            borderRadius: 9999,
                            boxShadow: "0 6px 20px rgba(0,0,0,0.35)",
                            pointerEvents: "none",
                            opacity: tooltip ? 1 : 0,
                            transition: "opacity 0.12s ease, left 0.08s ease, top 0.08s ease",
                            zIndex: 10,
                        }}
                    >
                        {tooltip?.label ?? ""}
                    </div>

                  <div style={{ overflowX: "auto", scrollbarWidth: "none" }}>
                    <div style={{ display: "inline-block", minWidth: gridWidth }}>
                        {/* Month labels */}
                        <div
                            aria-hidden
                            style={{
                                display: "flex",
                                gap: cellGap,
                                marginBottom: 6,
                                height: 14,
                            }}
                        >
                            {monthSpans.map((m, i) => (
                                <div
                                    key={`${m.label}-${i}`}
                                    style={{
                                        width:
                                            m.span * (cellSize + cellGap) -
                                            cellGap,
                                        fontSize: 11,
                                        color: "var(--neutral-on-background-weak, #8b949e)",
                                        whiteSpace: "nowrap",
                                    }}
                                >
                                    {m.span > 1 ? m.label : ""}
                                </div>
                            ))}
                        </div>

                        {/* Week columns */}
                        <div style={{ display: "flex", gap: cellGap }}>
                            {weeks.map((week, col) => (
                                <div
                                    key={col}
                                    style={{
                                        display: "flex",
                                        flexDirection: "column",
                                        gap: cellGap,
                                    }}
                                >
                                    {week.map((day, row) => (
                                        <Cell
                                            key={day.date}
                                            day={day}
                                            row={row}
                                            col={col}
                                            index={col * 7 + row}
                                            total={totalCells}
                                            cellSize={cellSize}
                                            cellRadius={safeRadius}
                                            palette={palette}
                                            loading={loading}
                                            reducedMotion={reducedMotion}
                                            enterDuration={enterDuration}
                                            enterDelay={enterDelay(col, row)}
                                            ambientEffect={ambientEffect}
                                            ambientIntensity={safeIntensity}
                                            isActive={activeIndex === col * 7 + row}
                                            onActivate={handleActivate}
                                            onDeactivate={handleDeactivate}
                                        />
                                    ))}
                                </div>
                            ))}
                        </div>
                    </div>
                  </div>
                </div>
            )}

            {showLegend && !error && (
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                        marginTop: 12,
                        fontSize: 11,
                        color: "var(--neutral-on-background-weak, #8b949e)",
                    }}
                >
                    <span>Less</span>
                    {palette.map((color, i) => (
                        <span
                            key={i}
                            style={{
                                width: cellSize,
                                height: cellSize,
                                borderRadius: safeRadius,
                                backgroundColor: color,
                                display: "inline-block",
                            }}
                        />
                    ))}
                    <span>More</span>
                </div>
            )}
        </div>
    );
}

interface CellProps {
    day: Day;
    row: number;
    col: number;
    index: number;
    total: number;
    cellSize: number;
    cellRadius: number;
    palette: string[];
    loading: boolean;
    reducedMotion: boolean;
    enterDuration: number;
    enterDelay: number;
    ambientEffect: AmbientEffect;
    ambientIntensity: number;
    isActive: boolean;
    onActivate: (index: number, label: string, el: HTMLElement) => void;
    onDeactivate: () => void;
}

function Cell({
    day,
    index,
    total,
    cellSize,
    cellRadius,
    palette,
    loading,
    reducedMotion,
    enterDuration,
    enterDelay,
    ambientEffect,
    ambientIntensity,
    isActive,
    onActivate,
    onDeactivate,
}: CellProps) {
    // Deterministic pseudo-random offset so ambient motion is not synchronized.
    const seed = ((index * 9301 + 49297) % 233280) / 233280;

    const base: CSSProperties = {
        width: cellSize,
        height: cellSize,
        borderRadius: cellRadius,
        outline: "none",
    };

    if (loading || !day.inRange) {
        return (
            <div
                aria-hidden={!day.inRange}
                style={{
                    ...base,
                    backgroundColor: palette[0],
                    opacity: day.inRange ? undefined : 0.25,
                    animation:
                        loading && !reducedMotion
                            ? `gg-skeleton ${1.4}s ease-in-out ${seed * 0.8}s infinite`
                            : undefined,
                }}
            />
        );
    }

    const color = palette[clamp(day.level, 0, 4)];

    // Compose entrance + ambient animations.
    const animations: string[] = [];
    const cssVars: Record<string, string> = {};

    if (!reducedMotion) {
        animations.push(
            `gg-enter ${enterDuration}s ease-out both ${enterDelay}s`,
        );

        const ambientStart = enterDuration + enterDelay + seed * 2;
        const ambientDur = 2.4 + seed * 2;

        if (ambientEffect === "twinkle") {
            cssVars["--gg-min-opacity"] = String(1 - ambientIntensity * 0.7);
            animations.push(
                `gg-twinkle ${ambientDur}s ease-in-out ${ambientStart}s infinite`,
            );
        } else if (ambientEffect === "tide") {
            cssVars["--gg-min-opacity"] = String(1 - ambientIntensity * 0.35);
            animations.push(
                `gg-tide ${ambientDur * 1.4}s ease-in-out ${ambientStart}s infinite`,
            );
        } else if (ambientEffect === "drift") {
            cssVars["--gg-drift"] = `${(ambientIntensity * cellSize * 0.18).toFixed(2)}px`;
            animations.push(
                `gg-drift ${ambientDur * 1.6}s ease-in-out ${ambientStart}s infinite`,
            );
        }
    }

    const label = `${day.count} contribution${day.count === 1 ? "" : "s"} · ${formatDay(day.date)}`;

    return (
        <div
            role="img"
            tabIndex={0}
            aria-label={label}
            style={{
                ...base,
                ...(cssVars as CSSProperties),
                backgroundColor: color,
                cursor: "pointer",
                // Hover/focus pop takes over from the ambient animation so the
                // scale transform is never fought over by the keyframes.
                animation: isActive
                    ? undefined
                    : animations.length
                        ? animations.join(", ")
                        : undefined,
                transform: isActive ? "scale(1.35)" : undefined,
                filter: isActive ? "brightness(1.4)" : undefined,
                boxShadow: isActive
                    ? "0 0 0 2px var(--brand-solid-medium, #39d353)"
                    : "0 0 0 1px var(--neutral-alpha-weak, rgba(255,255,255,0.04)) inset",
                transition: reducedMotion
                    ? "box-shadow 0.15s ease"
                    : "transform 0.13s ease, filter 0.13s ease, box-shadow 0.13s ease",
                position: isActive ? "relative" : undefined,
                zIndex: isActive ? 3 : undefined,
            }}
            onMouseEnter={(e) => onActivate(index, label, e.currentTarget)}
            onMouseLeave={onDeactivate}
            onFocus={(e) => onActivate(index, label, e.currentTarget)}
            onBlur={onDeactivate}
        />
    );
}

/** Human-friendly short date, e.g. "Apr 2". */
function formatDay(iso: string): string {
    const d = new Date(iso + "T00:00:00");
    return `${MONTH_LABELS[d.getMonth()]} ${d.getDate()}`;
}

export default GithubGraph;
