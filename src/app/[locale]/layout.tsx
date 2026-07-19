import "@/once-ui/styles/index.scss";
import "@/once-ui/tokens/index.scss";

import classNames from 'classnames';

import { Footer, Header, RouteGuard, SiteCursorTrail, CustomCursor } from "@/components";
import { baseURL, effects, style } from '@/app/resources'

import localFont from 'next/font/local';
import { Source_Code_Pro } from 'next/font/google';

import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations, unstable_setRequestLocale } from 'next-intl/server';

import { routing } from "@/i18n/routing";
import { renderContent } from "@/app/resources";
import { Background, Flex } from "@/once-ui/components";
import GlobalLoading from '@/components/GlobalLoading';
import CommandPalette from '@/components/CommandPalette';
import { Analytics } from '@vercel/analytics/next';

export async function generateMetadata(
	{ params: { locale } }: { params: { locale: string } }
) {

	const t = await getTranslations({ locale });
	const { person, home } = renderContent(t);

	return {
		metadataBase: new URL(`https://${baseURL}/${locale}`),
		title: home.title,
		description: home.description,
		icons: {
			icon: '/favicon.ico',
			apple: '/apple-touch-icon.png',
		},
		openGraph: {
			title: `${person.firstName}'s Portfolio`,
			description: 'Portfolio website showcasing my work.',
			url: baseURL,
			siteName: `${person.firstName}'s Portfolio`,
			locale: 'en_US',
			type: 'website',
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
		verification: {
			google: 'your-google-verification-code', // Replace with actual code when available
		},
	}
};

// Load Inter from the bundled font file so it never depends on fetching
// Google Fonts at build time (which, if it fails, drops the whole site to a
// serif fallback).
const primary = localFont({
	src: '../../../public/fonts/Inter.ttf',
	variable: '--font-primary',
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
	const t = await getTranslations({ locale });
	const { person } = renderContent(t);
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
					<GlobalLoading />
					<Background
						mask={effects.mask as any}
						gradient={effects.gradient as any}
						dots={effects.dots as any}
						lines={effects.lines as any} />
					<SiteCursorTrail />
					<CustomCursor name={person.firstName} showLabel={false} />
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
							<RouteGuard>
								{children}
							</RouteGuard>
						</Flex>
					</Flex>
					<Footer />
					<Analytics />
				</Flex>
			</Flex>
		</NextIntlClientProvider>
	);
}