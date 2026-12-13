'use client'

import { Calendar, ChevronRight, Dumbbell, History, Repeat } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { useState } from 'react'

import ClassicalIcon from '@/components/icons/ClassicalIcon'
import { InlineError } from '@/components/layout/inline-error'
import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from '@/components/ui/card'
import { ClassicalLoader } from '@/components/ui/classical-loader'
import { TrainAnotherDayDialog } from '@/features/workout/train-another-day-dialog'
import { useStartSession } from '@/lib/api/hooks/useWorkoutSession'
import { cn } from '@/lib/utils'
import {
	getDashboardPrimaryCopy,
	resolveDashboardPrimaryAction,
} from '@/lib/utils/dashboard-primary-action'
import { weekdayName } from '@/lib/utils/date'
import { useComponentPreloading } from '@/lib/utils/dynamic-imports'
import { planLabel } from '@/lib/utils/routine-deloads'
import {
	isRotationRoutine,
	routineDayTitle,
} from '@/lib/utils/routine-schedule'

import { useTodaysWorkouts } from '../hooks/useTodaysWorkouts'

export default function TodaysWorkouts() {
	const router = useRouter()
	const tDate = useTranslations('routines.date')
	const tCard = useTranslations('routines.card')
	const tPrimary = useTranslations('planning.dashboardPrimary')
	const tA = useTranslations('planning.dashboardActions')
	const tDeloads = useTranslations('routines.deloads')
	const { preloadOnHover } = useComponentPreloading()
	const { mutateAsync: startSession, isPending } = useStartSession()

	const {
		todayDow,
		entries: visibleTodays,
		active,
		completedToday,
		hasTrainableDay,
		error,
		isPending: isDataPending,
	} = useTodaysWorkouts()

	const [activeConflictOpen, setActiveConflictOpen] = useState(false)
	const [pickingDay, setPickingDay] = useState(false)

	const handleStart = async (routineId: string, routineDayId: string) => {
		if (!routineId || !routineDayId) return

		if (active?.id && active.routineDayId !== routineDayId) {
			setActiveConflictOpen(true)
			return
		}

		const session = await startSession({ routineId, routineDayId })
		if (session?.id) router.push(`/workouts/sessions/${session.id}`)
	}

	// Reachable only after the first reveal (the page gates the initial load) —
	// e.g. a background refetch that invalidates the list. Keep it wordless so it
	// reads as the same surface still settling, not as new copy appearing.
	if (isDataPending) {
		return (
			<Card>
				<CardContent className="flex min-h-32 items-center justify-center">
					<ClassicalLoader size="md" label={tA('todayLoading')} />
				</CardContent>
			</Card>
		)
	}

	// ui-pass lote 12 (§28.6): a read that fails after the first says what
	// failed in the design system's own state, never crimson text.
	if (error) {
		return <InlineError title={tA('todayLoadError')} />
	}

	// DASH-02: one dominant action for the user's current state — resume an
	// open session, start today's workout, review the one already finished, or
	// browse routines. §4.3 rule 1: it is the only filled control in the card;
	// every repeated row control is outline.
	const action = resolveDashboardPrimaryAction({
		active,
		entries: visibleTodays,
		completedToday,
		hasTrainableDay,
	})
	const copy = getDashboardPrimaryCopy(
		action,
		{
			plannedCount: visibleTodays.length,
			todayName: weekdayName(todayDow, 'long', tDate),
		},
		tPrimary,
	)

	return (
		<>
			{/* One of the three things §11.5 keeps boxed: the screen's single
			    primary call to action. Everything else on this page is ruled. */}
			<Card>
				<CardHeader>
					<CardTitle className="type-section text-foreground">
						{copy.title}
					</CardTitle>
					<CardDescription>{copy.description}</CardDescription>
				</CardHeader>
				<CardContent className="space-y-4">
					{action.kind === 'RESUME' ? (
						<Button
							type="button"
							onClick={() =>
								router.push(`/workouts/sessions/${action.sessionId}`)
							}
							{...preloadOnHover('activeWorkoutSession')}
						>
							<Dumbbell aria-hidden />
							{tA('resume')}
						</Button>
					) : action.kind === 'REVIEW' ? (
						<Button asChild>
							<Link href={`/workouts/history/${action.sessionId}`}>
								<History aria-hidden />
								{tA('reviewSession')}
							</Link>
						</Button>
					) : action.kind === 'PICK_DAY' ? (
						<Button type="button" onClick={() => setPickingDay(true)}>
							<Dumbbell aria-hidden />
							{tA('trainAnotherDay')}
						</Button>
					) : action.kind === 'BROWSE' ? (
						<Button asChild>
							<Link href="/routines">
								<ClassicalIcon
									name={'scroll-unfurled'}
									aria-hidden
									className={cn(
										'h-4 w-4 transition-colors duration-[var(--motion-fast)] ease-standard',
										'text-primary-foreground',
									)}
								/>
								{tA('browseRoutines')}
							</Link>
						</Button>
					) : null}

					{visibleTodays.length > 0 ? (
						<div>
							{visibleTodays.map(({ routine, day, canStartToday }) => {
								const isActiveForThis =
									action.kind === 'RESUME' && action.routineDayId === day.id
								const isPrimary =
									action.kind === 'START' && action.routineDayId === day.id
								return (
									<div
										key={`${routine.id}:${day.id}`}
										className="rule-row py-3 first:pt-0 last:pb-0 sm:flex sm:items-center sm:justify-between"
									>
										<div className="min-w-0 flex-1">
											<div className="flex flex-wrap items-center gap-2">
												<span className="type-panel min-w-0 truncate text-foreground">
													{routine.name}
												</span>
												{/* §4.3 rule 3 — a scheduled weekday is not an
												    achievement, so it is not an honour mark. */}
												<Badge variant="outline" className="max-w-full">
													{isRotationRoutine(routine) ? (
														<>
															<Repeat className="h-3 w-3" aria-hidden />
															<span className="truncate">
																{tCard('next')} ·{' '}
																{routineDayTitle(day, 'long', tDate)}
															</span>
														</>
													) : (
														<>
															<Calendar className="h-3 w-3" aria-hidden />
															<span className="truncate">
																{routineDayTitle(day, 'short', tDate)}
															</span>
														</>
													)}
												</Badge>
											</div>
											{planLabel(
												{
													trainingBlockName: routine.trainingBlock?.name,
													deload: !!routine.temporaryOverride,
												},
												tDeloads,
											) ? (
												<p className="type-body-sm mt-1 text-ink-3">
													{planLabel(
														{
															trainingBlockName: routine.trainingBlock?.name,
															deload: !!routine.temporaryOverride,
														},
														tDeloads,
													)}
												</p>
											) : null}
											{isActiveForThis ? (
												<p className="type-body-sm mt-1 text-ink-3">
													{tA('inProgress')}
												</p>
											) : null}
										</div>
										<div
											className={cn(
												'mt-3 grid w-full gap-2 sm:mt-0 sm:ml-3 sm:flex sm:w-auto sm:shrink-0 sm:items-center',
												isActiveForThis ? 'grid-cols-1' : 'grid-cols-2',
											)}
										>
											{isActiveForThis ? null : (
												<Button
													type="button"
													className="w-full sm:w-auto"
													variant={isPrimary ? 'default' : 'outline'}
													aria-label={tA('startLabel', { name: routine.name })}
													onClick={() => handleStart(routine.id, day.id)}
													disabled={isPending || !canStartToday}
													title={
														!canStartToday
															? tA('notScheduled', {
																	day: weekdayName(todayDow, 'long', tDate),
																})
															: undefined
													}
													{...preloadOnHover('activeWorkoutSession')}
												>
													<Dumbbell aria-hidden />
													{tA('start')}
												</Button>
											)}
											<Button
												asChild
												variant="outline"
												className="w-full sm:w-auto"
											>
												<Link
													href={`/routines/${routine.id}`}
													aria-label={tA('detailsLabel', {
														name: routine.name,
													})}
												>
													{tA('details')}
													<ChevronRight aria-hidden />
												</Link>
											</Button>
										</div>
									</div>
								)
							})}
						</div>
					) : null}
				</CardContent>
			</Card>

			{/* Active session conflict dialog */}
			<AlertDialog
				open={activeConflictOpen}
				onOpenChange={setActiveConflictOpen}
			>
				<AlertDialogContent>
					<AlertDialogHeader>
						<AlertDialogTitle>{tA('conflictTitle')}</AlertDialogTitle>
						<AlertDialogDescription>
							{tA('conflictBody', {
								named: active?.routine?.name ? 'yes' : 'no',
								routine: active?.routine?.name ?? '',
							})}
						</AlertDialogDescription>
					</AlertDialogHeader>
					<AlertDialogFooter>
						<AlertDialogCancel>{tA('close')}</AlertDialogCancel>
						<AlertDialogAction
							onClick={() => {
								setActiveConflictOpen(false)
								if (active?.id) router.push(`/workouts/sessions/${active.id}`)
							}}
						>
							{tA('goToActive')}
						</AlertDialogAction>
					</AlertDialogFooter>
				</AlertDialogContent>
			</AlertDialog>

			<TrainAnotherDayDialog open={pickingDay} onOpenChange={setPickingDay} />
		</>
	)
}
