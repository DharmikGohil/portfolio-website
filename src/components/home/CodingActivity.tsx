'use client';

import { useState } from 'react';

import { GlassTabs } from '@/components/liquid-glass';
import { ActivityGrid } from '@/components/home/ActivityGrid';

const ACCOUNTS = { work: 'dharmik-at', personal: 'dharmikgohil' } as const;
type Account = keyof typeof ACCOUNTS;

/** GitHub activity: work and personal accounts, as a grid of numbered days. */
export function CodingActivity() {
    const [account, setAccount] = useState<Account>('work');
    const user = ACCOUNTS[account];
    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <GlassTabs
                    aria-label="GitHub account"
                    size="md"
                    value={account}
                    onValueChange={(v) => v && setAccount(v as Account)}
                    options={[
                        { value: 'work', label: 'Work' },
                        { value: 'personal', label: 'Personal' },
                    ]}
                />
                <a className="font-mono text-caption text-muted-foreground underline-offset-4 hover:text-foreground hover:underline" href={`https://github.com/${user}`} target="_blank" rel="noreferrer">
                    @{user} ↗
                </a>
            </div>
            <ActivityGrid key={user} user={user} />
        </div>
    );
}
