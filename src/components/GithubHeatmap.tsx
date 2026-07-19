"use client";

import React, { useState } from 'react';
import { Flex, Heading, Button } from '@/once-ui/components';
import { GithubGraph } from './GithubGraph';

interface GithubHeatmapProps {
    username: string;
}

const GithubHeatmap: React.FC<GithubHeatmapProps> = ({ username: initialUsername }) => {
    const [isWorkProfile, setIsWorkProfile] = useState(true);
    const username = isWorkProfile ? 'dharmik-at' : 'dharmikgohil';

    return (
        <Flex
            direction="column"
            alignItems="center"
            gap="m"
            className="w-full"
            marginBottom="40"
            style={{ minWidth: 0, maxWidth: '100vw' }}
        >
            <Flex
                direction="column"
                alignItems="center"
                gap="16"
                style={{ marginBottom: 'var(--static-space-24)' }}
            >
                <Heading as="h2" variant="display-strong-xs" wrap="balance">
                    Coding Activity
                </Heading>
                <Flex
                    gap="8"
                    alignItems="center"
                    style={{
                        background: 'var(--neutral-alpha-weak)',
                        padding: '4px',
                        borderRadius: 'var(--radius-l)',
                        border: '1px solid var(--neutral-alpha-medium)'
                    }}
                >
                    <Button
                        onClick={() => setIsWorkProfile(true)}
                        variant={isWorkProfile ? 'primary' : 'tertiary'}
                        size="s"
                    >
                        Work
                    </Button>
                    <Button
                        onClick={() => setIsWorkProfile(false)}
                        variant={!isWorkProfile ? 'primary' : 'tertiary'}
                        size="s"
                    >
                        Personal
                    </Button>
                </Flex>
            </Flex>

            <div
                className="w-full"
                style={{
                    overflowX: 'auto',
                    padding: 'var(--static-space-16)',
                    maxWidth: '100%',
                    display: 'flex',
                    justifyContent: 'center',
                    scrollbarWidth: 'none', // Hide scrollbar for cleaner look
                    msOverflowStyle: 'none',
                    maskImage: 'linear-gradient(to right, transparent, black 5%, black 95%, transparent)'
                }}
            >
                <style jsx global>{`
                    .w-full::-webkit-scrollbar {
                        display: none;
                    }
                `}</style>
                <GithubGraph
                    account={username}
                    months={12}
                    variant="github"
                    animation="wave"
                    animationSpeed={1.2}
                    cellSize={12}
                    cellGap={4}
                    cellRadius={3}
                    ambientEffect="twinkle"
                    ambientIntensity={0.6}
                    showAccount={false}
                    showLegend
                />
            </div>

            <Button
                href={`https://github.com/${username}`}
                variant="tertiary"
                size="s"
                suffixIcon="arrowUpRight"
            >
                Visit @{username} on GitHub
            </Button>
        </Flex>
    );
};

export default GithubHeatmap;
