import '../../site.css'

import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { hasLocale } from 'next-intl'
import { getMessages, setRequestLocale } from 'next-intl/server'
import type { ReactNode } from 'react'

import { preloadFonts } from '@/components/layout/font-preloads'
import {
	ROOT_VIEWPORT,
	RootDocument,
	rootMetadata,
	rootStaticParams,
} from '@/components/layout/root-document'
import { type Locale, LOCALES } from '@/i18n/config'
import { type Messages, siteMessages } from '@/messages'
import { SiteRootProviders } from '@/providers/site-root-providers'

/**
 * SITE-01: the public site's own root layout, beside the app's
 * (`(app)/layout.tsx`). It loads only the site's stylesheet (app/site.css),
 * hands the browser only the messages its client components read
 * (`siteMessages`) and none of the app's providers, and because it is a
 * separate root, Next makes a move into the app (Login, Sign up) a full page
 * load, so the two stylesheets never meet in one document.
 */
export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>
}): Promise<Metadata> {
	return rootMetadata((await params).locale as Locale)
}

export const viewport = ROOT_VIEWPORT

export const generateStaticParams = rootStaticParams

export const dynamicParams = false

export default async function SiteRootLayout({
	children,
	params,
}: {
	children: ReactNode
	params: Promise<{ locale: string }>
}) {
	const { locale } = await params
	if (!hasLocale(LOCALES, locale)) notFound()
	setRequestLocale(locale)
	const messages = (await getMessages({ locale })) as Messages
	// The site's pages draw numbers in Space Mono and the landing's headline
	// numbers in Bebas: they join the base faces on every site page, one set
	// for the whole site, because a link's prefetch brings the page's preloads
	// with it, and pages that differed made each other's downloads. Space Mono
	// bold, which only the progression page draws, is not preloaded: on the
	// landing it competed with the hero's poster (ui-pass, Para después).
	preloadFonts(['spaceMono', 'bebas'])
	return (
		<RootDocument locale={locale}>
			<SiteRootProviders locale={locale} messages={siteMessages(messages)}>
				{children}
			</SiteRootProviders>
		</RootDocument>
	)
}
