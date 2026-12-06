'use client';

import { GlassToaster } from '@/components/liquid-glass/glass-toast';

/** The toaster, once for the whole site: toasts arrive at the bottom, the page leaning in towards them. */
export function Toasts() {
    return <GlassToaster side="bottom" align="center" title="Notifications" aria-label="Notifications" />;
}
