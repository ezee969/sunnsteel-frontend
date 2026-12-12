'use client'

import { Heart, Loader2, MoreVertical } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { Fragment } from 'react'

import { ClassicalIcon } from '@/components/icons/ClassicalIcon'
import { Button } from '@/components/ui/button'
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import type { Routine } from '@/lib/api/types/routine.type'
import { cn } from '@/lib/utils'
import { onPressEnterOrSpace } from '@/lib/utils/a11y'
import {
	getTodayDow,
	nextScheduledDay,
	validateRoutineDayDate,
	validateWorkoutDate,
} from '@/lib/utils/date'
import { useComponentPreloading } from '@/lib/utils/dynamic-imports'
import { planLabel } from '@/lib/utils/routine-deloads'
import { formatDaysPerWeek } from '@/lib/utils/routine-format'
import {
	describeRoutineFrequency,
	nextRotationDay,
	routineDayTitle,
	routineOn,
	routineScheduleParts,
	startableDayToday,
} from '@/lib/utils/routine-schedule'
import { localDateKey } from '@/lib/utils/schedule-week'

import { RoutineMetaBadges } from './RoutineMetaBadges'
import { RoutineScheduleNote } from './RoutineScheduleNote'

export interface RoutineCardProps {
	routine: Routine
	isActiveRoutine: boolean
	activeSessionId?: string
	onStartSession: (routine: Routine, routineDayId?: string) => void
	onToggleFavorite: (routine: Routine) => void
	onDelete: (routineId: string) => void
	isStarting: boolean
	startActingId: string | null
	lastStartReused: boolean
	isTogglingFavorite: boolean
	favoriteActingId: string | null
}

export function RoutineCard({
	routine,
	isActiveRoutine,
	activeSessionId,
	onStartSession,
	onToggleFavorite,
	onDelete,
	isStarting,
	startActingId,
	lastStartReused,
	isTogglingFavorite,
	favoriteActingId,
}: RoutineCardProps) {
	const router = useRouter()
	const { preloadOnHover } = useComponentPreloading()
	const t = useTranslations('routines.card')
	const tDate = useTranslations('routines.date')
	const tSchedule = useTranslations('routines.schedule')
	const tFormat = useTranslations('routines.format')
	const tDeloads = useTranslations('routines.deloads')

	// ROUT-15: the card offers the plan in force today, a training block's
	// days while one covers today.
	const plan = routineOn(routine, localDateKey(new Date()))
	// ROUT-15/ROUT-16: the block or deload today trains, when not the routine.
	const planText = planLabel(
		{
			trainingBlockName: plan.trainingBlock?.name,
			deload: !!plan.temporaryOverride,
		},
		tDeloads,
	)
	// Date validation for workout scheduling
	const todayDow = getTodayDow()
	const workoutValidation = validateWorkoutDate(plan.days, todayDow, tDate)
	const canStartToday = workoutValidation.isValid
	// ROUT-11: a rotation starts its next day on any weekday.
	const todayRoutineDay = startableDayToday(plan, todayDow)
	const rotationNext = nextRotationDay(plan)
	const nextDay = nextScheduledDay(plan.days, todayDow)

	const isStartDisabled = isStarting && startActingId === routine.id

	return (
		// §11.5 — routine cards are a `ruled` list: no fill, no box, a rule
		// between rows. The active routine is marked by a 3px left rule rather
		// than a yellow tint (§11.12 — status is a mark plus a glyph, no fill;
		// the pulsing dot and the "Resume" label are the glyph and the words).
		<div
			className={cn(
				'rule-row mark py-3 pl-3 pr-1 transition-colors duration-[var(--motion-fast)] ease-standard hover:bg-surface sm:pl-4',
				isActiveRoutine && 'border-l-primary',
			)}
		>
			<div className="flex items-start justify-between gap-2">
				<div className="flex-1 min-w-0">
					{/* UX-25: the name opens the routine; it used to be reachable only
					    through the actions menu. */}
					<p className="type-panel truncate text-foreground">
						<Link
							href={`/routines/${routine.id}`}
							className="underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
						>
							{routine.name}
						</Link>
					</p>
					{routine.description && (
						<p className="type-body-sm line-clamp-1 text-ink-3">
							{routine.description}
						</p>
					)}
					{/* Day-of-week schedule: read-only data, so mono on the row
					    ground rather than a strip of outlined boxes (§11.12).
					    ui-pass lote 13: below `lg` the column is narrow and the
					    one line broke anywhere, leaving "Rest" apart from its
					    days; there the rest (or a rotation's weekdays) takes a
					    line of its own. */}
					{plan.days.length > 0 && (
						<p className="type-data mt-1 text-ink-3">
							{routineScheduleParts(plan, tDate, tSchedule).map(
								(part, index) => (
									<Fragment key={index}>
										{index > 0 && <span className="max-lg:hidden"> · </span>}
										<span className="max-lg:block">{part}</span>
									</Fragment>
								),
							)}
						</p>
					)}
					{planText ? (
						<p className="type-body-sm text-ink-3">{planText}</p>
					) : null}
				</div>
				{/* ui-pass lote 2: the favorite sits beside the menu, in one place on
				    every card. In the Start row it took a row of its own on the days
				    a card has no Start, which is most of them. */}
				<div className="-mr-1 flex shrink-0 items-start">
					<Button
						type="button"
						variant="ghost"
						size="icon"
						className="size-11 flex-shrink-0 touch-manipulation sm:size-9"
						aria-label={
							routine.isFavorite ? t('unmarkFavorite') : t('markFavorite')
						}
						aria-pressed={routine.isFavorite}
						onClick={() => onToggleFavorite(routine)}
						onKeyDown={e => {
							onPressEnterOrSpace(() => onToggleFavorite(routine))(e)
						}}
						disabled={isTogglingFavorite && favoriteActingId === routine.id}
					>
						{isTogglingFavorite && favoriteActingId === routine.id ? (
							<Loader2
								aria-hidden
								className="h-4 w-4 animate-spin text-ink-3"
							/>
						) : (
							<Heart
								aria-hidden
								className={cn(
									'h-4 w-4 transition-colors duration-[var(--motion-fast)] ease-standard',
									routine.isFavorite ? 'text-foreground' : 'text-ink-3',
								)}
								fill={routine.isFavorite ? 'currentColor' : 'none'}
							/>
						)}
					</Button>
					<DropdownMenu>
						<DropdownMenuTrigger asChild>
							<Button
								variant="ghost"
								size="icon"
								aria-label={t('routineActions')}
								className="size-11 flex-shrink-0 touch-manipulation sm:size-9"
							>
								<MoreVertical aria-hidden className="h-4 w-4" />
							</Button>
						</DropdownMenuTrigger>
						<DropdownMenuContent align="end">
							{plan.days.length > 0 && (
								<>
									<DropdownMenuLabel>
										{t('startSessionWithDay')}
									</DropdownMenuLabel>
									{plan.days.map(d => {
										const dayValidation = validateRoutineDayDate(
											d,
											todayDow,
											tDate,
										)
										const canStartThisDay = dayValidation.isValid

										return (
											<DropdownMenuItem
												key={d.id}
												onSelect={() => onStartSession(routine, d.id)}
												disabled={
													(isStarting && startActingId === routine.id) ||
													!canStartThisDay
												}
												title={
													!canStartThisDay
														? t('dayNotScheduled', {
																day: routineDayTitle(d, 'long', tDate),
															})
														: undefined
												}
											>
												{routineDayTitle(d, 'short', tDate)}
											</DropdownMenuItem>
										)
									})}
									<div className="my-1 h-px bg-rule-faint" />
								</>
							)}
							<DropdownMenuItem asChild>
								<Link href={`/routines/${routine.id}`}>{t('open')}</Link>
							</DropdownMenuItem>
							<DropdownMenuItem asChild>
								<Link href={`/routines/edit/${routine.id}`}>{t('edit')}</Link>
							</DropdownMenuItem>
							<DropdownMenuItem
								className="text-destructive"
								onSelect={() => onDelete(routine.id)}
							>
								{t('delete')}
							</DropdownMenuItem>
						</DropdownMenuContent>
					</DropdownMenu>
				</div>
			</div>

			{/* §10.2 — the data cluster caps at `--cluster-max`. Unbounded, the
			    schedule note put its label at the far left of a 1120px row and its
			    value at the far right, which is QA 7's exact failure. */}
			<div className="mt-2 max-w-[var(--cluster-max)] space-y-2">
				<RoutineMetaBadges
					daysPerWeek={plan.days.length}
					frequency={describeRoutineFrequency(
						plan,
						days => formatDaysPerWeek(days, tFormat),
						tSchedule,
					)}
					isPeriodized={routine.isPeriodized}
				/>

				<RoutineScheduleNote
					isCompleted={routine.isCompleted}
					nextDay={nextDay}
					rotationNext={
						rotationNext ? routineDayTitle(rotationNext, 'long', tDate) : null
					}
				/>

				{/* UX-25: Start and Resume are outline -- a control repeated on
				    every row is never the page's primary (§4.3 rule 1); Create
				    Routine is. */}
				{isActiveRoutine || canStartToday ? (
					<div className="flex items-center gap-1.5 pt-1">
						{isActiveRoutine ? (
							<Button
								type="button"
								variant="outline"
								size="sm"
								className="relative flex-1 touch-manipulation pl-6 sm:flex-initial sm:min-w-[120px]"
								aria-label={t('resumeActiveSession')}
								onClick={e => {
									e.preventDefault()
									if (activeSessionId) {
										router.push(`/workouts/sessions/${activeSessionId}`)
									}
								}}
								onKeyDown={e => {
									onPressEnterOrSpace(() => {
										if (activeSessionId) {
											router.push(`/workouts/sessions/${activeSessionId}`)
										}
									})(e)
								}}
								{...preloadOnHover('activeWorkoutSession')}
							>
								<span className="absolute left-2 top-1/2 -translate-y-1/2 h-2 w-2 rounded-full bg-current opacity-70 animate-pulse-opacity" />
								{t('resume')}
							</Button>
						) : canStartToday ? (
							// §36: Start shows only on a day it can start. On any other
							// day it was the card's largest control, disabled, explained
							// only by a hover tooltip a phone never shows -- and the
							// schedule note above already says when the next session is.
							<Button
								type="button"
								variant="outline"
								size="sm"
								className="flex-1 touch-manipulation sm:flex-initial sm:min-w-[120px]"
								aria-label={t('startSession')}
								onClick={e => {
									e.preventDefault()
									onStartSession(routine, todayRoutineDay?.id)
								}}
								onKeyDown={e => {
									onPressEnterOrSpace(() => {
										onStartSession(routine, todayRoutineDay?.id)
									})(e)
								}}
								disabled={isStartDisabled}
								{...preloadOnHover('activeWorkoutSession')}
							>
								{isStarting && startActingId === routine.id ? (
									<Loader2
										aria-hidden
										className="mr-1.5 h-3.5 w-3.5 animate-spin"
									/>
								) : (
									<ClassicalIcon
										name="dumbbell"
										className="mr-1.5 h-3.5 w-3.5"
										aria-hidden
									/>
								)}
								{lastStartReused ? t('resume') : t('start')}
							</Button>
						) : null}
					</div>
				) : null}
			</div>
		</div>
	)
}
