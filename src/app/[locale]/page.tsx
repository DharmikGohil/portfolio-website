import React from 'react';

import { Heading, Flex, Text, Button, Avatar, Arrow } from '@/once-ui/components';


import { baseURL, routes, renderContent } from '@/app/resources';
import { ContactForm } from '@/components';
import { Posts } from '@/components/blog/Posts';
import dynamic from 'next/dynamic';
const GithubHeatmap = dynamic(() => import('@/components/GithubHeatmap'));
import { skills } from '@/app/resources/skills';
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import { useTranslations } from 'next-intl';

export async function generateMetadata(
	{ params: { locale } }: { params: { locale: string } }
) {
	const t = await getTranslations({ locale });
	const { home } = renderContent(t);
	const title = home.title;
	const description = home.description;
	const ogImage = `https://${baseURL}/og?title=${encodeURIComponent(title)}`;

	return {
		title,
		description,
		alternates: {
			canonical: `https://${baseURL}`,
		},
		openGraph: {
			title,
			description,
			type: 'website',
			url: `https://${baseURL}/${locale}`,
			images: [
				{
					url: ogImage,
					alt: title,
				},
			],
		},
		twitter: {
			card: 'summary_large_image',
			title,
			description,
			images: [ogImage],
		},
	};
}

export default function Home(
	{ params: { locale } }: { params: { locale: string } }
) {
	unstable_setRequestLocale(locale);
	const t = useTranslations();
	const { home, about, person, contact } = renderContent(t);
	return (
		<Flex
			maxWidth="m" fillWidth gap="xl"
			direction="column" alignItems="center">
			<script
				type="application/ld+json"
				suppressHydrationWarning
				dangerouslySetInnerHTML={{
					__html: JSON.stringify({
						'@context': 'https://schema.org',
						'@type': 'WebPage',
						name: home.title,
						description: home.description,
						url: `https://${baseURL}`,
						image: `${baseURL}/og?title=${encodeURIComponent(home.title)}`,
						publisher: {
							'@type': 'Person',
							name: person.name,
							image: {
								'@type': 'ImageObject',
								url: `${baseURL}${person.avatar}`,
							},
						},
					}),
				}}
			/>

			<Flex
				fillWidth
				direction="column"
				paddingY="xl" gap="l">
				<Flex
					direction="column"
					fillWidth maxWidth="s">
					<Flex fillWidth paddingBottom="m">
						<Heading
							as="h1"
							wrap="balance"
							variant="display-strong-l">
							{home.headline}
						</Heading>
					</Flex>
					<Flex fillWidth paddingBottom="l">
						<Text
							wrap="balance"
							onBackground="neutral-weak"
							variant="body-default-xl">
							{home.subline}
						</Text>
					</Flex>
					<Flex>
						<Flex fillWidth>
							<Button
								id="about"
								data-border="rounded"
								href={`/${locale}/about`}
								variant="tertiary"
								size="m">
								<Flex
									gap="8"
									alignItems="center">
									{about.avatar.display && (
										<Avatar
											style={{ marginLeft: '-0.75rem', marginRight: '0.25rem' }}
											src={person.avatar}
											size="m" />
									)}
									{t("about.title")}
									<Arrow trigger="#about" />
								</Flex>
							</Button>
						</Flex>
					</Flex>
				</Flex>

			</Flex>


			{/* Skills: static grid, no looping animation */}
			<Flex fillWidth direction="column" gap="l" marginBottom="40">
				<Heading as="h2" variant="display-strong-xs" wrap="balance">Skills and technologies</Heading>
				<Flex fillWidth direction="column" gap="24">
					{skills.map((category) => (
						<Flex key={category.category} fillWidth direction="column" gap="12">
							<Text as="h3" variant="body-default-s" onBackground="neutral-weak">
								{category.category}
							</Text>
							<Flex fillWidth wrap gap="8">
								{category.items.map((skill) => (
									<Flex
										key={skill.name}
										alignItems="center"
										gap="8"
										paddingX="12"
										paddingY="8"
										style={{
											border: '1px solid var(--neutral-alpha-weak)',
											borderRadius: 'var(--radius-m)',
											background: 'var(--neutral-alpha-weak)',
										}}
									>
										{typeof skill.icon === 'string' ? (
											<img
												src={skill.icon}
												alt=""
												width={16}
												height={16}
												loading="lazy"
												decoding="async"
												style={{ objectFit: 'contain' }}
											/>
										) : (
											<skill.icon size={16} />
										)}
										<Text variant="body-default-s">{skill.name}</Text>
									</Flex>
								))}
							</Flex>
						</Flex>
					))}
				</Flex>
			</Flex>

			<GithubHeatmap username="dharmik-at" />

			{/* Technical Blog Posts Section */}
			{/* <RevealFx translateY={12} delay={0.5}>
				<Flex fillWidth direction="column" gap="m" paddingX="l" marginBottom="40">
					<Heading as="h2" variant="display-strong-xs" wrap="balance">Technical Blog Posts</Heading>
					<Posts range={[1,2]} columns="2" locale={locale}/>
				</Flex>
			</RevealFx> */}
			{routes['/blog'] && (
				<Flex
					fillWidth gap="24"
					mobileDirection="column">
					<Flex flex={1} paddingLeft="l">
						<Heading
							as="h2"
							variant="display-strong-xs"
							wrap="balance">
							Latest from the blog
						</Heading>
					</Flex>
					<Flex
						flex={3} paddingX="20">
						<Posts range={[1, 2]} columns="2" locale={locale} />
					</Flex>
				</Flex>
			)}

			{contact.display &&
				<ContactForm contact={contact} />
			}
		</Flex>
	);
}