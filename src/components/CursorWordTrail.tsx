"use client";

import React, { type ReactNode, type RefObject } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useCursorTrail } from "./useCursorTrail";

export interface CursorWordTrailProps {
    /** Words/phrases to cycle through in the trail. */
    words: string[];
    /** Maximum number of words simultaneously visible. */
    trailLength?: number;
    /** Minimum cursor travel in pixels before a new word is spawned. */
    spawnDistance?: number;
    /** Maximum random rotation (±degrees) applied to each word. */
    rotationRange?: number;
    /** Optional ref to a container element to track. Ignored with `overlay`. */
    containerRef?: RefObject<HTMLElement>;
    /** Fixed, full-window overlay confined to the side gutters. */
    overlay?: boolean;
    /** Centered content-column width (px) to keep clear in overlay mode. */
    excludeCenterWidth?: number;
    /** Additional className for the outer wrapper div. */
    className?: string;
    /** Optional content rendered inside the trail container. */
    children?: ReactNode;
}

/**
 * A cursor trail that spawns text tags instead of images — ideal for showing
 * skills, tools, or keywords that are personal to the site owner.
 */
export function CursorWordTrail({
    words,
    trailLength = 6,
    spawnDistance = 90,
    rotationRange = 14,
    containerRef,
    overlay = false,
    excludeCenterWidth = 1024,
    className,
    children,
}: CursorWordTrailProps) {
    const { wrapperRef, enabled, trail } = useCursorTrail({
        hasContent: words.length > 0,
        overlay,
        excludeCenterWidth,
        spawnPadding: 90,
        spawnDistance,
        rotationRange,
        trailLength,
        containerRef,
    });

    const total = trail.length;

    const wrapperStyle: React.CSSProperties = overlay
        ? {
              position: "fixed",
              inset: 0,
              pointerEvents: "none",
              overflow: "hidden",
              zIndex: 0,
          }
        : { position: "relative", overflow: "hidden" };

    return (
        <div ref={wrapperRef} className={className} style={wrapperStyle}>
            {enabled && (
                <div
                    aria-hidden
                    style={{
                        position: "absolute",
                        inset: 0,
                        pointerEvents: "none",
                        zIndex: overlay ? undefined : 1,
                    }}
                >
                    <AnimatePresence>
                        {trail.map((item, index) => {
                            const factor = total > 1 ? (index + 1) / total : 1;
                            const word = words[item.seq % words.length];
                            return (
                                <motion.span
                                    key={item.id}
                                    initial={{ opacity: 0, scale: 0.6 }}
                                    animate={{
                                        opacity: 0.2 + 0.8 * factor,
                                        scale: 0.7 + 0.3 * factor,
                                    }}
                                    exit={{ opacity: 0, scale: 0.6 }}
                                    transition={{ duration: 0.4, ease: "easeOut" }}
                                    style={{
                                        position: overlay ? "fixed" : "absolute",
                                        left: item.x,
                                        top: item.y,
                                        x: "-50%",
                                        y: "-50%",
                                        rotate: item.rotation,
                                        whiteSpace: "nowrap",
                                        fontFamily:
                                            "var(--font-code, monospace)",
                                        fontSize: 14,
                                        fontWeight: 500,
                                        letterSpacing: "0.02em",
                                        padding: "8px 14px",
                                        borderRadius: 9999,
                                        color: "var(--brand-on-background-strong, #7c5cd4)",
                                        background:
                                            "var(--neutral-alpha-weak, rgba(255,255,255,0.05))",
                                        border: "1px solid var(--neutral-alpha-medium, rgba(255,255,255,0.12))",
                                        backdropFilter: "blur(6px)",
                                        boxShadow: "0 8px 24px rgba(0,0,0,0.28)",
                                    }}
                                >
                                    {word}
                                </motion.span>
                            );
                        })}
                    </AnimatePresence>
                </div>
            )}

            {children}
        </div>
    );
}

export default CursorWordTrail;
