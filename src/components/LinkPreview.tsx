"use client";

import React, { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { InlineCode } from "@/once-ui/components";

export interface LinkPreviewProps {
    /** Destination URL (also the site that gets screenshotted for the preview). */
    url: string;
    /** Visible link content. */
    children: ReactNode;
    /** Preview card width in pixels. */
    width?: number;
    /** Preview card height in pixels. */
    height?: number;
    /** Render the link with the InlineCode chip styling. */
    asCode?: boolean;
    /** Additional className for the anchor. */
    className?: string;
}

/**
 * A link that reveals a live screenshot preview of its destination on hover /
 * focus. The screenshot is produced on the fly by the public microlink API, so
 * no API key or build step is required. Falls back gracefully if the image
 * can't load. Preview is skipped for reduced-motion users.
 */
export function LinkPreview({
    url,
    children,
    width = 220,
    height = 140,
    asCode = true,
    className,
}: LinkPreviewProps) {
    const [open, setOpen] = useState(false);
    const [loaded, setLoaded] = useState(false);
    const [failed, setFailed] = useState(false);
    const [reducedMotion, setReducedMotion] = useState(false);

    // Microlink screenshot endpoint — `embed=screenshot.url` returns the image
    // directly so it can be used as an <img> src.
    const src = `https://api.microlink.io/?url=${encodeURIComponent(
        url,
    )}&screenshot=true&meta=false&embed=screenshot.url&colorScheme=dark&viewport.width=${
        width * 3
    }&viewport.height=${height * 3}`;

    useEffect(() => {
        if (typeof window !== "undefined" && window.matchMedia) {
            setReducedMotion(
                window.matchMedia("(prefers-reduced-motion: reduce)").matches,
            );
        }
    }, []);

    // Preload so the card appears as soon as the (on-demand) screenshot is
    // ready. Flip `loaded` when it succeeds so the first hover isn't blank.
    useEffect(() => {
        if (reducedMotion) return;
        setLoaded(false);
        setFailed(false);
        const img = new Image();
        img.onload = () => setLoaded(true);
        img.onerror = () => setFailed(true);
        img.src = src;
    }, [src, reducedMotion]);

    const showPreview = open && !failed && !reducedMotion;

    const linkInner = asCode ? <InlineCode>{children}</InlineCode> : children;

    return (
        <span
            style={{ position: "relative", display: "inline-block" }}
            onMouseEnter={() => setOpen(true)}
            onMouseLeave={() => setOpen(false)}
        >
            <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className={className}
                onFocus={() => setOpen(true)}
                onBlur={() => setOpen(false)}
                style={{
                    textDecoration: "none",
                    color: "inherit",
                    cursor: "pointer",
                }}
            >
                {linkInner}
            </a>

            <AnimatePresence>
                {showPreview && (
                    <motion.span
                        initial={{ opacity: 0, y: 8, scale: 0.94 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.94 }}
                        transition={{ duration: 0.18, ease: "easeOut" }}
                        style={{
                            position: "absolute",
                            bottom: "calc(100% + 10px)",
                            left: "50%",
                            x: "-50%",
                            zIndex: 60,
                            display: "block",
                            padding: 4,
                            borderRadius: 14,
                            background: "var(--surface-background, #1c1f26)",
                            border: "1px solid var(--neutral-alpha-medium, rgba(255,255,255,0.12))",
                            boxShadow: "0 12px 40px rgba(0,0,0,0.45)",
                            pointerEvents: "none",
                        }}
                    >
                        {loaded ? (
                            <img
                                src={src}
                                width={width}
                                height={height}
                                alt={`Preview of ${url}`}
                                style={{
                                    display: "block",
                                    width,
                                    height,
                                    objectFit: "cover",
                                    borderRadius: 10,
                                }}
                            />
                        ) : (
                            <span
                                aria-label="Loading preview"
                                style={{
                                    display: "block",
                                    width,
                                    height,
                                    borderRadius: 10,
                                    background:
                                        "linear-gradient(90deg, var(--neutral-alpha-weak, rgba(255,255,255,0.05)) 25%, var(--neutral-alpha-medium, rgba(255,255,255,0.12)) 50%, var(--neutral-alpha-weak, rgba(255,255,255,0.05)) 75%)",
                                    backgroundSize: "200% 100%",
                                    animation: "linkpreview-shimmer 1.2s ease-in-out infinite",
                                }}
                            />
                        )}
                        <style>{`
                            @keyframes linkpreview-shimmer {
                                0% { background-position: 200% 0; }
                                100% { background-position: -200% 0; }
                            }
                        `}</style>
                    </motion.span>
                )}
            </AnimatePresence>
        </span>
    );
}

export default LinkPreview;
