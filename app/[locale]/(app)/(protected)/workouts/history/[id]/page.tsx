'use client'

import { useParams, useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { useState } from 'react'

import { InlineError } from '@/components/layout/inline-error'
import { LoadingRows } from '@/components/layout/loading-rows'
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
import { useApiErrorMessage } from '@/hooks/use-api-error-message'
import { useCollapseMap } from '@/hooks/use-collapse-map'
import { useWeightUnit } from '@/hooks/use-weight-unit'
import { useWorkoutSessionData } from '@/hooks/use-workout-session-data'
import {
	useSessionCorrections,
	useSessionRecap,
} from '@/lib/api/hooks/useWorkoutSession'
import type { ExerciseGroup } from '@/lib/utils/exercise-groups'
import { workoutName } from '@/lib/utils/messages'
import { isRotationDay } from '@/lib/utils/session-linear-block'
import { noteFor } from '@/lib/utils/session-notes'
import { sessionRoutineTitle } from '@/lib/utils/session-prescription'

export default function WorkoutDetailPage() {
	const t = useTranslations('workout.historyDetailPage')
	const tPrescription = useTranslations('workout.prescription')
	const params = useParams()
	const router = useRouter()
	const id = params.id as string

	const errorText = useApiErrorMessage()
	const {
		session,
		exerciseGroups,
		metrics,
		isLoading,
		isError,
		error,
		refetch,
	} = useWorkoutSessionData(id)
	const {
		data: recap,
		isLoading: isRecapLoading,
		isError: isRecapError,
	} = useSessionRecap(id, session?.status === 'COMPLETED')

	// LIVE-17: whether it can still be corrected, and what was corrected.
	const { data: corrections } = useSessionCorrections(
		id,
		session?.status === 'COMPLETED',
	)
	const weightUnit = useWeightUnit()
	const [correcting, setCorrecting] = useState(false)

	// UI state: collapsed exercises
	const { toggle, isCollapsed } = useCollapseMap<string>()

	if (isLoading) {
		return (
			// §28.6: the ruled rows the page becomes, announced once.
			<div className="ledger-page py-6 md:py-8">
				<LoadingRows label={t('loadingDetails')} />
			</div>
		)
	}

	if (isError || !session) {
		return (
			<div className="ledger-page py-6 md:py-8">
				{/* UX-24 (audit B31): `String(error)` is never empty, so the
				    translated fallback never showed and the member read a raw
				    "Error: …"; it now names what failed and offers a retry. */}
				<InlineError
					title={t('failedToLoad')}
					message={error ? errorText(error) : undefined}
					onRetry={refetch}
				/>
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
