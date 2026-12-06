'use client';

import { HugeiconsIcon } from '@hugeicons/react';
import { GithubIcon, LeetcodeIcon, Linkedin01Icon, Mail01Icon, MediumIcon, NewTwitterIcon } from '@hugeicons/core-free-icons';

import { GlassButtonGroup, GlassButtonGroupItem, type GlassButtonGroupProps } from '@/components/liquid-glass';
import { social } from '@/app/resources/content';

const ICONS = { github: GithubIcon, linkedin: Linkedin01Icon, leetcode: LeetcodeIcon, medium: MediumIcon, email: Mail01Icon, x: NewTwitterIcon } as const;

/** Every profile in one body of glass: a toolbar of links, one tab stop, arrows between them. */
export function Socials({ size = 'lg', material, className = '' }: { size?: GlassButtonGroupProps['size']; material?: GlassButtonGroupProps['material']; className?: string }) {
    return (
        <GlassButtonGroup aria-label="Profiles" size={size} material={material} className={className}>
            {social.map((s) => {
                const Icon = ICONS[s.icon as keyof typeof ICONS];
                const external = s.link.startsWith('http');
                return (
                    <GlassButtonGroupItem key={s.name} asChild>
                        <a href={s.link} aria-label={s.name} title={s.name} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
                            <HugeiconsIcon icon={Icon} />
                        </a>
                    </GlassButtonGroupItem>
                );
            })}
        </GlassButtonGroup>
    );
}
