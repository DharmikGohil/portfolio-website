import { notFound } from 'next/navigation';
import '../globals.css';

import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono, Newsreader } from 'next/font/google';
import { setRequestLocale } from 'next-intl/server';
import { Analytics } from '@vercel/analytics/next';

import { baseURL, home, person } from '@/app/resources';
import { routing } from '@/i18n/routing';
import { buildSearchIndex } from '@/app/utils/search-index';
import { Header } from '@/components/site/Header';
import { Footer } from '@/components/site/Footer';
import Script from 'next/script';
import { BatSwarm } from '@/components/site/BatSwarm';
import { Toasts } from '@/components/site/Toasts';
import CommandPalette from '@/components/site/CommandPalette';
import { BAR, headScript } from '@/components/site/head-script';

const geist = Geist({ variable: '--font-geist', subsets: ['latin'], display: 'swap' });
const mono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'], display: 'swap' });
const serif = Newsreader({ variable: '--font-serif-face', subsets: ['latin'], display: 'swap', style: ['normal', 'italic'] });

export const metadata: Metadata = {
	metadataBase: new URL(`https://${baseURL}`),
	title: { default: home.title, template: `%s | ${person.name}` },
	description: home.description,
	applicationName: person.name,
	authors: [{ name: person.name, url: `https://${baseURL}` }],
	creator: person.name,
	icons: { icon: '/favicon.ico', apple: '/apple-touch-icon.png' },
	openGraph: {
		title: home.title,
		description: home.description,
		url: `https://${baseURL}`,
		siteName: person.name,
		locale: 'en_US',
		type: 'website',
	},
	twitter: { card: 'summary_large_image', creator: '@dharmikgohil_' },
	robots: {
		index: true,
		follow: true,
		googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 },
	},
};

export const viewport: Viewport = {
	themeColor: [
		{ media: '(prefers-color-scheme: light)', color: BAR.light },
		{ media: '(prefers-color-scheme: dark)', color: BAR.dark },
	],
};

export function generateStaticParams() {
	return routing.locales.map((locale) => ({ locale }));
}

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
	const { locale } = await params;
	if (!(routing.locales as readonly string[]).includes(locale)) notFound();
	setRequestLocale(locale);
	return (
		<html lang="en" data-theme="dark" suppressHydrationWarning className={`${geist.variable} ${mono.variable} ${serif.variable}`}>
			<head>
				<script dangerouslySetInnerHTML={{ __html: headScript() }} />
			</head>
			<body className="flex min-h-svh flex-col">
				<a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-full focus:bg-foreground focus:px-4 focus:py-2 focus:text-background">
					Skip to content
				</a>
				<Header />
				<main id="main" className="flex-1">
					{children}
				</main>
				<Footer />
				<CommandPalette index={buildSearchIndex(locale)} />
				<Toasts />
				<Analytics />
				<BatSwarm />
				{/* Swarm Cursors: Joel Califa's Swarm effect (califa.github.io/swarm-site), packaged by
				    harshit403-pixel/reveal-cursors. Loads after everything else; BatSwarm's button starts it. */}
				<Script src="/swarm-cursors.js" strategy="lazyOnload" data-trigger="none" data-music="/audio/the-batman.mp3" />
			</body>
		</html>
	);
}
