'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import { Cancel01Icon, VolumeHighIcon, VolumeOffIcon } from '@hugeicons/core-free-icons';


/*
 * The bats. A swarm drawn on a canvas that lies over the page but never takes a click: the page
 * stays fully usable while they fly. They burst out of the button, circle wherever the pointer is
 * (or drift on their own when it rests, as on a phone), scatter from a tap, and leave when the
 * music ends or when they are sent home.
 */

const MUSIC = '/audio/the-batman.mp3';
const VOLUME = 0.55;

type Bat = {
    x: number;
    y: number;
    vx: number;
    vy: number;
    size: number; // half the wingspan, px
    phase: number; // wingbeat
    beat: number; // wingbeats per second
    orbit: number; // radius it likes to circle at
    dir: 1 | -1; // which way it circles
    max: number; // top speed, px/s
    angle: number;
    born: number; // seconds until it leaves the button
    ex: number; // where it heads when leaving
    ey: number;
};

function BatMark({ className = '' }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
            <path d="M12 8.2c-.45 0-.8.6-.98 1.25l-.5-1.05-.3 1.55C9.1 8.7 6.1 7.9 1.5 8.9c1.7.7 2.75 1.95 2.9 3.7 1.4-.65 2.85-.55 3.8.55.65-.8 1.85-.95 2.65-.25.45.6.8 1.45 1.15 2.6.35-1.15.7-2 1.15-2.6.8-.7 2-.55 2.65.25.95-1.1 2.4-1.2 3.8-.55.15-1.75 1.2-3 2.9-3.7-4.6-1-7.6-.2-9.72 1.05l-.3-1.55-.5 1.05C12.8 8.8 12.45 8.2 12 8.2Z" />
        </svg>
    );
}

/** One bat, in its own frame: forward is up, the wings reach to x = ±1. */
function drawBat(ctx: CanvasRenderingContext2D, flap: number, stroke: boolean) {
    const wing = () => {
        const tipY = -0.05 - 0.62 * flap;
        const elbowY = -0.22 - 0.34 * flap;
        ctx.moveTo(0.06, -0.14);
        ctx.quadraticCurveTo(0.3, elbowY - 0.08, 0.5, elbowY);
        ctx.quadraticCurveTo(0.78, tipY - 0.12, 1, tipY);
        // the trailing edge, in three scallops back to the hip
        const pts: [number, number][] = [
            [0.74, 0.02 - 0.42 * flap],
            [0.46, 0.08 - 0.22 * flap],
            [0.07, 0.13],
        ];
        let px = 1;
        let py = tipY;
        for (const [x, y] of pts) {
            ctx.quadraticCurveTo((px + x) / 2, Math.min(py, y) - 0.1, x, y);
            px = x;
            py = y;
        }
    };
    ctx.beginPath();
    wing();
    ctx.save();
    ctx.scale(-1, 1);
    wing();
    ctx.restore();
    ctx.fill();
    if (stroke) ctx.stroke();
    // body, head and ears, filled on their own so the wings' winding cannot cut a seam through them
    ctx.beginPath();
    ctx.moveTo(0.085, 0);
    ctx.ellipse(0, 0, 0.085, 0.2, 0, 0, Math.PI * 2);
    ctx.moveTo(0.075, -0.2);
    ctx.arc(0, -0.2, 0.075, 0, Math.PI * 2);
    ctx.moveTo(0.03, -0.25);
    ctx.lineTo(0.075, -0.36);
    ctx.lineTo(0.075, -0.22);
    ctx.moveTo(-0.03, -0.25);
    ctx.lineTo(-0.075, -0.36);
    ctx.lineTo(-0.075, -0.22);
    ctx.fill();
    if (stroke) ctx.stroke();
}

export function BatSwarm() {
    const [state, setState] = useState<'idle' | 'flying' | 'leaving'>('idle');
    const [muted, setMuted] = useState(false);
    const [hint, setHint] = useState(false);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const buttonRef = useRef<HTMLDivElement>(null);
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const modeRef = useRef<'flying' | 'leaving'>('flying');
    const originRef = useRef({ x: 0, y: 0 });

    const fade = useCallback((to: number, ms: number, done?: () => void) => {
        const a = audioRef.current;
        if (!a) return done?.();
        const from = a.volume;
        const t0 = performance.now();
        const step = () => {
            const k = Math.min(1, (performance.now() - t0) / ms);
            try {
                a.volume = from + (to - from) * k;
            } catch {}
            if (k < 1) requestAnimationFrame(step);
            else done?.();
        };
        step();
    }, []);

    const sendHome = useCallback(() => {
        if (modeRef.current === 'leaving') return;
        modeRef.current = 'leaving';
        setState('leaving');
        setHint(false);
        fade(0, 900, () => audioRef.current?.pause());
    }, [fade]);

    const summon = () => {
        const r = buttonRef.current?.getBoundingClientRect();
        originRef.current = r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : { x: innerWidth - 40, y: innerHeight - 40 };
        modeRef.current = 'flying';
        setState('flying');
        setHint(true);
        const a = audioRef.current ?? new Audio(MUSIC);
        audioRef.current = a;
        a.currentTime = 0;
        a.volume = 0;
        a.muted = muted;
        a.onended = () => sendHome();
        a.play().then(() => fade(VOLUME, 1200)).catch(() => {});
    };

    const toggleSound = () => {
        const next = !muted;
        setMuted(next);
        if (audioRef.current) audioRef.current.muted = next;
    };

    // The hint fades after a few seconds.
    useEffect(() => {
        if (!hint) return;
        const t = setTimeout(() => setHint(false), 4200);
        return () => clearTimeout(t);
    }, [hint]);

    // Esc sends them home.
    useEffect(() => {
        if (state !== 'flying') return;
        const onKey = (e: KeyboardEvent) => {
            // Checked before anything else handles the key, so an open menu, list or dialog keeps its Esc.
            if (e.key === 'Escape' && !e.defaultPrevented && !document.querySelector('[role="dialog"], [role="menu"], [role="listbox"]')) sendHome();
        };
        addEventListener('keydown', onKey, true);
        return () => removeEventListener('keydown', onKey, true);
    }, [state, sendHome]);

    // Stop the music if the page goes away mid-flight.
    useEffect(() => () => audioRef.current?.pause(), []);

    // The flight itself.
    const flying = state !== 'idle';
    useEffect(() => {
        if (!flying) return;
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');
        if (!canvas || !ctx) return;

        const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
        const small = innerWidth < 640;
        const count = calm ? 14 : small ? 34 : 64;
        let W = 0;
        let H = 0;
        const resize = () => {
            const dpr = Math.min(2, devicePixelRatio || 1);
            W = innerWidth;
            H = innerHeight;
            canvas.width = W * dpr;
            canvas.height = H * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };
        resize();
        addEventListener('resize', resize);

        const o = originRef.current;
        const rand = (a: number, b: number) => a + Math.random() * (b - a);
        const bats: Bat[] = Array.from({ length: count }, (_, i) => {
            // out of the button, fanning up and away from the corner
            const a = rand(-Math.PI * 0.95, -Math.PI * 0.45);
            const sp = rand(280, 620);
            return {
                x: o.x,
                y: o.y,
                vx: Math.cos(a) * sp,
                vy: Math.sin(a) * sp,
                size: rand(small ? 10 : 12, small ? 16 : 22),
                phase: rand(0, Math.PI * 2),
                beat: rand(5.5, 8.5),
                orbit: rand(50, small ? 140 : 220),
                dir: Math.random() < 0.5 ? 1 : -1,
                max: rand(220, 360) * (calm ? 0.45 : 1),
                angle: a + Math.PI / 2,
                born: (i / count) * 0.7,
                ex: 0,
                ey: 0,
            };
        });

        // Where they gather: the pointer while it moves, else a point that wanders the screen.
        const pointer = { x: o.x, y: o.y, at: -10 };
        const onMove = (e: PointerEvent) => {
            pointer.x = e.clientX;
            pointer.y = e.clientY;
            pointer.at = performance.now() / 1000;
        };
        // A tap or click scatters the bats near it.
        const onDown = (e: PointerEvent) => {
            onMove(e);
            for (const b of bats) {
                const dx = b.x - e.clientX;
                const dy = b.y - e.clientY;
                const d = Math.hypot(dx, dy) || 1;
                if (d < 180) {
                    const k = (1 - d / 180) * 900;
                    b.vx += (dx / d) * k;
                    b.vy += (dy / d) * k;
                }
            }
        };
        addEventListener('pointermove', onMove, { passive: true });
        addEventListener('pointerdown', onDown, { passive: true });

        let leavingSet = false;
        let last = performance.now();
        let t = 0;
        let raf = 0;
        const frame = (now: number) => {
            const dt = Math.min(0.033, (now - last) / 1000);
            last = now;
            t += dt;
            const leaving = modeRef.current === 'leaving';
            if (leaving && !leavingSet) {
                leavingSet = true;
                for (const b of bats) {
                    // straight out, the way it was heading, past the nearest edge
                    const a = Math.atan2(b.vy, b.vx) + rand(-0.5, 0.5);
                    const reach = Math.hypot(W, H);
                    b.ex = b.x + Math.cos(a) * reach;
                    b.ey = b.y + Math.sin(a) * reach;
                    b.max *= 1.9;
                }
            }

            const live = now / 1000 - pointer.at < 3.5;
            const gx = live ? pointer.x : W * (0.5 + 0.34 * Math.sin(t * 0.23)) ;
            const gy = live ? pointer.y : H * (0.45 + 0.28 * Math.sin(t * 0.31 + 1.3));

            const dark = document.documentElement.dataset.theme === 'dark';
            ctx.clearRect(0, 0, W, H);

            // A faint bat-signal glow where they gather.
            if (!leaving) {
                const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, small ? 200 : 320);
                g.addColorStop(0, dark ? 'rgba(255,214,10,0.2)' : 'rgba(255,190,0,0.12)');
                g.addColorStop(1, 'rgba(255,214,10,0)');
                ctx.fillStyle = g;
                ctx.fillRect(0, 0, W, H);
            }

            ctx.fillStyle = dark ? '#0c0c11' : '#16161b';
            ctx.strokeStyle = 'rgba(255,214,10,0.38)';
            let out = 0;
            for (let i = 0; i < bats.length; i++) {
                const b = bats[i];
                if (b.born > 0) {
                    b.born -= dt;
                    continue;
                }
                let ax = 0;
                let ay = 0;
                if (leaving) {
                    const dx = b.ex - b.x;
                    const dy = b.ey - b.y;
                    const d = Math.hypot(dx, dy) || 1;
                    ax = ((dx / d) * b.max - b.vx) * 2.5;
                    ay = ((dy / d) * b.max - b.vy) * 2.5;
                } else {
                    const dx = gx - b.x;
                    const dy = gy - b.y;
                    const d = Math.hypot(dx, dy) || 1;
                    const rx = dx / d;
                    const ry = dy / d;
                    // in towards the orbit, then round it
                    const pull = Math.max(-1, Math.min(1, (d - b.orbit) / b.orbit));
                    let wx = rx * pull - ry * b.dir * 0.95;
                    let wy = ry * pull + rx * b.dir * 0.95;
                    const wl = Math.hypot(wx, wy) || 1;
                    wx /= wl;
                    wy /= wl;
                    ax = (wx * b.max - b.vx) * 2.2;
                    ay = (wy * b.max - b.vy) * 2.2;
                    // keep a little room from the others
                    for (let j = 0; j < bats.length; j++) {
                        if (j === i) continue;
                        const n = bats[j];
                        const sx = b.x - n.x;
                        const sy = b.y - n.y;
                        const s2 = sx * sx + sy * sy;
                        if (s2 > 0 && s2 < 900) {
                            const s = Math.sqrt(s2);
                            ax += (sx / s) * (30 - s) * 18;
                            ay += (sy / s) * (30 - s) * 18;
                        }
                    }
                    // and a flutter of their own
                    ax += Math.sin(t * 3.1 + i * 1.7) * 120;
                    ay += Math.cos(t * 2.7 + i * 2.3) * 120;
                }
                b.vx += ax * dt;
                b.vy += ay * dt;
                const sp = Math.hypot(b.vx, b.vy);
                const cap = b.max * 1.6;
                if (sp > cap) {
                    b.vx = (b.vx / sp) * cap;
                    b.vy = (b.vy / sp) * cap;
                }
                b.x += b.vx * dt;
                b.y += b.vy * dt;
                b.phase += dt * b.beat * Math.PI * 2 * (calm ? 0.5 : 1);

                // turn towards where it flies, smoothly
                const want = Math.atan2(b.vy, b.vx) + Math.PI / 2;
                let da = want - b.angle;
                da = Math.atan2(Math.sin(da), Math.cos(da));
                b.angle += da * Math.min(1, dt * 8);

                const m = 60;
                if (b.x < -m || b.y < -m || b.x > W + m || b.y > H + m) {
                    out++;
                    if (leaving) continue;
                }
                ctx.save();
                ctx.translate(b.x, b.y);
                ctx.rotate(b.angle);
                ctx.scale(b.size, b.size);
                ctx.lineWidth = 0.9 / b.size;
                drawBat(ctx, Math.sin(b.phase), dark);
                ctx.restore();
            }

            if (leaving && out >= bats.length) {
                setState('idle');
                return;
            }
            raf = requestAnimationFrame(frame);
        };
        raf = requestAnimationFrame(frame);

        return () => {
            cancelAnimationFrame(raf);
            removeEventListener('resize', resize);
            removeEventListener('pointermove', onMove);
            removeEventListener('pointerdown', onDown);
        };
    }, [flying]);

    return (
        <>
            {flying && <canvas ref={canvasRef} aria-hidden className="pointer-events-none fixed inset-0 z-[60] h-full w-full" />}
            <div className="fixed right-3 bottom-3 z-[61] flex flex-col items-end gap-2 sm:right-5 sm:bottom-5">
                <p
                    role="status"
                    className={`pointer-events-none rounded-full bg-[#111] px-3 py-1.5 text-[12px] font-medium text-[#ffd60a]/90 shadow-lg transition-[opacity,translate] duration-500 ${
                        hint ? 'translate-y-0 opacity-100' : 'translate-y-1 opacity-0'
                    }`}
                >
                    <span className="hidden sm:inline">They follow your cursor. Click to scatter them.</span>
                    <span className="sm:hidden">Tap anywhere to scatter them.</span>
                </p>
                <div ref={buttonRef}>
                    {state === 'idle' ? (
                        <button
                            type="button"
                            onClick={summon}
                            aria-label="Summon the bats"
                            title="Summon the bats"
                            className="group/bat press flex h-11 items-center gap-2 rounded-full bg-[#0f0f12] pr-1.5 pl-1.5 text-[13px] font-semibold text-white shadow-[0_10px_30px_-8px_rgb(0_0_0/0.55)] ring-1 ring-white/10 transition-[box-shadow,background-color] hover:bg-[#17171c] hover:shadow-[0_10px_34px_-6px_rgb(255_214_10/0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffd60a] sm:pr-4"
                        >
                            <span className="grid size-8 place-items-center rounded-full bg-[#ffd60a] text-[#0f0f12]">
                                <BatMark className="bat-flap size-5" />
                            </span>
                            <span className="hidden sm:inline">Summon bats</span>
                        </button>
                    ) : (
                        <div role="group" aria-label="Bats" className="flex h-11 items-center gap-1 rounded-full bg-[#0f0f12] p-1 shadow-[0_10px_30px_-8px_rgb(0_0_0/0.55)] ring-1 ring-white/10">
                            <button
                                type="button"
                                onClick={toggleSound}
                                aria-pressed={!muted}
                                aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
                                title={muted ? 'Sound off' : 'Sound on'}
                                className="press grid size-9 place-items-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-[#ffd60a]"
                            >
                                <HugeiconsIcon icon={muted ? VolumeOffIcon : VolumeHighIcon} className="size-[18px]" />
                            </button>
                            <button
                                type="button"
                                onClick={sendHome}
                                disabled={state === 'leaving'}
                                className="press flex h-9 items-center gap-1.5 rounded-full bg-[#ffd60a] px-3.5 text-[13px] font-semibold text-[#0f0f12] transition-[background-color,opacity] hover:bg-[#ffe14d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffd60a] disabled:opacity-60"
                            >
                                <HugeiconsIcon icon={Cancel01Icon} className="size-4" />
                                {state === 'leaving' ? 'Flying home' : 'Send them home'}
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}
