'use client'

import { useTranslations } from 'next-intl'

import { HeroSection } from '@/components/layout/HeroSection'
import { PageTabs } from '@/components/layout/page-tabs'
import { settingsTabs } from '@/lib/utils/settings-tabs'

/**
 * UX-12 and design system §21: Settings in five route tabs, grouped by what
 * someone comes to change. The masthead and the tab bar stay mounted between
 * tabs; an unsaved draft on one tab does not survive leaving it.
 */
export default function SettingsLayout({
	children,
}: {
	children: React.ReactNode
}) {
	const t = useTranslations('settings.page')
	const tTabs = useTranslations('settings.tabs')
	return (
		<div className="page-column flex flex-col gap-8 [--page-measure:56rem]">
			<HeroSection title={t('title')} subtitle={t('subtitle')} />
			<PageTabs label={t('sectionsLabel')} tabs={settingsTabs(tTabs)} />
			{children}
		</div>
	)
}
