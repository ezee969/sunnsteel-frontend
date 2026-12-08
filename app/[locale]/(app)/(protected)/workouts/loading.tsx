import { getTranslations } from 'next-intl/server'

import { HeroSection } from '@/components/layout/HeroSection'
import { LoadingRows } from '@/components/layout/loading-rows'

// Mirrors the page while it reads whether a workout is in progress: the
// masthead names the page in every state (ui-pass lote 1, §28.4), so it is
// already in place, and the rows stand where its actions will be (§28.6).
// With a live session the page redirects into it, so there is nothing else to
// mirror.
export default async function WorkoutsLoading() {
	const t = await getTranslations('workout.page')
	return (
		<div className="page-column flex flex-col gap-6">
			<HeroSection title={t('heading')} />
			<LoadingRows label={t('loadingWorkouts')} rows={3} />
		</div>
	)
}
