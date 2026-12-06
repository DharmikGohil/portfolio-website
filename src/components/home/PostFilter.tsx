'use client';

import { useState, type ReactNode } from 'react';

import { GlassTabs } from '@/components/liquid-glass';

/** Writing by topic: the lens picks a group, the server-rendered lists swap. */
export function PostFilter({ groups }: { groups: { value: string; label: string; list: ReactNode }[] }) {
    const [value, setValue] = useState(groups[0].value);
    return (
        <div className="flex flex-col gap-6">
            <div className="-mx-1 flex overflow-x-auto px-1 pb-1">
                <GlassTabs aria-label="Topic" size="lg" value={value} onValueChange={(v) => v && setValue(v)} options={groups.map(({ value, label }) => ({ value, label }))} />
            </div>
            {groups.map((g) => (
                <div key={g.value} hidden={g.value !== value}>
                    {g.list}
                </div>
            ))}
        </div>
    );
}
