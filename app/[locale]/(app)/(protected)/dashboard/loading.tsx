import { getTranslations } from 'next-intl/server'

import { HeroSection } from '@/components/layout/HeroSection'

import DashboardSkeleton from './components/DashboardSkeleton'

/**
 * Route-level fallback: the page's own frame and skeleton (ui-pass lote 1), so
 * a navigation into the dashboard shows one continuous placeholder, the same
 * one the page keeps while its data arrives.
 */
export default async function Loading() {
	const t = await getTranslations('planning.dashboardPage')
	return (
		<div className="page-column flex flex-col gap-3 sm:gap-8">
			<HeroSection title={t('heroTitle')} />
			<DashboardSkeleton />
		</div>
	)
}
