'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowUpRight01Icon, BookOpen01Icon, Location01Icon, SparklesIcon } from '@hugeicons/core-free-icons';

import { GlassCard } from '@/components/liquid-glass';

type Latest = { title: string; href: string; minutes: number; date: string };

function useClock(timeZone: string) {
    const [now, setNow] = useState<Date | null>(null);
    useEffect(() => {
        setNow(new Date());
        const id = window.setInterval(() => setNow(new Date()), 15_000);
        return () => window.clearInterval(id);
    }, []);
    if (!now) return { time: '--:--', day: '', hour: 12 };
    const time = now.toLocaleTimeString('en-GB', { timeZone, hour: '2-digit', minute: '2-digit' });
    const day = now.toLocaleDateString('en-US', { timeZone, weekday: 'long' });
    const hour = Number(now.toLocaleTimeString('en-GB', { timeZone, hour: '2-digit', hour12: false }));
    return { time, day, hour };
}

/**
 * "Now", as a home screen of widgets over a still wallpaper: hard-edged colour that the cards'
 * rims bend. Nothing moves behind them, so they need no `live`.
 */
export function NowWidgets({ latest, projectCount, postCount, months }: { latest?: Latest; projectCount: number; postCount: number; months: number }) {
    const { time, day, hour } = useClock('Asia/Kolkata');
    const awake = hour >= 8 && hour < 23;
    return (
        <div className="wallpaper relative overflow-hidden rounded-[32px] px-3 py-10 sm:px-8 sm:py-16">
            <div className="relative mx-auto grid max-w-[880px] grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
                {/* Where and when. */}
                <GlassCard role="group" aria-label="Local time" className="flex min-h-[164px] flex-col justify-between gap-4 p-4 sm:p-5 lg:aspect-square lg:min-h-0">
                    <p className="flex items-center gap-1.5 text-[13px] font-semibold">
                        Ahmedabad
                        <HugeiconsIcon icon={Location01Icon} className="size-3.5" />
                    </p>
                    <div>
                        <p className="text-[40px] leading-none font-light tracking-[-0.05em] tabular-nums sm:text-[48px]">{time}</p>
                        <p className="mt-2 text-[12px] leading-snug font-semibold">
                            {day}
                            <span className="block opacity-60">{awake ? 'Usually replies within a day' : 'Probably asleep, IST'}</span>
                        </p>
                    </div>
                </GlassCard>

                {/* The job. */}
                <GlassCard role="group" aria-label="Current role" className="flex min-h-[164px] flex-col justify-between gap-4 p-4 sm:p-5 lg:aspect-square lg:min-h-0">
                    <span className="flex items-center gap-2">
                        <img src="/images/logos/avestalabs.png" alt="" width={28} height={28} className="size-7 rounded-lg bg-white object-contain p-0.5" />
                        <span className="text-[11px] font-semibold tracking-wide uppercase opacity-60">Now</span>
                    </span>
                    <div>
                        <p className="text-[17px] leading-tight font-semibold tracking-[-0.02em] sm:text-[19px]">AI Product Engineer</p>
                        <p className="mt-1 text-[13px] font-medium opacity-60">Avesta Labs · {months} months in</p>
                    </div>
                </GlassCard>

                {/* The numbers. */}
                <GlassCard role="group" aria-label="In numbers" className="flex min-h-[164px] flex-col justify-between gap-4 p-4 sm:p-5 lg:aspect-square lg:min-h-0">
                    <span aria-hidden className="grid size-12 place-items-center rounded-full bg-[#8b5cf6] text-white sm:size-14">
                        <HugeiconsIcon icon={SparklesIcon} className="size-5 sm:size-6" />
                    </span>
                    <div>
                        <p className="text-[24px] leading-none font-semibold tracking-[-0.03em] tabular-nums sm:text-[30px]">
                            40<span className="opacity-50">+</span>
                        </p>
                        <p className="mt-1 text-[11px] leading-snug font-semibold opacity-70">manual test cycles replaced by one eval loop</p>
                    </div>
                </GlassCard>

                {/* Open source. */}
                <GlassCard role="group" aria-label="Open source" className="flex min-h-[164px] flex-col justify-between gap-4 p-4 sm:p-5 lg:aspect-square lg:min-h-0">
                    <p className="text-[11px] font-semibold tracking-wide uppercase opacity-60">In public</p>
                    <ul className="flex flex-col gap-2.5">
                        {[
                            { n: projectCount, l: 'open-source projects', c: '#30d158' },
                            { n: postCount, l: 'technical write-ups', c: '#0a84ff' },
                            { n: '300+', l: 'LeetCode problems', c: '#ff9f0a' },
                        ].map((s) => (
                            <li key={s.l} className="flex items-center gap-2.5">
                                <span className="h-7 w-1 shrink-0 rounded-full" style={{ background: s.c }} />
                                <span className="leading-tight">
                                    <span className="block text-[17px] font-semibold tabular-nums">{s.n}</span>
                                    <span className="block text-[11px] font-medium opacity-60">{s.l}</span>
                                </span>
                            </li>
                        ))}
                    </ul>
                </GlassCard>

                {/* Building. */}
                <GlassCard role="group" aria-label="Building" className="col-span-2 flex items-center gap-4 p-4 sm:gap-5 sm:p-5">
                    <span aria-hidden className="grid size-[72px] shrink-0 place-items-center rounded-2xl bg-[radial-gradient(circle_at_30%_30%,#ffd60a_0_22%,transparent_23%),linear-gradient(135deg,#8b5cf6,#0a84ff)] text-white sm:size-[88px]">
                        <span className="text-[22px] font-bold tracking-[-0.04em]">IQ</span>
                    </span>
                    <div className="min-w-0 flex-1">
                        <p className="text-[11px] font-semibold tracking-wide uppercase opacity-60">Co-building</p>
                        <a href="https://www.ingestiq.ai" target="_blank" rel="noreferrer" className="mt-1 inline-flex items-center gap-1 text-[18px] leading-tight font-semibold tracking-[-0.02em] hover:underline">
                            IngestIQ.ai
                            <HugeiconsIcon icon={ArrowUpRight01Icon} className="size-4 opacity-60" />
                        </a>
                        <p className="mt-1 line-clamp-2 text-[13px] leading-snug font-medium opacity-60">Unstructured data in, AI-ready knowledge out: parsing, semantic chunking, hybrid search and MCP retrieval.</p>
                    </div>
                </GlassCard>

                {/* Reading. */}
                {latest && (
                    <GlassCard role="group" aria-label="Latest writing" className="col-span-2 flex items-center gap-4 p-4 sm:gap-5 sm:p-5">
                        <span aria-hidden className="grid size-[72px] shrink-0 place-items-center rounded-2xl bg-[linear-gradient(135deg,#ff375f,#ff9f0a)] text-white sm:size-[88px]">
                            <HugeiconsIcon icon={BookOpen01Icon} className="size-8" />
                        </span>
                        <div className="min-w-0 flex-1">
                            <p className="text-[11px] font-semibold tracking-wide uppercase opacity-60">Latest writing</p>
                            <Link href={latest.href} className="mt-1 line-clamp-2 text-[16px] leading-snug font-semibold tracking-[-0.015em] hover:underline">
                                {latest.title}
                            </Link>
                            <p className="mt-1 text-[12px] font-medium tabular-nums opacity-60">
                                {latest.date} · {latest.minutes} min read
                            </p>
                        </div>
                    </GlassCard>
                )}
            </div>
        </div>
    );
}
