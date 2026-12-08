'use client'

import { ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { useEffect, useState } from 'react'

import { ClassicalIcon } from '@/components/icons/ClassicalIcon'
import { HeroSection } from '@/components/layout/HeroSection'
import { InlineError } from '@/components/layout/inline-error'
import { LoadingRows } from '@/components/layout/loading-rows'
import { Button } from '@/components/ui/button'
import { TrainAnotherDayDialog } from '@/features/workout/train-another-day-dialog'
import { useApiErrorMessage } from '@/hooks/use-api-error-message'
import { useActiveSession } from '@/lib/api/hooks/useWorkoutSession'
import { useComponentPreloading } from '@/lib/utils/dynamic-imports'

export default function WorkoutsIndexPage() {
	const t = useTranslations('workout.page')
	const router = useRouter()
	const { preloadOnHover } = useComponentPreloading()
	const errorText = useApiErrorMessage()
	const {
		data: active,
		isLoading,
		isError,
		error,
		refetch,
		isFetching,
	} = useActiveSession()
	const [pickingDay, setPickingDay] = useState(false)

	useEffect(() => {
		if (active?.id) {
			router.replace(`/workouts/sessions/${active.id}`)
		}
	}, [active?.id, router])

	// ui-pass lote 1 (§28.4, §28.6): the masthead names the page, so it is the
	// same in every state and never moves when the read answers; only what
	// sits under it changes.
	const masthead = (subtitle?: string) => (
		<HeroSection title={t('heading')} subtitle={subtitle} subtitleOnPhone />
	)

	if (isLoading) {
		return (
			<div className="page-column flex flex-col gap-6">
				{masthead()}
				<LoadingRows label={t('loadingWorkouts')} rows={3} />
			</div>
		)
	}

	// If there is an active session, we'll navigate away; render a lightweight fallback meanwhile
	if (active?.id) {
		return (
			<div className="flex h-[calc(100vh-300px)] items-center justify-center">
				<div className="type-body-sm text-ink-3">{t('redirecting')}</div>
			</div>
		)
	}

	const places = (
		<nav aria-label={t('goTo')} className="max-w-[var(--cluster-max)]">
			<ul className="border-t border-rule">
				{(
					[
						['/routines', t('goToRoutines'), undefined],
						['/workouts/history', t('viewHistory'), 'workoutHistoryPage'],
						['/dashboard', t('dashboard'), undefined],
					] as const
				).map(([href, label, preload]) => (
					<li key={href} className="rule-row">
						<Link
							href={href}
							{...(preload ? preloadOnHover(preload) : {})}
							data-clickable="true"
							className="type-action flex min-h-11 items-center justify-between gap-2 py-2 text-foreground hover:text-ink-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
						>
							{label}
							<ChevronRight aria-hidden className="h-4 w-4 text-ink-3" />
						</Link>
					</li>
				))}
			</ul>
		</nav>
	)

	// ui-pass lote 1 (owner's OK, 2026-12-08): a read that failed is not "no
	// workout". The page says so and offers the retry; starting another day
	// waits until it is known that none is in progress.
	if (isError) {
		return (
			<div className="page-column flex flex-col gap-6">
				{masthead()}
				<InlineError
					title={t('errorTitle')}
					message={errorText(error)}
					onRetry={() => void refetch()}
					retrying={isFetching}
				/>
				{places}
			</div>
		)
	}

	return (
		// Final review 8: a page-specific composition on the page grid, not a
		// centred placeholder. The masthead names the page (§28.4), the state is
		// its subtitle, and
		// the actions share its left axis, capped to a readable measure.
		<div className="page-column flex flex-col gap-6">
			{masthead(t('noActiveWorkout'))}
			<p className="max-w-[68ch] text-sm text-ink-2 sm:text-base">
				{t('description')}
			</p>

			{/* LIVE-06. This is where the Quick Workout button was, and it is
			    the reason FIX-04 could only hide it: starting an empty routine
			    opened a session with nothing to log. This starts a real day of
			    the owner's own instead. UX-25 (§4.3 rule 1): it is the page's one
			    filled control; the rest are places to go, so they are links. */}
			<div>
				<Button variant="default" onClick={() => setPickingDay(true)}>
					<ClassicalIcon name="dumbbell" className="mr-2 h-4 w-4" aria-hidden />
					{t('trainAnotherDay')}
				</Button>
			</div>

			{places}

			<TrainAnotherDayDialog open={pickingDay} onOpenChange={setPickingDay} />
		</div>
	)
}
