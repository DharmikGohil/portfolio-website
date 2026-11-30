'use client';

import React, { useState } from 'react';
import { GithubGraph } from '@/components/GithubGraph';
import styles from './Site.module.scss';

const ACCOUNTS = {
    work: 'dharmik-at',
    personal: 'dharmikgohil',
} as const;

// Streak card (total contributions, current and longest streak) themed to the site:
// transparent background, neutral text, violet ring.
function streakUrl(user: string) {
    const params = new URLSearchParams({
        user,
        hide_border: 'true',
        background: '00000000',
        stroke: '3F3F46',
        ring: '8B5CF6',
        fire: '8B5CF6',
        currStreakNum: 'EDEDED',
        sideNums: 'EDEDED',
        currStreakLabel: 'A1A1AA',
        sideLabels: 'A1A1AA',
        dates: '71717A',
    });
    return `https://streak-stats.demolab.com/?${params.toString()}`;
}

/** Coding activity like a GitHub profile README: streak stats plus the full contribution graph. */
export default function CodingActivity() {
    const [account, setAccount] = useState<keyof typeof ACCOUNTS>('work');
    const user = ACCOUNTS[account];

    return (
        <div className={styles.activity}>
            <div className={styles.toggle} role="group" aria-label="GitHub account">
                {(Object.keys(ACCOUNTS) as (keyof typeof ACCOUNTS)[]).map((key) => (
                    <button key={key} type="button" aria-pressed={account === key} onClick={() => setAccount(key)}>
                        {key === 'work' ? 'Work' : 'Personal'}
                    </button>
                ))}
            </div>

            <div className={styles.card}>
                <img
                    key={user}
                    className={styles.streak}
                    src={streakUrl(user)}
                    alt={`GitHub streak stats for @${user}: total contributions, current streak and longest streak`}
                    loading="lazy"
                    decoding="async"
                    width={495}
                    height={195}
                />
            </div>

            <div className={`${styles.card} ${styles.graphWrap}`}>
                <GithubGraph
                    account={user}
                    months={12}
                    variant="violet"
                    animation="wave"
                    cellSize={9}
                    cellGap={2}
                    cellRadius={2}
                    ambientEffect="none"
                    showAccount={false}
                    showLegend
                />
            </div>

            <a className={`${styles.link} ${styles.rowSub}`} href={`https://github.com/${user}`} target="_blank" rel="noreferrer">
                github.com/{user}
            </a>
        </div>
    );
}
