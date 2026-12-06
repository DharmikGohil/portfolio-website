'use client';

// Opens the site search from anywhere (the header's button, ⌘K, a link on a page).
const listeners = new Set<() => void>();
export const openPalette = () => listeners.forEach((l) => l());
export function onOpenPalette(l: () => void) {
    listeners.add(l);
    return () => {
        listeners.delete(l);
    };
}
