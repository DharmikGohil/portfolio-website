'use client';

import { useEffect, useState } from 'react';

/*
 * The button that summons the bats. The effect itself is public/swarm-cursors.js (loaded in the
 * layout with data-trigger="none"): it wipes the page and lets a swarm of bat cursors rebuild it.
 * This only starts it, and steps aside while it runs.
 */

type Swarm = { start: () => void; isRunning: () => boolean };
const swarm = () => (window as unknown as { SwarmCursors?: Swarm }).SwarmCursors;

function BatMark({ className = '' }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
            <path d="M12 8.2c-.45 0-.8.6-.98 1.25l-.5-1.05-.3 1.55C9.1 8.7 6.1 7.9 1.5 8.9c1.7.7 2.75 1.95 2.9 3.7 1.4-.65 2.85-.55 3.8.55.65-.8 1.85-.95 2.65-.25.45.6.8 1.45 1.15 2.6.35-1.15.7-2 1.15-2.6.8-.7 2-.55 2.65.25.95-1.1 2.4-1.2 3.8-.55.15-1.75 1.2-3 2.9-3.7-4.6-1-7.6-.2-9.72 1.05l-.3-1.55-.5 1.05C12.8 8.8 12.45 8.2 12 8.2Z" />
        </svg>
    );
}

export function BatSwarm() {
    const [running, setRunning] = useState(false);
    const [waiting, setWaiting] = useState(false);

    useEffect(() => {
        const on = () => setRunning(true);
        const off = () => setRunning(false);
        addEventListener('swarm:start', on);
        addEventListener('swarm:exit', off);
        return () => {
            removeEventListener('swarm:start', on);
            removeEventListener('swarm:exit', off);
        };
    }, []);

    const summon = () => {
        // The script loads after everything else; give it a moment if it is not there yet.
        const go = (tries: number) => {
            const s = swarm();
            if (s) {
                setWaiting(false);
                s.start();
            } else if (tries > 0) setTimeout(() => go(tries - 1), 150);
            else setWaiting(false);
        };
        setWaiting(true);
        go(40);
    };

    if (running) return null;
    return (
        <div className="fixed right-3 bottom-3 z-[61] sm:right-5 sm:bottom-5">
            <button
                type="button"
                onClick={summon}
                disabled={waiting}
                aria-label="Summon the bats"
                title="Summon the bats: they wipe this page and rebuild it"
                className="group/bat press flex h-11 items-center gap-2 rounded-full bg-[#0f0f12] pr-1.5 pl-1.5 text-[13px] font-semibold text-white shadow-[0_10px_30px_-8px_rgb(0_0_0/0.55)] ring-1 ring-white/10 transition-[box-shadow,background-color] hover:bg-[#17171c] hover:shadow-[0_10px_34px_-6px_rgb(255_199_0/0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffc700] disabled:cursor-wait sm:pr-4"
            >
                <span className="grid size-8 place-items-center rounded-full bg-[#ffc700] text-[#0b0b0e]">
                    <BatMark className={`bat-flap size-5 ${waiting ? 'animate-pulse' : ''}`} />
                </span>
                <span className="hidden sm:inline">Summon the bats</span>
            </button>
        </div>
    );
}
