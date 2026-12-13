'use client'

import { useParams } from 'next/navigation'
import { useTranslations } from 'next-intl'

import { RouteError } from '@/components/layout/RouteError'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { SharedSessionView } from '@/features/workout/shared-session-view'
import { useSharedSession } from '@/lib/api/hooks/useSessionShares'
import { HttpError } from '@/lib/api/services/httpClient'

export default function SharedSessionPage() {
	const t = useTranslations('core.sharedSession')
	const tView = useTranslations('workout.sharedSessionView')

	const params = useParams<{ token: string }>()
	const token = params?.token || ''
	const { data, error, isLoading, refetch } = useSharedSession(token)

	if (isLoading) {
		return (
			<>
				{/* The page's name while its title loads, for screen readers only
				    (ui-pass lote 15, as lote 11 gave seven pages). */}
				<h1 className="sr-only">{tView('sharedWorkout')}</h1>
				<div
					className="mx-auto w-full max-w-3xl space-y-6"
					aria-busy="true"
					aria-label={t('loadingLabel')}
				>
					<Skeleton className="h-8 w-2/3" />
					<Skeleton className="h-4 w-1/3" />
					<Skeleton className="h-24 w-full" />
				</div>
			</>
		)
	}

	if (!data) {
		const isGone = error instanceof HttpError && error.status === 404
		return (
			// §27.6: RouteError. The public layout holds the first screen (ui-pass
			// lote 15), so the footer does not jump when it replaces the skeleton.
			<RouteError
				title={isGone ? t('linkGoneTitle') : t('loadErrorTitle')}
				description={
					isGone ? t('linkGoneDescription') : t('loadErrorDescription')
				}
			>
				{!isGone ? (
					<Button onClick={() => refetch()}>{t('tryAgain')}</Button>
				) : null}
			</RouteError>
		)
	}

	return <SharedSessionView shared={data} />
}
