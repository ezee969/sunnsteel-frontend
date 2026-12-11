'use client'

import { useParams, useRouter } from 'next/navigation'
import { useLocale, useTranslations } from 'next-intl'
import { useMemo } from 'react'

import { CollapsibleSection } from '@/components/layout/collapsible-section'
import { RouteError } from '@/components/layout/RouteError'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { LogPastWorkout } from '@/features/routines/components/LogPastWorkout'
import { RoutineDayAccordion } from '@/features/routines/components/RoutineDayAccordion'
import { RoutineDeloads } from '@/features/routines/components/RoutineDeloads'
import { RoutineHeader } from '@/features/routines/components/RoutineHeader'
import { RoutineLineageNote } from '@/features/routines/components/RoutineLineageNote'
import { RoutineMuscleMap } from '@/features/routines/components/RoutineMuscleMap'
import { RoutineSharing } from '@/features/routines/components/RoutineSharing'
import { RoutineTrainingBlocks } from '@/features/routines/components/RoutineTrainingBlocks'
import { RoutineVersions } from '@/features/routines/components/RoutineVersions'
import { WorkoutDialogs } from '@/features/routines/components/WorkoutDialogs'
import { useRoutineData } from '@/features/routines/hooks/useRoutineData'
import { useWorkoutSessionManager } from '@/features/routines/hooks/useWorkoutSessionManager'
import { useWeightUnit } from '@/hooks/use-weight-unit'
import {
	useRoutine,
	useToggleRoutineCompleted,
	useToggleRoutineFavorite,
} from '@/lib/api/hooks/useRoutines'
import { useUser } from '@/lib/api/hooks/useUser'
import { useActiveSession } from '@/lib/api/hooks/useWorkoutSession'
import { HttpError } from '@/lib/api/services/http-error'
import { logger } from '@/lib/utils/logger'
import { describeDeloadInForce } from '@/lib/utils/routine-deloads'
import {
	describePlanningSummary,
	planningInUse,
} from '@/lib/utils/routine-planning'
import { routineOn } from '@/lib/utils/routine-schedule'
import { describeBlockInForce } from '@/lib/utils/routine-training-blocks'
import { localDateKey } from '@/lib/utils/schedule-week'

export default function RoutineDetailsPage() {
	const params = useParams()
	const router = useRouter()
	const routineId = params.id as string
	const weightUnit = useWeightUnit()
	const locale = useLocale()
	const t = useTranslations('routines.detail')
	const tDeloads = useTranslations('routines.deloads')
	const tBlocks = useTranslations('routines.trainingBlocks')
	const tListing = useTranslations('routines.listing')
	const tBuilder = useTranslations('routines.builder')
	const tSharing = useTranslations('routines.sharing')
	const tTitles = useTranslations('shell.titles')

	// ROUT-04: the account rule caps each routine's own visibility.
	const { user } = useUser()
	// Data fetching
	const {
		data: routine,
		isLoading,
		error,
		refetch,
		isFetching,
	} = useRoutine(routineId)
	const { data: activeSession } = useActiveSession()

	// Mutations
	const { mutateAsync: toggleFavorite, isPending: isTogglingFavorite } =
		useToggleRoutineFavorite()
	const { mutateAsync: toggleCompleted, isPending: isTogglingCompleted } =
		useToggleRoutineCompleted()

	// Custom hooks
	// ROUT-15: the page starts the plan in force today -- a training block's
	// working-copy days while one covers today, the routine's own otherwise.
	const todayPlan = useMemo(
		() => (routine ? routineOn(routine, localDateKey(new Date())) : undefined),
		[routine],
	)
	const sessionManager = useWorkoutSessionManager(routineId, todayPlan)
	const routineData = useRoutineData(routine)

	// Handlers
	const handleToggleFavorite = async () => {
		if (!routine) return
		try {
			await toggleFavorite({ id: routine.id, isFavorite: !routine.isFavorite })
		} catch (error) {
			logger.error('Failed to toggle favorite:', error)
		}
	}

	const handleToggleCompleted = async () => {
		if (!routine) return
		try {
			await toggleCompleted({
				id: routine.id,
				isCompleted: !routine.isCompleted,
			})
		} catch (error) {
			logger.error('Failed to toggle completed:', error)
		}
	}

	// The history detail page's grid (TD-38): `.ledger-page`, not `container`,
	// so the two detail pages share a measure and gutters.
	// The visible title is the routine's name, which is what loads, so the
	// page's h1 is the section's name, for screen readers only; the status
	// is busy (§28.6, ui-pass lote 11).
	if (isLoading) {
		return (
			<div className="ledger-page py-6 md:py-8">
				<h1 className="sr-only">{tTitles('routines')}</h1>
				<div
					className="space-y-8"
					role="status"
					aria-busy="true"
					aria-label={tListing('loadingRoutine')}
				>
					<div className="rule-heading space-y-2 pb-4">
						<Skeleton className="h-8 w-1/3" />
						<Skeleton className="h-4 w-2/3" />
					</div>
					<div className="divide-y divide-rule-faint border-y border-rule">
						{[1, 2, 3].map(i => (
							<div key={i} className="py-4">
								<Skeleton className="h-6 w-40" />
							</div>
						))}
					</div>
				</div>
			</div>
		)
	}

	if (!routine) {
		// ui-pass lote 2 (owner's OK, 2026-12-08; §27.6, §28.6): only a routine
		// the API refuses (a 4xx) is "not found". A read that failed otherwise
		// (a 5xx, no connection) says so and offers Try again; it used to call
		// an existing routine missing.
		const refused =
			!error ||
			(error instanceof HttpError && error.status >= 400 && error.status < 500)
		if (!refused) {
			return (
				<div className="ledger-page py-6 md:py-8">
					<div role="alert">
						<RouteError
							title={tListing('couldNotLoadRoutine')}
							description={tListing('checkConnection')}
						>
							<Button onClick={() => void refetch()} disabled={isFetching}>
								{tListing('tryAgain')}
							</Button>
							<Button
								variant="outline"
								onClick={() => router.push('/routines')}
							>
								{tBuilder('backToRoutines')}
							</Button>
						</RouteError>
					</div>
				</div>
			)
		}
		return (
			<div className="ledger-page space-y-6 py-6 md:py-8">
				<div className="rule-heading pb-4">
					<h1 className="type-page corner-brackets inline-block text-foreground">
						{tListing('notFoundTitle')}
					</h1>
				</div>
				<Button onClick={() => router.push('/routines')}>
					{tBuilder('backToRoutines')}
				</Button>
			</div>
		)
	}

	return (
		<div className="ledger-page space-y-8 py-6 md:py-8">
			{/* Header */}
			<RoutineHeader
				routine={routine}
				daysPerWeek={routineData.daysPerWeek}
				onBack={() => router.push('/routines')}
				onEdit={() => router.push(`/routines/edit/${routine.id}`)}
				onToggleFavorite={handleToggleFavorite}
				onToggleCompleted={handleToggleCompleted}
				isToggling={isTogglingFavorite || isTogglingCompleted}
			/>

			<RoutineLineageNote lineage={routine.lineage} />

			{/* Routine Days - the page's one start surface. The Quick Start tiles
			    above it started the same days a second time (TD-41). */}
			{todayPlan && todayPlan.days.length > 0 && (
				<div className="space-y-4">
					<div className="space-y-1">
						<h2 className="type-section text-foreground">{t('routineDays')}</h2>
						{todayPlan.temporaryOverride ? (
							<p className="type-body-sm text-ink-2">
								{describeDeloadInForce(
									todayPlan.temporaryOverride,
									todayPlan.trainingBlock?.name ?? null,
									locale,
									tDeloads,
								)}
							</p>
						) : todayPlan.trainingBlock ? (
							<p className="type-body-sm text-ink-2">
								{describeBlockInForce(todayPlan.trainingBlock, locale, tBlocks)}
							</p>
						) : null}
					</div>
					<RoutineDayAccordion
						weightUnit={weightUnit}
						days={todayPlan.days}
						routine={{
							id: routine.id,
							scheduleMode: todayPlan.scheduleMode,
							nextRotationDayId: todayPlan.nextRotationDayId,
						}}
						activeSession={activeSession}
						isStarting={sessionManager.isStarting}
						startActingDayId={sessionManager.startActingDayId}
						onStartWorkout={dayId =>
							sessionManager.handleStart(dayId, activeSession)
						}
					/>
				</div>
			)}

			{/* PROG-15: what the plan in force today asks of each muscle. */}
			{todayPlan && todayPlan.days.length > 0 && (
				<RoutineMuscleMap routineId={routine.id} plan={todayPlan} />
			)}

			{/* LIVE-23: while the routine is new enough, the workouts done
			    before it existed can be logged. */}
			<LogPastWorkout routine={routine} />

			{/* UX-20 (§23.6): the days first; sharing and the planning tools in
			    one group, open while the routine uses any of them. The group's
			    body stays mounted, so a suggested deload still opens its dialog. */}
			<CollapsibleSection
				id={`routine-planning-${routine.id}`}
				title={t('planningTitle')}
				summary={describePlanningSummary(routine, t, tSharing)}
				defaultOpen={planningInUse(routine)}
				bodyClassName="space-y-8"
			>
				<RoutineSharing
					routineId={routine.id}
					visibility={routine.visibility}
					accountRoutinesRule={user?.privacySettings?.routines ?? 'PRIVATE'}
					isHiddenByModeration={routine.isHiddenByModeration ?? false}
				/>

				<RoutineTrainingBlocks routine={routine} weightUnit={weightUnit} />

				<RoutineDeloads routine={routine} weightUnit={weightUnit} />

				<RoutineVersions
					routine={routine}
					hasLiveSession={activeSession?.routineId === routine.id}
					weightUnit={weightUnit}
				/>
			</CollapsibleSection>

			{/* Dialogs */}
			<WorkoutDialogs
				activeConflictOpen={sessionManager.activeConflictOpen}
				onActiveConflictClose={sessionManager.closeAllDialogs}
				onGoToActiveSession={() => {
					if (activeSession?.id) {
						router.push(`/workouts/sessions/${activeSession.id}`)
					}
				}}
				dateValidationOpen={sessionManager.dateValidationOpen}
				onDateValidationClose={sessionManager.closeAllDialogs}
				dateConfirmOpen={sessionManager.dateConfirmOpen}
				onDateConfirm={sessionManager.handleDateConfirm}
				onDateConfirmClose={sessionManager.closeAllDialogs}
			/>
		</div>
	)
}
