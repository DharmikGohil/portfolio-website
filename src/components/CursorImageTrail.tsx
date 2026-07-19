"use client";

import React, { type ReactNode, type RefObject } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useCursorTrail } from "./useCursorTrail";

export interface CursorImageTrailProps {
    /** Array of image URLs to cycle through in the trail. */
    images: string[];
    /** Width and height of each trail image in pixels. */
    imageSize?: number;
    /** Maximum number of images simultaneously visible in the trail. */
    trailLength?: number;
    /** Minimum cursor travel in pixels before a new image is spawned. */
    spawnDistance?: number;
    /** Maximum random rotation (±degrees) applied to each image. */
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

export function CursorImageTrail({
    images,
    imageSize = 120,
    trailLength = 8,
    spawnDistance = 80,
    rotationRange = 20,
    containerRef,
    overlay = false,
    excludeCenterWidth = 1024,
    className,
    children,
}: CursorImageTrailProps) {
    const { wrapperRef, enabled, trail } = useCursorTrail({
        hasContent: images.length > 0,
        overlay,
        excludeCenterWidth,
        spawnPadding: imageSize / 2,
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
                            const src = images[item.seq % images.length];
                            return (
                                <motion.img
                                    key={item.id}
                                    src={src}
                                    alt=""
                                    draggable={false}
                                    initial={{ opacity: 0, scale: 0.3 }}
                                    animate={{
                                        opacity: 0.15 + 0.85 * factor,
                                        scale: 0.55 + 0.45 * factor,
                                    }}
                                    exit={{ opacity: 0, scale: 0.3 }}
                                    transition={{ duration: 0.4, ease: "easeOut" }}
                                    style={{
                                        position: overlay ? "fixed" : "absolute",
                                        left: item.x,
                                        top: item.y,
                                        width: imageSize,
                                        height: imageSize,
                                        x: "-50%",
                                        y: "-50%",
                                        rotate: item.rotation,
                                        objectFit: "cover",
                                        borderRadius: 12,
                                        boxShadow: "0 10px 30px rgba(0,0,0,0.35)",
                                    }}
                                />
                            );
                        })}
                    </AnimatePresence>
                </div>
            )}

            {children}
        </div>
    );
}

export default CursorImageTrail;
