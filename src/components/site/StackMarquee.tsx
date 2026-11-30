import React from 'react';
import { Marquee } from '@/components/Marquee';
import { skills } from '@/app/resources/skills';
import styles from './Site.module.scss';

/** Stack as slow, alternating marquee rows. Plain pills, no blur or gradients. */
export function StackMarquee() {
    return (
        <div className={styles.stackGroups}>
            {skills.map((group, i) => (
                <div key={group.category}>
                    <div className={styles.stackLabel}>
                        <span className={styles.mono}>{String(i + 1).padStart(2, '0')}</span>
                        <span>{group.category}</span>
                    </div>
                    <Marquee direction={i % 2 === 0 ? 'left' : 'right'} speed={36 + i * 6}>
                        {group.items.map((s) => (
                            <span key={s.name} className={styles.pill}>
                                {typeof s.icon === 'string' ? (
                                    <img src={s.icon} alt="" width={16} height={16} loading="lazy" decoding="async" />
                                ) : s.icon ? (
                                    <s.icon size={16} aria-hidden />
                                ) : null}
                                {s.name}
                            </span>
                        ))}
                    </Marquee>
                </div>
            ))}
        </div>
    );
}
