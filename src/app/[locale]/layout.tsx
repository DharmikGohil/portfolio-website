import "@/once-ui/styles/index.scss";
import "@/once-ui/tokens/index.scss";

import classNames from 'classnames';

import { Footer, Header } from "@/components";
import { baseURL, effects, style } from '@/app/resources'

import { Inter, Source_Code_Pro } from 'next/font/google';

import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations, unstable_setRequestLocale } from 'next-intl/server';

import { routing } from "@/i18n/routing";
import { renderContent } from "@/app/resources";
import { Background, Flex } from "@/once-ui/components";
import dynamic from 'next/dynamic';
const CommandPalette = dynamic(() => import('@/components/CommandPalette'));
import { Analytics } from '@vercel/analytics/next';
import Script from 'next/script';

export async function generateMetadata(
	{ params: { locale } }: { params: { locale: string } }
) {

	const t = await getTranslations({ locale });
	const { person, home } = renderContent(t);

	return {
		metadataBase: new URL(`https://${baseURL}`),
		title: {
			default: home.title,
			template: `%s | ${person.name}`,
		},
		description: home.description,
		applicationName: person.name,
		authors: [{ name: person.name, url: `https://${baseURL}` }],
		creator: person.name,
		icons: {
			icon: '/favicon.ico',
			apple: '/apple-touch-icon.png',
		},
		openGraph: {
			title: home.title,
			description: home.description,
			url: `https://${baseURL}`,
			siteName: person.name,
			locale: 'en_US',
			type: 'website',
		},
		twitter: {
			card: 'summary_large_image',
			creator: '@dharmikgohil_',
		},
		robots: {
			index: true,
			follow: true,
			googleBot: {
				index: true,
				follow: true,
				'max-video-preview': -1,
				'max-image-preview': 'large',
				'max-snippet': -1,
			},
		},
	}
};

// Variable Inter (100-900). public/fonts/Inter.ttf is the Bold cut (kept for the OG image),
// which made every weight on the site render bold.
const primary = Inter({
	variable: '--font-primary',
	subsets: ['latin'],
	display: 'swap',
})

type FontConfig = {
	variable: string;
};

/*
	Replace with code for secondary and tertiary fonts
	from https://once-ui.com/customize
*/
const secondary: FontConfig | undefined = undefined;
const tertiary: FontConfig | undefined = undefined;
/*
*/

const code = Source_Code_Pro({
	variable: '--font-code',
	subsets: ['latin'],
	display: 'swap',
});

interface RootLayoutProps {
	children: React.ReactNode;
	params: { locale: string };
}

export function generateStaticParams() {
	return routing.locales.map((locale) => ({ locale }));
}

export default async function RootLayout({
	children,
	params: { locale }
}: RootLayoutProps) {
	unstable_setRequestLocale(locale);
	const messages = await getMessages();
	return (
		<NextIntlClientProvider messages={messages}>
			<Flex
				as="html" lang="en"
				background="page"
				data-neutral={style.neutral} data-brand={style.brand} data-accent={style.accent}
				data-solid={style.solid} data-solid-style={style.solidStyle}
				data-theme={style.theme}
				data-border={style.border}
				data-surface={style.surface}
				data-transition={style.transition}
				className={classNames(
					primary.variable,
					secondary ? secondary.variable : '',
					tertiary ? tertiary.variable : '',
					code.variable)}>
				<Flex style={{ minHeight: '100vh' }}
					as="body"
					fillWidth margin="0" padding="0"
					direction="column">
					<CommandPalette />
					<Background
						mask={effects.mask as any}
						gradient={effects.gradient as any}
						dots={effects.dots as any}
						lines={effects.lines as any} />
					<Flex
						fillWidth
						minHeight="16">
					</Flex>
					<Header />
					<Flex
						zIndex={0}
						fillWidth paddingY="l" paddingX="l"
						justifyContent="center" flex={1}>
						<Flex
							justifyContent="center"
							fillWidth minHeight="0">
							{children}
						</Flex>
					</Flex>
					<Footer />
					<Analytics />
					{/* Swarm Cursors: Joel Califa's Swarm effect (califa.github.io/swarm-site), packaged by
					    harshit403-pixel/reveal-cursors. Loads after everything else; runs only on click. */}
					<Script src="/swarm-cursors.js" strategy="lazyOnload" data-trigger="button" data-position="bottom-right" data-label="Summon the bats" data-music="/audio/the-batman.mp3" />
				</Flex>
			</Flex>
		</NextIntlClientProvider>
	);
}