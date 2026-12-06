# Dharmik Gohil, portfolio

Personal site of Dharmik Gohil, AI Product Engineer. Agentic RAG, multi-agent workflows and the evals that prove they work.

The whole interface is built on **[Liquid Glass UI](https://github.com/bilalgursen/liquid-glass)**: WebGL2 glass that refracts what sits behind it, with a CSS fallback where WebGL2 is missing.

## Stack

- Next.js 15 (App Router), React 19, TypeScript
- Tailwind CSS v4
- Liquid Glass UI (`src/components/liquid-glass/`, copied verbatim, MIT) on `@ui-sdk/core` / `@ui-sdk/react`
- MDX posts and case studies (`next-mdx-remote`), Prism highlighting on the server
- next-intl, Hugeicons, Resend (contact form), Vercel Analytics

## Where the glass is

| Component | Used for |
| --- | --- |
| GlassLens | The header dock: one lens travels between pages |
| GlassSlideToConfirm | "Slide to see my work" in the hero, which sweeps the page to /work |
| GlassButton / GlassButtonGroup | Header search and theme toggle, project actions, socials toolbar |
| GlassCard | "Now" widgets over a wallpaper, resource picks, the skills stage |
| GlassAccordion (tiles) | Working principles |
| GlassTabs | Experience roles, project and post filters, GitHub accounts |
| GlassBadge | Live / npm / Docs and "New" badges |
| GlassSearch | The ⌘K command palette and the resource library |
| GlassSelect | Resource category filter |
| GlassDialog + GlassToaster | Contact form, with toast.promise while sending |
| GlassActionButton | Copy email (one per screen) |
| GlassMenu | Phone navigation |
| GlassDropdownMenu, GlassPopover, RangeSlider, Switch | The article dock: share, reading size, serif text |
| sweepPage / pullPage / band theme turn | Page and theme transitions |

## Structure

```
src/
├── app/[locale]/           # Home, work, blog, helpful-stuff, not-found
│   ├── blog/posts/en/      # Posts (MDX)
│   └── work/projects/en/   # Case studies (MDX)
├── app/resources/          # Content and config
├── components/liquid-glass # The kit (do not edit; customise via props/className)
├── components/site/        # Header, footer, palette, theme, chrome
├── components/home/        # Home sections
└── components/article/     # MDX rendering, table of contents, article dock
```

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

Content lives in `src/app/resources/content.js` and the MDX folders above.
