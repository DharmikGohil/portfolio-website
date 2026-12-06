'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';

import { GlassButton, type GlassButtonProps } from '@/components/liquid-glass';

type Props = Omit<GlassButtonProps, 'asChild' | 'children' | 'onClick'> & {
    href: string;
    children?: ReactNode;
    /** Opens in a new tab, as a plain <a>. */
    external?: boolean;
    'aria-label'?: string;
};

/**
 * A link that is a glass button (the kit's `asChild`). The link is made here, on the client, so
 * the glass always receives one real element, however the server streams the page around it.
 */
export function GlassLink({ href, children, external = false, 'aria-label': label, ...glass }: Props) {
    return (
        <GlassButton asChild {...glass}>
            {external ? (
                <a href={href} target="_blank" rel="noreferrer" aria-label={label}>
                    {children}
                </a>
            ) : (
                <Link href={href} aria-label={label}>
                    {children}
                </Link>
            )}
        </GlassButton>
    );
}
