import { MDXRemote, type MDXRemoteProps } from 'next-mdx-remote/rsc';
import Link from 'next/link';
import React, { type ReactNode } from 'react';
import Prism from 'prismjs';
import 'prismjs/components/prism-python';
import 'prismjs/components/prism-typescript';
import 'prismjs/components/prism-bash';
import 'prismjs/components/prism-json';

import { CopyCode } from './CopyCode';

function slugify(str: string): string {
    return str
        .toString()
        .toLowerCase()
        .trim()
        .replace(/\s+/g, '-')
        .replace(/&/g, '-and-')
        .replace(/[^\w\-]+/g, '')
        .replace(/\-\-+/g, '-');
}

const text = (node: ReactNode): string =>
    typeof node === 'string' || typeof node === 'number'
        ? String(node)
        : Array.isArray(node)
          ? node.map(text).join('')
          : React.isValidElement(node)
            ? text((node.props as { children?: ReactNode }).children)
            : '';

function heading(level: 2 | 3 | 4) {
    const Tag = `h${level}` as const;
    const H = ({ children }: { children?: ReactNode }) => {
        const id = slugify(text(children));
        return (
            <Tag id={id} className="group relative">
                <a href={`#${id}`} aria-hidden tabIndex={-1} className="absolute top-0 -left-6 hidden !no-underline opacity-0 transition-opacity group-hover:opacity-60 md:inline">
                    #
                </a>
                {children}
            </Tag>
        );
    };
    H.displayName = `H${level}`;
    return H;
}

function A({ href = '', children, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
    if (href.startsWith('/')) return <Link href={href}>{children}</Link>;
    if (href.startsWith('#')) return <a href={href} {...props}>{children}</a>;
    return (
        <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
            {children}
        </a>
    );
}

/** Alt text doubles as the caption, unless the image's title is "no-caption". */
function Img({ src, alt, title }: { src?: string; alt?: string; title?: string }) {
    if (!src) return null;
    // Natural aspect ratio so diagrams are never cropped.
    return (
        <figure>
            <img src={src} alt={alt || ''} loading="lazy" decoding="async" />
            {alt && title !== 'no-caption' && <figcaption>{alt}</figcaption>}
        </figure>
    );
}

function P({ children }: { children?: ReactNode }) {
    // A standalone image is wrapped in a paragraph, but a <figure> inside a <p> is invalid HTML.
    const hasFigure = React.Children.toArray(children).some((c) => React.isValidElement(c) && c.type === Img);
    return hasFigure ? <div>{children}</div> : <p>{children}</p>;
}

const ALIAS: Record<string, string> = { js: 'javascript', ts: 'typescript', py: 'python', sh: 'bash', shell: 'bash' };

function Pre({ children }: { children?: ReactNode }) {
    const code = React.isValidElement(children) ? (children.props as { className?: string; children?: ReactNode }) : null;
    const raw = code ? text(code.children).replace(/\n$/, '') : text(children);
    const lang = ALIAS[code?.className?.replace('language-', '') ?? ''] ?? code?.className?.replace('language-', '') ?? '';
    const grammar = lang ? Prism.languages[lang] : undefined;
    return (
        <div className="group/code relative">
            {lang && lang !== 'text' && <span className="pointer-events-none absolute top-3 left-5 font-mono text-micro text-faint">{lang}</span>}
            <CopyCode code={raw} />
            <pre className={lang && lang !== 'text' ? '!pt-9' : ''}>
                {grammar ? <code dangerouslySetInnerHTML={{ __html: Prism.highlight(raw, grammar, lang) }} /> : <code>{raw}</code>}
            </pre>
        </div>
    );
}

type TableProps = { data: { headers: string[]; rows: string[][] } };
function Table({ data }: TableProps) {
    return (
        <table>
            <thead>
                <tr>
                    {data.headers.map((h) => (
                        <th key={h}>{h}</th>
                    ))}
                </tr>
            </thead>
            <tbody>
                {data.rows.map((r, i) => (
                    <tr key={i}>
                        {r.map((c, j) => (
                            <td key={j}>{c}</td>
                        ))}
                    </tr>
                ))}
            </tbody>
        </table>
    );
}

const components = { p: P, h1: heading(2), h2: heading(2), h3: heading(3), h4: heading(4), img: Img, a: A, pre: Pre, Table };

export function CustomMDX(props: MDXRemoteProps) {
    return <MDXRemote {...props} components={{ ...components, ...(props.components || {}) } as MDXRemoteProps['components']} />;
}

/** The article's headings, for its table of contents. */
export function headingsOf(content: string) {
    const out: { id: string; text: string; level: 2 | 3 }[] = [];
    let fence = false;
    for (const line of content.split('\n')) {
        if (line.trim().startsWith('```')) fence = !fence;
        if (fence) continue;
        const m = line.match(/^(##|###)\s+(.+?)\s*$/);
        if (m) {
            const t = m[2].replace(/[*_`]/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
            out.push({ id: slugify(t), text: t, level: m[1] === '##' ? 2 : 3 });
        }
    }
    return out;
}
