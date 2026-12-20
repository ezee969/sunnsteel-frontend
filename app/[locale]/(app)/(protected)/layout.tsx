import type { ReactNode } from 'react'

import { DATA_FONTS, preloadFonts } from '@/components/layout/font-preloads'
import type { Locale } from '@/i18n/config'
import { APP_AREAS } from '@/messages'
import { AppMessages } from '@/providers/app-messages'

import { ProtectedShell } from './protected-shell'

export default async function ProtectedLayout({
	children,
	params,
}: {
	children: ReactNode
	params: Promise<{ locale: string }>
}) {
	const { locale } = await params
	// The app's pages draw numbers: Space Mono and Bebas join the base faces.
	preloadFonts(DATA_FONTS)
	return (
		<AppMessages locale={locale as Locale} areas={APP_AREAS}>
			<ProtectedShell>{children}</ProtectedShell>
		</AppMessages>
	)
}
