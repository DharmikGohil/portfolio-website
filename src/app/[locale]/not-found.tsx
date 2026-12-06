import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowRight02Icon, Home01Icon } from '@hugeicons/core-free-icons';

import { GlassGrid, column } from '@/components/site/chrome';
import { GlassLink } from '@/components/site/GlassLink';

export default function NotFound() {
	return (
		<section className={column}>
			<div className="relative isolate flex min-h-[80svh] flex-col items-center justify-center gap-6 px-6 pt-32 pb-24 text-center">
				<GlassGrid cols={17} rows={9} />
				<p className="font-mono text-caption text-muted-foreground">Error 404</p>
				<h1 className="text-[96px] leading-none font-semibold tracking-[-0.06em] text-foreground sm:text-[160px]">404</h1>
				<p className="max-w-[40ch] text-lead text-muted-foreground">This page isn&apos;t here. Maybe it moved, maybe it never was.</p>
				<div className="mt-4 flex flex-wrap justify-center gap-3">
					<GlassLink href="/" size="lg" tint={0.25} icon={<HugeiconsIcon icon={Home01Icon} />} iconPosition="start">Home</GlassLink>
					<GlassLink href="/work" size="lg" material="tinted" className="bg-foreground text-background" icon={<HugeiconsIcon icon={ArrowRight02Icon} />}>See the work</GlassLink>
				</div>
			</div>
		</section>
	);
}
