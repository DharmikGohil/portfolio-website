'use client';

import React, { useMemo, useState } from 'react';
import type { Resource } from '@/app/resources/helpful';
import styles from './Resources.module.scss';

/** Searchable, filterable list of resources, grouped by category. */
export default function ResourceLibrary({ resources, categories }: { resources: Resource[]; categories: readonly string[] }) {
    const [query, setQuery] = useState('');
    const [category, setCategory] = useState<string>('All');

    const shown = useMemo(() => {
        const q = query.trim().toLowerCase();
        return resources.filter(
            (r) =>
                (category === 'All' || r.category === category) &&
                (!q || `${r.title} ${r.by} ${r.description} ${r.type}`.toLowerCase().includes(q)),
        );
    }, [resources, query, category]);

    const groups = categories
        .map((c) => ({ name: c, items: shown.filter((r) => r.category === c) }))
        .filter((g) => g.items.length > 0);

    return (
        <div className={styles.library}>
            <div className={styles.controls}>
                <input
                    type="search"
                    className={styles.search}
                    placeholder={`Search ${resources.length} resources`}
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    aria-label="Search resources"
                />
                <div className={styles.filters} role="group" aria-label="Filter by category">
                    {['All', ...categories].map((c) => (
                        <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)}>
                            {c}
                        </button>
                    ))}
                </div>
            </div>

            {groups.length === 0 && <p className={styles.empty}>Nothing matches “{query}”.</p>}

            {groups.map((g) => (
                <section key={g.name} className={styles.group}>
                    <h2 className={styles.groupTitle}>
                        {g.name} <span>{g.items.length}</span>
                    </h2>
                    <ul className={styles.items}>
                        {g.items.map((r) => (
                            <li key={r.link}>
                                <a href={r.link} target="_blank" rel="noreferrer" className={styles.item}>
                                    <span className={styles.itemMain}>
                                        <span className={styles.itemTitle}>
                                            {r.title} <span aria-hidden>↗</span>
                                        </span>
                                        <span className={styles.itemBy}>{r.by}</span>
                                        <span className={styles.itemDesc}>{r.description}</span>
                                    </span>
                                    <span className={styles.type} data-type={r.type}>
                                        {r.type}
                                    </span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </section>
            ))}
        </div>
    );
}
