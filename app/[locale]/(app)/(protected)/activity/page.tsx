'use client'

import { useSearchParams } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { Suspense } from 'react'

import HeroSection from '@/components/layout/HeroSection'
import { LoadingRows } from '@/components/layout/loading-rows'
import { PageTabs } from '@/components/layout/page-tabs'
import { ActivityFeed } from '@/features/activity/activity-feed'
import { OwnActivity } from '@/features/activity/own-activity'

/**
 * `?view=yours` so Settings can send the owner straight to their own list.
 * The two views are page tabs (design system §21): links that keep their
 * URLs, so Back returns to the other view.
 */

function ActivityViews() {
	const t = useTranslations('social.activityPage')
	const params = useSearchParams()
	const yours = params.get('view') === 'yours'

	const tabs = [
		{ href: '/activity', label: t('following') },
		{ href: '/activity?view=yours', label: t('yours') },
	]

	return (
		<>
			<PageTabs label={t('viewsLabel')} tabs={tabs} />
			{yours ? <OwnActivity /> : <ActivityFeed />}
		</>
	)
}

export default function ActivityPage() {
	const t = useTranslations('social.activityPage')
	const tUi = useTranslations('social.activityUi')
	return (
		<div className="page-column flex flex-col gap-6 [--page-measure:56rem] sm:gap-8">
			<HeroSection title={<>{t('title')}</>} subtitle={<>{t('subtitle')}</>} />
			{/* ui-pass lote 5 (§28.6): until the view is known (before
			    hydration), the list's loading rows. */}
			<Suspense fallback={<LoadingRows label={tUi('loading')} rows={3} />}>
				<ActivityViews />
			</Suspense>
		</div>
	)
}
