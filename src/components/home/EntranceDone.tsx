'use client';

import { useEffect } from 'react';

import { ENTERED_KEY } from '@/components/site/head-script';

/** Marks the home page's entrance as played, so it runs once per session. Draws nothing. */
export function EntranceDone() {
    useEffect(() => {
        const id = window.setTimeout(() => {
            document.documentElement.setAttribute('data-entered', '');
            try {
                sessionStorage.setItem(ENTERED_KEY, '1');
            } catch {}
        }, 2800);
        return () => window.clearTimeout(id);
    }, []);
    return null;
}
