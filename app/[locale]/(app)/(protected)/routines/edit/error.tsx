'use client'

import { useTranslations } from 'next-intl'

import { RouteError } from '@/components/layout/RouteError'
import { Button } from '@/components/ui/button'
import { useReportBoundaryError } from '@/lib/observability/report-error'

interface RoutineEditErrorProps {
	error: Error & { digest?: string }
	reset: () => void
}

export default function RoutineEditError({
	error,
	reset,
}: RoutineEditErrorProps) {
	// PLAT-02: reported unless it is the API refusing (a 4xx).
	useReportBoundaryError(error)
	const t = useTranslations('routines.listing')
	const tBuilder = useTranslations('routines.builder')
	return (
		<RouteError
			title={t('editErrorTitle')}
			description={tBuilder('editErrorBody')}
		>
			<Button onClick={() => reset()}>{t('retryEdit')}</Button>
			<Button
				variant="outline"
				onClick={() => (window.location.href = '/routines')}
			>
				{tBuilder('backToRoutines')}
			</Button>
		</RouteError>
	)
}
