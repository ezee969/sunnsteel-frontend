'use client'

import type { SharedWorkout, SharedWorkoutSet } from '@sunsteel/contracts'
import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'

import { BackLink } from '@/components/layout/back-link'
import { RouteError } from '@/components/layout/RouteError'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { SessionRecapContent } from '@/features/workout/session-recap'
import { useWeightUnit } from '@/hooks/use-weight-unit'
import { exerciseLabel } from '@/i18n/catalog'
import type { Locale } from '@/i18n/config'
import { dateFormatter } from '@/i18n/date-locale'
import { useMessageWorkout } from '@/lib/api/hooks/useConversations'
import { useUser } from '@/lib/api/hooks/useUser'
import { HttpError } from '@/lib/api/services/httpClient'
import { workoutName } from '@/lib/utils/messages'
import { messageWorkoutToRecapView } from '@/lib/utils/session-share'
import { setKindLabel } from '@/lib/utils/set-kind-label'
import { formatWeight } from '@/lib/utils/weight-unit'

/** The sender as a shared routine names its owner: full name, else handle. */
function ownerName(owner: SharedWorkout['owner']): string {
	return (
		[owner.name, owner.lastName].filter(Boolean).join(' ') || owner.username
	)
}

/**
 * MSG-10: the workout a message shared, opened from its card. Sending it was
 * the sender's consent, so the other participant reads it whatever the
 * sender's privacy, until the message is deleted; the read answers 404 for
 * anything else, and this page cannot tell which. It shows the totals, the
 * records it set and each exercise's completed sets -- never notes, effort
 * ratings or the comparison with the session before -- in the reader's unit.
 */
export function MessageWorkoutView({
	conversationId,
	messageId,
}: {
	conversationId: string
	messageId: string
}) {
	const t = useTranslations('messaging.workout')
	const tTitles = useTranslations('shell.titles')
	const { data, error, isLoading, refetch } = useMessageWorkout(
		conversationId,
		messageId,
	)
	const { user } = useUser()

	const back = (
		<BackLink href={`/messages/${encodeURIComponent(conversationId)}`}>
			{t('back')}
		</BackLink>
	)

	if (isLoading) {
		return (
			<>
				{/* The page's name while it loads, for screen readers only, as
				    the conversation's (ui-pass lote 15). */}
				<h1 className="sr-only">{tTitles('messages')}</h1>
				<div
					role="status"
					className="space-y-6"
					aria-busy="true"
					aria-label={t('loading')}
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
			<div className="flex flex-col gap-3">
				{back}
				{/* §27.6: the page failed, so it is RouteError; still announced. */}
				<div role="alert">
					<RouteError
						title={isGone ? t('unavailable') : t('loadError')}
						description={isGone ? t('unavailableHint') : undefined}
					>
						{isGone ? null : (
							<Button type="button" onClick={() => refetch()}>
								{t('tryAgain')}
							</Button>
						)}
					</RouteError>
				</div>
			</div>
		)
	}

	const mine = !!user?.username && user.username === data.owner.username

	return (
		<div className="flex flex-col gap-8">
			{back}
			<p className="type-body-sm max-w-[68ch] text-ink-2">
				{mine ? t('yours') : t('sentToYou', { name: ownerName(data.owner) })}
			</p>
			<SharedWorkoutBody workout={data} />
			{mine ? (
				<Button asChild variant="outline" className="self-start">
					<Link
						href={`/workouts/history/${encodeURIComponent(data.sessionId)}`}
					>
						{t('openYours')}
					</Link>
				</Button>
			) : null}
		</div>
	)
}

function SharedWorkoutBody({ workout }: { workout: SharedWorkout }) {
	const t = useTranslations('messaging.workout')
	const tKinds = useTranslations('workout.setKinds')
	const tEx = useTranslations('catalog.exercises')
	const tRecap = useTranslations('workout.recap')
	const locale = useLocale() as Locale
	const unit = useWeightUnit()
	const { recap, sections } = messageWorkoutToRecapView(workout)

	const describeSet = (set: SharedWorkoutSet) => {
		const kind =
			set.kind !== 'WORKING' ? `${setKindLabel(set.kind, tKinds)} · ` : ''
		const reps = set.reps ?? 0
		return set.weightKg
			? `${kind}${t('setLine', {
					weight: formatWeight(set.weightKg, unit, locale),
					reps,
				})}`
			: `${kind}${t('setRepsOnly', { reps })}`
	}

	return (
		<article className="space-y-8">
			<header className="rule-heading space-y-1 pb-3">
				<h1 className="type-page corner-brackets inline-block text-foreground">
					{workoutName(workout)}
				</h1>
				<p className="type-body-sm text-ink-3">
					{t('finishedOn', {
						date: dateFormatter(locale, { dateStyle: 'full' }).format(
							new Date(workout.endedAt),
						),
					})}
				</p>
			</header>

			{/* ui-pass lote 16 (componente 29): the figures and the records are
			    History's recap, as the same workout shared by link shows them, in
			    the reader's unit; the sets below are what a message adds. */}
			<section aria-labelledby="shared-workout-recap">
				<h2 id="shared-workout-recap" className="sr-only">
					{tRecap('sessionRecap')}
				</h2>
				<SessionRecapContent recap={recap} sections={sections} />
			</section>

			<section aria-labelledby="shared-workout-exercises" className="space-y-4">
				<h2
					id="shared-workout-exercises"
					className="type-section rule-heading pb-2 text-foreground"
				>
					{t('exercisesHeading')}
				</h2>
				<p className="type-body-sm text-ink-3">{t('noSetsNote')}</p>
				{workout.exercises.map(exercise => (
					<div key={exercise.exerciseId} className="rule-row space-y-1 pt-3">
						<h3 className="type-panel text-foreground">
							{exerciseLabel(exercise.name, tEx)}
						</h3>
						<ol className="type-data space-y-0.5 text-ink-2">
							{exercise.sets.map(set => (
								<li key={set.setNumber}>
									<span className="sr-only">
										{t('setNumber', { number: set.setNumber })}:{' '}
									</span>
									<span aria-hidden>{set.setNumber}. </span>
									{describeSet(set)}
								</li>
							))}
						</ol>
					</div>
				))}
			</section>
		</article>
	)
}
