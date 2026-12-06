'use client';

import { useState } from 'react';

import { GlassTabs } from '@/components/liquid-glass';
import { GithubGraph } from '@/components/GithubGraph';
import { useTheme } from '@/components/site/theme';

const ACCOUNTS = { work: 'dharmik-at', personal: 'dharmikgohil' } as const;
type Account = keyof typeof ACCOUNTS;

// Streak card (total contributions, current and longest streak) in the site's colours.
function streakUrl(user: string, dark: boolean) {
    const ink = dark ? 'EDEDED' : '0B0B0C';
    const soft = dark ? 'A1A1AA' : '62626B';
    const params = new URLSearchParams({
        user,
        hide_border: 'true',
        background: '00000000',
        stroke: dark ? '3F3F46' : 'D4D4D8',
        ring: '8B5CF6',
        fire: '8B5CF6',
        currStreakNum: ink,
        sideNums: ink,
        currStreakLabel: soft,
        sideLabels: soft,
        dates: dark ? '71717A' : '8E8E96',
    });
    return `https://streak-stats.demolab.com/?${params.toString()}`;
}

/** Coding activity like a GitHub profile README: streak stats plus the full contribution graph. */
export function CodingActivity() {
    const [account, setAccount] = useState<Account>('work');
    const theme = useTheme();
    const user = ACCOUNTS[account];
    return (
        <div className="flex flex-col gap-6">
            <div className="flex">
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
            </div>
            <div className="grid gap-3 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
                <div className="flex items-center justify-center rounded-[28px] bg-stage p-4">
                    <img
                        key={user + theme}
                        src={streakUrl(user, theme === 'dark')}
                        alt={`GitHub streak stats for @${user}: total contributions, current streak and longest streak`}
                        loading="lazy"
                        decoding="async"
                        width={495}
                        height={195}
                        className="h-auto w-full max-w-[495px]"
                    />
                </div>
                <div className="flex min-w-0 items-center overflow-x-auto rounded-[28px] bg-stage p-5">
                    <GithubGraph account={user} months={12} variant="violet" animation="wave" cellSize={9} cellGap={2} cellRadius={2} ambientEffect="none" showAccount={false} showLegend />
                </div>
            </div>
            <a className="w-fit font-mono text-caption text-muted-foreground underline-offset-4 hover:text-foreground hover:underline" href={`https://github.com/${user}`} target="_blank" rel="noreferrer">
                github.com/{user} ↗
            </a>
        </div>
    );
}
