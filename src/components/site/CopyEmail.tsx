'use client';

import { HugeiconsIcon } from '@hugeicons/react';
import { Copy01Icon } from '@hugeicons/core-free-icons';

import { GlassButton, type GlassButtonProps } from '@/components/liquid-glass';
import { toast } from '@/components/liquid-glass/glass-toast';

export const EMAIL = 'mail@dharmikgohil.com';

/** Copies the address and says so with a toast; where the clipboard is shut, opens the mail app. */
export function CopyEmail({ size = 'lg', className = '', tint, children }: { size?: GlassButtonProps['size']; className?: string; tint?: number; children?: React.ReactNode }) {
    return (
        <GlassButton
            size={size}
            tint={tint}
            className={className}
            icon={<HugeiconsIcon icon={Copy01Icon} />}
            onClick={async () => {
                try {
                    await navigator.clipboard.writeText(EMAIL);
                    toast.success('Email copied', { description: EMAIL });
                } catch {
                    window.location.href = `mailto:${EMAIL}`;
                }
            }}
        >
            {children ?? 'Copy email'}
        </GlassButton>
    );
}
