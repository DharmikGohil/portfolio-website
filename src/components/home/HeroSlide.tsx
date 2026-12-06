'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';

import { GlassSlideToConfirm } from '@/components/liquid-glass';
import { SWEEP, pullPage, sweepFrom, sweepPage } from '@/components/liquid-glass/glass-sweep';
import { ENTERED_KEY } from '@/components/site/head-script';

/**
 * The page's one call to action, as on the kit's own landing page: the page leans in as the
 * thumb is pulled, the projects load while the track draws in, then a ring of colour opens from
 * where the slide ended and the projects are there behind it.
 */
export function HeroSlide() {
    const router = useRouter();
    const slide = useRef<HTMLDivElement>(null);
    const slider = () => slide.current?.querySelector('[role="slider"]');

    useEffect(() => {
        const pill = slider();
        if (pill) return pullPage(pill, 'center');
    }, []);

    // The entrance plays once per session.
    useEffect(() => {
        const id = window.setTimeout(() => {
            document.documentElement.setAttribute('data-entered', '');
            try {
                sessionStorage.setItem(ENTERED_KEY, '1');
            } catch {}
        }, 2800);
        return () => window.clearTimeout(id);
    }, []);

    const openWork = async () => {
        router.prefetch('/work');
        const pill = slider();
        const work = new Promise((leaned) => window.setTimeout(leaned, SWEEP.gather));
        if (pill && sweepPage({ ...sweepFrom(pill, 'center'), under: null, colors: null, tune: { edge: 30, tones: 0.15, linger: 0.3, sink: 1, beat: 380 } as never, work, change: () => router.push('/work') })) {
            return work;
        }
        // No sweep (reduced motion, no WebGL, no view transitions): the check shows for a beat, then the page turns.
        await new Promise((r) => window.setTimeout(r, 520));
        router.push('/work');
    };

    return (
        <div ref={slide} className="flex w-full justify-center">
            {/* Room for the held thumb's shadow: the page leans in around this box. */}
            <div data-sweep-keep="" className="-mx-20 -mt-8 -mb-28 box-content w-full max-w-sm rounded-[80px] px-20 pt-8 pb-28">
                <GlassSlideToConfirm size="xl" fill={false} pendingLabel="Opening" successLabel="Opening" onConfirm={openWork}>
                    Slide to see my work
                </GlassSlideToConfirm>
            </div>
        </div>
    );
}
