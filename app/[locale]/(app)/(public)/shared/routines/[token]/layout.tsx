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
		namespace: 'core.sharedRoutineMeta',
	})
	return {
		title: t('title'),
		description: t('description'),
		// A share link is meant for the people it was sent to, not for search.
		robots: { index: false, follow: false },
	}
}

export default function SharedRoutineLayout({
	children,
}: {
	children: React.ReactNode
}) {
	// A page of a member's numbers: Space Mono and Bebas join the base faces.
	preloadFonts(DATA_FONTS)
	return children
}
