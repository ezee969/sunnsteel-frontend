'use client'

import { useTranslations } from 'next-intl'
import { useEffect } from 'react'

import { RouteError } from '@/components/layout/RouteError'
import { Button } from '@/components/ui/button'
import { useReportBoundaryError } from '@/lib/observability/report-error'
import { logger } from '@/lib/utils/logger'

// SITE-01: the site's root has its own boundary, the same as the app's
// (`(app)/error.tsx`); nothing it imports loads the API client or Supabase.
// ui-pass lote 16 (texto 26): it says its description, as the app's five
// boundaries do since lote 15, never the error's own text, which is a
// developer's English whatever the visitor's language.
export default function SiteError({
	error,
	reset,
}: {
	error: Error & { digest?: string }
	reset: () => void
}) {
	// PLAT-02: reported unless it is the API refusing (a 4xx).
	useReportBoundaryError(error)
	const t = useTranslations('core.appError')

	useEffect(() => {
		logger.error('[app/error]', error)
	}, [error])

	// Replaces every layout below the root, so it brings its own page grid.
	return (
		<main className="ledger-page py-10 md:py-16">
			<RouteError title={t('title')} description={t('fallbackMessage')}>
				<Button onClick={() => reset()}>{t('tryAgain')}</Button>
				<Button variant="outline" onClick={() => window.location.assign('/')}>
					{t('goHome')}
				</Button>
			</RouteError>
		</main>
	)
}
