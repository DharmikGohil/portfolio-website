'use client';

import { useState } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import { Copy01Icon, Tick02Icon } from '@hugeicons/core-free-icons';

/** Copy a code block; the two icons cross-fade. */
export function CopyCode({ code }: { code: string }) {
    const [done, setDone] = useState(false);
    return (
        <button
            type="button"
            aria-label={done ? 'Copied' : 'Copy code'}
            onClick={async () => {
                try {
                    await navigator.clipboard.writeText(code);
                    setDone(true);
                    setTimeout(() => setDone(false), 1600);
                } catch {}
            }}
            className="press absolute top-2.5 right-2.5 grid size-8 place-items-center rounded-full text-muted-foreground opacity-0 transition-opacity group-hover/code:opacity-100 hover:bg-foreground/[0.07] hover:text-foreground focus-visible:opacity-100"
        >
            <HugeiconsIcon icon={done ? Tick02Icon : Copy01Icon} className="size-4" />
        </button>
    );
}
