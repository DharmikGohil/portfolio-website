"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

export interface TrailPoint {
    id: number;
    x: number;
    y: number;
    rotation: number;
    /** Monotonic spawn sequence — use `seq % items.length` to pick content. */
    seq: number;
}

export interface UseCursorTrailOptions {
    /** Whether there is any content to spawn (e.g. images/words length > 0). */
    hasContent: boolean;
    /** Fixed, full-window overlay tracking the whole window. */
    overlay?: boolean;
    /** Centered content-column width (px) to keep clear in overlay mode. */
    excludeCenterWidth?: number;
    /** Half-footprint (px) kept clear around the content column / viewport edge. */
    spawnPadding?: number;
    /** Minimum cursor travel (px) before a new point is spawned. */
    spawnDistance?: number;
    /** Maximum random rotation (±degrees) per point. */
    rotationRange?: number;
    /** Maximum simultaneous points. */
    trailLength?: number;
    /** How long (ms) each point lives before it fades out. */
    lifespan?: number;
    /** Element to track when not in overlay mode. */
    containerRef?: RefObject<HTMLElement>;
}

/**
 * Shared engine for cursor-following trails. Handles pointer/reduced-motion
 * gating, gutter-only spawning in overlay mode, distance throttling, and trail
 * trimming. Content-agnostic: callers map each point's `seq` to whatever they
 * want to render (image, word, shape...).
 */
export function useCursorTrail({
    hasContent,
    overlay = false,
    excludeCenterWidth = 1024,
    spawnPadding = 70,
    spawnDistance = 80,
    rotationRange = 20,
    trailLength = 8,
    lifespan = 900,
    containerRef,
}: UseCursorTrailOptions) {
    const wrapperRef = useRef<HTMLDivElement>(null);
    const [trail, setTrail] = useState<TrailPoint[]>([]);
    const [enabled, setEnabled] = useState(false);

    const lastSpawn = useRef<{ x: number; y: number } | null>(null);
    const idCounter = useRef(0);
    const seqCounter = useRef(0);
    const timers = useRef<Map<number, ReturnType<typeof setTimeout>>>(new Map());

    // Fine pointers only, and never when reduced motion is requested.
    useEffect(() => {
        if (typeof window === "undefined" || !window.matchMedia) return;
        const finePointer = window.matchMedia("(pointer: fine)");
        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        );
        const update = () =>
            setEnabled(finePointer.matches && !reducedMotion.matches);
        update();
        finePointer.addEventListener("change", update);
        reducedMotion.addEventListener("change", update);
        return () => {
            finePointer.removeEventListener("change", update);
            reducedMotion.removeEventListener("change", update);
        };
    }, []);

    useEffect(() => {
        if (!enabled || !hasContent) return;

        const target: HTMLElement | Window | null = overlay
            ? window
            : containerRef?.current ?? wrapperRef.current;
        if (!target) return;

        const spawn = (x: number, y: number) => {
            const last = lastSpawn.current;
            const travelled = last
                ? Math.hypot(x - last.x, y - last.y)
                : Infinity;
            if (travelled < spawnDistance) return;
            lastSpawn.current = { x, y };

            const rotation = (Math.random() * 2 - 1) * rotationRange;
            const id = idCounter.current++;
            const seq = seqCounter.current++;

            setTrail((prev) =>
                [...prev, { id, x, y, rotation, seq }].slice(-trailLength),
            );

            // Each point fades out on its own, so the trail clears even when
            // the cursor stops moving.
            const timer = setTimeout(() => {
                setTrail((prev) => prev.filter((p) => p.id !== id));
                timers.current.delete(id);
            }, lifespan);
            timers.current.set(id, timer);
        };

        const handleMove = (event: MouseEvent) => {
            if (overlay) {
                const vw = window.innerWidth;
                // No meaningful gutters on this viewport.
                if (vw < excludeCenterWidth + spawnPadding * 2) return;
                const half = excludeCenterWidth / 2 + spawnPadding;
                // Cursor is over the centered content column.
                if (Math.abs(event.clientX - vw / 2) < half) return;
                spawn(event.clientX, event.clientY);
            } else {
                const rect = (target as HTMLElement).getBoundingClientRect();
                spawn(event.clientX - rect.left, event.clientY - rect.top);
            }
        };

        const handleLeave = () => {
            lastSpawn.current = null;
        };

        const pendingTimers = timers.current;

        target.addEventListener("mousemove", handleMove as EventListener);
        target.addEventListener("mouseleave", handleLeave);
        return () => {
            target.removeEventListener("mousemove", handleMove as EventListener);
            target.removeEventListener("mouseleave", handleLeave);
            pendingTimers.forEach((timer) => clearTimeout(timer));
            pendingTimers.clear();
        };
    }, [
        enabled,
        hasContent,
        overlay,
        excludeCenterWidth,
        spawnPadding,
        spawnDistance,
        rotationRange,
        trailLength,
        lifespan,
        containerRef,
    ]);

    return { wrapperRef, enabled, trail };
}
