'use client'

import { useParams, useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { useState } from 'react'

import { LoadingRows } from '@/components/layout/loading-rows'
import { RouteError } from '@/components/layout/RouteError'
import { Button } from '@/components/ui/button'
import { SendWorkoutInMessage } from '@/features/messages/send-in-message'
import { HistoryExerciseGroup } from '@/features/workout/history-exercise-group'
import { HistorySessionHeader } from '@/features/workout/history-session-header'
import { LoggedWorkoutNote } from '@/features/workout/logged-workout-note'
import {
	SessionCorrectionEditor,
	SessionCorrectionSummary,
} from '@/features/workout/session-corrections'
import { WorkoutNoteButton } from '@/features/workout/session-notes'
import { SessionRecapPanel } from '@/features/workout/session-recap'
import { SessionShareButton } from '@/features/workout/session-share-dialog'
import { useCollapseMap } from '@/hooks/use-collapse-map'
import { useWeightUnit } from '@/hooks/use-weight-unit'
import { useWorkoutSessionData } from '@/hooks/use-workout-session-data'
import {
	useSessionCorrections,
	useSessionRecap,
} from '@/lib/api/hooks/useWorkoutSession'
import { HttpError } from '@/lib/api/services/http-error'
import type { ExerciseGroup } from '@/lib/utils/exercise-groups'
import { workoutName } from '@/lib/utils/messages'
import { isRotationDay } from '@/lib/utils/session-linear-block'
import { noteFor } from '@/lib/utils/session-notes'
import { sessionRoutineTitle } from '@/lib/utils/session-prescription'

export default function WorkoutDetailPage() {
	const t = useTranslations('workout.historyDetailPage')
	const tPrescription = useTranslations('workout.prescription')
	const tSession = useTranslations('workout.sessionPage')
	const tListing = useTranslations('routines.listing')
	const tTitles = useTranslations('shell.titles')
	const params = useParams()
	const router = useRouter()
	const id = params.id as string

	const {
		session,
		exerciseGroups,
		metrics,
		isLoading,
		isError,
		error,
		refetch,
		isFetching,
	} = useWorkoutSessionData(id)
	const recapRead = useSessionRecap(id, session?.status === 'COMPLETED')
	const {
		data: recap,
		isLoading: isRecapLoading,
		isError: isRecapError,
	} = recapRead

	// LIVE-17: whether it can still be corrected, and what was corrected.
	const correctionsRead = useSessionCorrections(
		id,
		session?.status === 'COMPLETED',
	)
	const { data: corrections } = correctionsRead
	const weightUnit = useWeightUnit()
	const [correcting, setCorrecting] = useState(false)

	// UI state: collapsed exercises
	const { toggle, isCollapsed } = useCollapseMap<string>()

	// ui-pass lote 14 (owner's OK, 2a; CLS 0.19–0.43): a completed workout
	// appears once, with its recap and its corrections. Both reads start when
	// the session arrives and answered 0.2–0.3 s after it, and the recap (685
	// to 1,761 px) pushed every exercise down the page. The page waits for each
	// read's first answer, as Exercises does (lote 4): its data, or its first
	// failure, after which it shows without it while the read retries.
	const awaitingRecap =
		recapRead.isLoading && !recapRead.isFetched && recapRead.failureCount === 0
	const awaitingCorrections =
		correctionsRead.isLoading &&
		!correctionsRead.isFetched &&
		correctionsRead.failureCount === 0

	if (isLoading || awaitingRecap || awaitingCorrections) {
		return (
			// §28.6: the ruled rows the page becomes, announced once. The visible
			// title is the workout's, which is what loads, so the page's h1 is the
			// section's name, for screen readers only (ui-pass lote 11).
			<div className="ledger-page py-6 md:py-8">
				<h1 className="sr-only">{tTitles('workoutHistory')}</h1>
				<LoadingRows label={t('loadingDetails')} />
			</div>
		)
	}

	if (isError || !session) {
		// ui-pass lote 3 (owner's OK, 2026-12-09; §28.6): the whole page failed,
		// so it is the route's error page, not a module's inline error. Only a
		// session the API refuses (a 4xx) is "not found", in the live session's
		// words; a read that failed otherwise says so and offers Try again. The
		// server's own English is not shown.
		const refused =
			!error ||
			(error instanceof HttpError && error.status >= 400 && error.status < 500)
		return (
			<div className="ledger-page py-6 md:py-8">
				<div role="alert">
					{refused ? (
						<RouteError
							title={tSession('sessionNotFoundTitle')}
							description={tSession('sessionNotFoundBody')}
						>
							<Button onClick={() => router.back()}>
								{tSession('goBack')}
							</Button>
						</RouteError>
					) : (
						<RouteError
							title={t('failedToLoad')}
							description={tListing('checkConnection')}
						>
							<Button onClick={refetch} disabled={isFetching}>
								{tListing('tryAgain')}
							</Button>
							<Button variant="outline" onClick={() => router.back()}>
								{tSession('goBack')}
							</Button>
						</RouteError>
					)}
				</div>
			</div>
		)
	}

	return (
		// The session screen's page grid, so a session reads the same during and
		// after it (TD-31).
		<div className="ledger-page space-y-8 py-6 md:py-8">
			{/* Header */}
			<HistorySessionHeader
				title={
					session ? sessionRoutineTitle(session, tPrescription) : undefined
				}
				status={session.status}
				metrics={metrics}
				onBack={() => router.back()}
				showSummary={!recap}
			/>

			{/* LIVE-23: logged after it happened, and removable for that reason. */}
			{session.origin === 'LOGGED_LATER' ? (
				<LoggedWorkoutNote sessionId={session.id} />
			) : null}

			{session.status === 'COMPLETED' ? (
				recap ? (
					<SessionRecapPanel
						recap={recap}
						action={
							<div className="flex flex-wrap gap-2">
								<SessionShareButton sessionId={session.id} />
								{/* MSG-10: to one member, in a conversation. */}
								<SendWorkoutInMessage
									sessionId={session.id}
									name={workoutName(recap)}
								/>
							</div>
						}
						rotation={isRotationDay(session.routineDay)}
						notesAction={
							<WorkoutNoteButton
								sessionId={session.id}
								note={session.notes ?? null}
							/>
						}
					/>
				) : (
					<div
						className={
							isRecapError
								? 'type-body-sm mark mark-warning bg-surface-sunk py-2 pl-3 pr-3 text-ink-2'
								: 'type-body-sm text-ink-3'
						}
						role={isRecapError ? 'alert' : 'status'}
					>
						{isRecapLoading ? t('loadingRecap') : t('recapUnavailable')}
					</div>
				)
			) : null}

			<SessionCorrectionSummary
				correctionWindow={corrections?.window}
				corrections={corrections?.corrections ?? []}
				weightUnit={weightUnit}
				editing={correcting}
				onStart={() => setCorrecting(true)}
			/>

			{correcting && session.endedAt ? (
				<SessionCorrectionEditor
					sessionId={session.id}
					groups={exerciseGroups}
					weightUnit={weightUnit}
					startedAt={session.startedAt}
					endedAt={session.endedAt}
					onDone={() => setCorrecting(false)}
				/>
			) : (
				// Exercises: a ruled list, as on the session screen (§11.5). The
				// heading is for the outline only — without it the exercise `h3`s
				// sat under the recap's `h2`, or under no `h2` at all. LIVE-17's
				// editor takes its place while a correction is being made.
				<section aria-labelledby="history-exercises-heading">
					<h2 id="history-exercises-heading" className="sr-only">
						{t('exercisesHeading')}
					</h2>
					{/* Rows rule themselves with `.rule-row`: a `divide-*` colour here
				    greyed every completed row's success mark but the last's (TD-42). */}
					<div className="border-y border-rule">
						{exerciseGroups.map((group: ExerciseGroup) => (
							<HistoryExerciseGroup
								key={group.routineExerciseId}
								group={group}
								collapsed={isCollapsed(group.routineExerciseId)}
								onToggle={() => toggle(group.routineExerciseId)}
								sessionNote={noteFor(
									session.exerciseNotes,
									group.routineExerciseId,
								)}
								sessionId={
									session.status === 'COMPLETED' ? session.id : undefined
								}
								rotation={isRotationDay(session.routineDay)}
							/>
						))}
					</div>
				</section>
			)}
		</div>
	)
}
