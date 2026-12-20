import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'

import { DATA_FONTS, preloadFonts } from '@/components/layout/font-preloads'
import type { Locale } from '@/i18n/config'

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>
}): Promise<Metadata> {
	const { locale } = await params
	const t = await getTranslations({
		locale: locale as Locale,
		namespace: 'core.memberProfileMeta',
	})
	return {
		title: t('title'),
		description: t('description'),
	}
}

export default function SharedProfileLayout({
	children,
}: {
	children: React.ReactNode
}) {
	// A page of a member's numbers: Space Mono and Bebas join the base faces.
	preloadFonts(DATA_FONTS)
	return children
}
