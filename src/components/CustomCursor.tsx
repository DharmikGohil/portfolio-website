"use client";

import * as React from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import {
    motion,
    useMotionValue,
    useSpring,
    useTransform,
    animate,
    type SpringOptions,
} from "framer-motion";

export interface CustomCursorProps {
    /** Text shown in the trailing label pill. */
    name?: string;
    /** Arrow + label fill color. */
    color?: string;
    /** Label text color. */
    textColor?: string;
    /** Arrow glyph size in pixels. */
    size?: number;
    /** Whether to show the trailing label pill. */
    showLabel?: boolean;
    /** Max ±degrees the label rocks by, driven by pointer velocity. */
    labelTiltStrength?: number;
    /** Scale applied while the mouse button is held. */
    pressScale?: number;
    /** Stacking order of the cursor layer. */
    zIndex?: number;
}

const ARROW_SPRING: SpringOptions = { stiffness: 380, damping: 32, mass: 0.6 };
const LABEL_SPRING: SpringOptions = { stiffness: 220, damping: 26, mass: 0.7 };

/**
 * Site-wide custom cursor. Replaces the OS cursor across the whole viewport
 * with a spring-following arrow and a trailing name pill. Automatically
 * disabled on coarse-pointer (touch) devices and for users who prefer reduced
 * motion, both of which keep the native cursor. The cursor layer is
 * pointer-events:none, so clicks, links, and inputs all work normally.
 */
export function CustomCursor({
    name = "Dharmik",
    color = "#7c5cd4",
    textColor = "#ffffff",
    size = 28,
    showLabel = true,
    labelTiltStrength = 25,
    pressScale = 0.9,
    zIndex = 9999,
}: CustomCursorProps) {
    const [enabled, setEnabled] = useState(false);
    const [visible, setVisible] = useState(false);
    const [pressed, setPressed] = useState(false);
    const [interactive, setInteractive] = useState(false);

    // Enable only on fine pointers without reduced-motion preference.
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

    // Toggle a class on <html> that hides the native cursor everywhere.
    useEffect(() => {
        if (!enabled) return;
        const root = document.documentElement;
        root.classList.add("custom-cursor-active");
        return () => root.classList.remove("custom-cursor-active");
    }, [enabled]);

    const mouseX = useMotionValue(-9999);
    const mouseY = useMotionValue(-9999);

    const arrowX = useSpring(mouseX, ARROW_SPRING);
    const arrowY = useSpring(mouseY, ARROW_SPRING);
    const labelX = useSpring(mouseX, LABEL_SPRING);
    const labelY = useSpring(mouseY, LABEL_SPRING);

    const scaleMV = useMotionValue(1);
    useEffect(() => {
        const controls = animate(scaleMV, pressed ? pressScale : 1, {
            type: "spring",
            stiffness: 500,
            damping: 28,
            mass: 0.5,
        });
        return () => controls.stop();
    }, [pressed, pressScale, scaleMV]);

    const labelTiltTarget = useMotionValue(0);
    const labelRotation = useSpring(labelTiltTarget, {
        stiffness: 200,
        damping: 24,
        mass: 0.6,
    });

    // Hover state: 0 = normal arrow, 1 = over an interactive element (ring).
    const hoverScale = useMotionValue(0);
    useEffect(() => {
        const controls = animate(hoverScale, interactive ? 1 : 0, {
            type: "spring",
            stiffness: 300,
            damping: 26,
            mass: 0.5,
        });
        return () => controls.stop();
    }, [interactive, hoverScale]);

    const ringSize = size * 1.6;
    // Ring is centered on the pointer; arrow is anchored at its tip.
    const ringX = useTransform(arrowX, (v) => v - ringSize / 2);
    const ringY = useTransform(arrowY, (v) => v - ringSize / 2);
    // Arrow fully fades out as the ring blooms; press scale still applies.
    const arrowScale = useTransform(
        [scaleMV, hoverScale],
        ([s, h]: number[]) => s * (1 - 0.4 * h),
    );
    const arrowOpacity = useTransform(hoverScale, (h) => 1 - h);
    const ringOpacity = useTransform(hoverScale, (h) => h);

    const lastSample = useRef<{ x: number; y: number; t: number } | null>(null);

    useEffect(() => {
        if (!enabled) return;

        const onMove = (e: MouseEvent) => {
            const x = e.clientX;
            const y = e.clientY;

            const now =
                typeof performance !== "undefined"
                    ? performance.now()
                    : Date.now();
            const last = lastSample.current;
            let vx = 0;
            if (last) {
                const dt = Math.max(1, now - last.t);
                vx = ((x - last.x) / dt) * 1000;
                const vy = ((y - last.y) / dt) * 1000;
                const speed = Math.hypot(vx, vy);
                const norm = Math.min(1, speed / 1500);
                const sign = vx === 0 ? 0 : vx > 0 ? 1 : -1;
                labelTiltTarget.set(sign * norm * labelTiltStrength);
            }
            lastSample.current = { x, y, t: now };

            mouseX.set(x);
            mouseY.set(y);
            setVisible(true);
        };

        const onDown = () => setPressed(true);
        const onUp = () => setPressed(false);
        const onLeave = () => {
            setVisible(false);
            lastSample.current = null;
            labelTiltTarget.set(0);
        };
        const onEnter = () => setVisible(true);

        const INTERACTIVE_SELECTOR =
            'a, button, [role="button"], input, textarea, select, label, summary, [data-cursor="interactive"]';
        const onOver = (e: MouseEvent) => {
            const el = e.target as Element | null;
            setInteractive(!!el?.closest?.(INTERACTIVE_SELECTOR));
        };

        window.addEventListener("mousemove", onMove);
        window.addEventListener("mousedown", onDown);
        window.addEventListener("mouseup", onUp);
        window.addEventListener("mouseover", onOver);
        document.addEventListener("mouseleave", onLeave);
        document.addEventListener("mouseenter", onEnter);
        return () => {
            window.removeEventListener("mousemove", onMove);
            window.removeEventListener("mousedown", onDown);
            window.removeEventListener("mouseup", onUp);
            window.removeEventListener("mouseover", onOver);
            document.removeEventListener("mouseleave", onLeave);
            document.removeEventListener("mouseenter", onEnter);
            setPressed(false);
        };
    }, [enabled, labelTiltStrength, mouseX, mouseY, labelTiltTarget]);

    const labelTranslateX = useTransform(labelX, (v) => v + size * 0.9);
    const labelTranslateY = useTransform(labelY, (v) => v + size * 0.2 + 6);

    if (!enabled) return null;

    const layerStyle: React.CSSProperties = {
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex,
    };

    return (
        <div style={layerStyle} aria-hidden>
            <style>{`
                html.custom-cursor-active,
                html.custom-cursor-active * { cursor: none !important; }
            `}</style>

            {/* Label trails behind the arrow */}
            {showLabel && (
                <motion.div
                    style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        x: labelTranslateX,
                        y: labelTranslateY,
                        rotate: labelRotation,
                        scale: scaleMV,
                        background: color,
                        borderRadius: 999,
                        padding: `${size * 0.18}px ${size * 0.36}px`,
                        boxShadow:
                            "0 4px 12px rgba(0,0,0,0.18), 0 1px 2px rgba(0,0,0,0.12)",
                        opacity: visible ? 1 : 0,
                        transformOrigin: "0% 50%",
                        transition: "opacity 140ms ease",
                        willChange: "transform, opacity",
                        userSelect: "none",
                        pointerEvents: "none",
                    }}
                >
                    <span
                        style={{
                            color: textColor,
                            fontSize: Math.max(7, size * 0.43),
                            lineHeight: 1.1,
                            fontWeight: 600,
                            fontFamily:
                                'var(--font-primary, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif)',
                            whiteSpace: "nowrap",
                            letterSpacing: 0.1,
                        }}
                    >
                        {name}
                    </span>
                </motion.div>
            )}

            {/* Hover ring — blooms around the pointer over interactive elements */}
            <motion.div
                style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    x: ringX,
                    y: ringY,
                    width: ringSize,
                    height: ringSize,
                    borderRadius: "50%",
                    border: `2px solid ${color}`,
                    background: `${color}59`,
                    boxShadow: `0 0 12px ${color}66`,
                    scale: hoverScale,
                    opacity: visible ? ringOpacity : 0,
                    willChange: "transform, opacity",
                    pointerEvents: "none",
                }}
            />

            {/* Arrow glyph, anchored at its tip */}
            <motion.div
                style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    x: arrowX,
                    y: arrowY,
                    scale: arrowScale,
                    width: size,
                    height: size,
                    opacity: visible ? arrowOpacity : 0,
                    transformOrigin: "0% 0%",
                    transition: "opacity 140ms ease",
                    willChange: "transform, opacity",
                    pointerEvents: "none",
                }}
            >
                <svg
                    width={size}
                    height={size}
                    viewBox="0 0 28 28"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    style={{ display: "block", overflow: "visible" }}
                >
                    <path
                        d="M5 3 L23 14 L14 16 L11 24 Z"
                        fill={color}
                        stroke="rgba(0,0,0,0.18)"
                        strokeWidth={0.6}
                        strokeLinejoin="round"
                    />
                </svg>
            </motion.div>
        </div>
    );
}

export default CustomCursor;
