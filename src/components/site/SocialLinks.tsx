import React from 'react';
import { FaGithub, FaLinkedin, FaMedium, FaXTwitter } from 'react-icons/fa6';
import { SiLeetcode } from 'react-icons/si';
import { HiOutlineEnvelope } from 'react-icons/hi2';
import styles from './Site.module.scss';

const ICONS: Record<string, React.ComponentType<{ 'aria-hidden'?: boolean }>> = {
    github: FaGithub,
    linkedin: FaLinkedin,
    leetcode: SiLeetcode,
    medium: FaMedium,
    email: HiOutlineEnvelope,
    x: FaXTwitter,
};

type Social = { name: string; icon: string; link: string };

/** Social links with each platform's own mark next to its name. */
export function SocialLinks({ social }: { social: Social[] }) {
    return (
        <div className={styles.socials}>
            {social
                .filter((s) => s.link)
                .map((s) => {
                    const Icon = ICONS[s.icon];
                    const external = !s.link.startsWith('mailto:');
                    return (
                        <a
                            key={s.name}
                            className={`${styles.link} ${styles.socialLink}`}
                            href={s.link}
                            {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                        >
                            {Icon && <Icon aria-hidden />}
                            {s.name}
                        </a>
                    );
                })}
        </div>
    );
}
