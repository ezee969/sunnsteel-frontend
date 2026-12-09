'use client'

import { ChevronDown, ChevronRight } from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'

import { useWeightUnit } from '@/hooks/use-weight-unit'
import { exerciseLabel } from '@/i18n/catalog'
import type { Locale } from '@/i18n/config'
import { cn } from '@/lib/utils'
import type { ExerciseGroup } from '@/lib/utils/exercise-groups'
import { formatMuscleGroups } from '@/lib/utils/muscle-groups'
import {
	lpPlannedSetLabel,
	lpSessionLine,
} from '@/lib/utils/session-linear-block'

import { ExerciseNoteButton } from './session-notes'
import { SetComparisonRow } from './set-comparison-row'

interface HistoryExerciseGroupProps {
	group: ExerciseGroup
	collapsed: boolean
	onToggle: () => void
	/** LIVE-16: the owner's note on this exercise for this workout. */
	sessionNote?: string | null
	/** Present when the notes can be edited (a completed workout). */
	sessionId?: string
	/** ROUT-17: the workout's day was a rotation's, so blocks count sessions. */
	rotation?: boolean
}

/**
 * One exercise in a finished session, as a ruled entry on the page rather than a
 * card (§11.5) — the same shape as the live session's `ExerciseGroup`, so a
 * session reads the same during and after. A fully completed exercise takes the
 * `--success` mark (§4.3 rule 2), which is per-item information, not a second
 * statement of the session's progress (§11.8).
 */
export function HistoryExerciseGroup({
	group,
	collapsed,
	onToggle,
	sessionNote,
	sessionId,
	rotation = false,
}: HistoryExerciseGroupProps) {
	const t = useTranslations('workout.historyExerciseGroup')
	const weightUnit = useWeightUnit()
	const tMuscles = useTranslations('routines.muscles')
	const tEx = useTranslations('catalog.exercises')
	const tBlock = useTranslations('workout.linearBlock')
	const tRoutineBlock = useTranslations('routines.linearBlock')
	const locale = useLocale() as Locale
	const block = group.linearPeriodization ?? null
	// LIVE-15: added sets count as sets of this exercise, like prescribed ones.
	const totalSets = group.plannedSets.length + group.extraSets.length
	const completedSets =
		group.plannedSets.filter(
			plannedSet =>
				group.performedSets.find(set => set.setNumber === plannedSet.setNumber)
					?.isCompleted,
		).length + group.extraSets.filter(set => set.isCompleted).length
	const isComplete = totalSets > 0 && completedSets === totalSets
	const hasWarmups = group.performedSets.some(set => set.kind === 'WARMUP')
	const panelId = `history-exercise-${group.routineExerciseId}`

	return (
		<section
			className={cn('rule-row mark py-4 pl-3', isComplete && 'mark-success')}
		>
			{/* A native button, so the toggle needs no hand-rolled key handler and
			    reports its state. It was a `role="button"` card header. The note
			    control sits beside it, never inside: a button in a button is
			    invalid and would toggle the exercise when pressed. */}
			<div className="flex items-start gap-2">
				<button
					type="button"
					onClick={onToggle}
					aria-expanded={!collapsed}
					aria-controls={panelId}
					className="flex w-full items-center gap-3 rounded-sm text-left max-md:min-h-11 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
				>
					{collapsed ? (
						<ChevronRight className="h-4 w-4 shrink-0 text-ink-3" aria-hidden />
					) : (
						<ChevronDown className="h-4 w-4 shrink-0 text-ink-3" aria-hidden />
					)}
					<div className="min-w-0 flex-1">
						<h3 className="type-panel text-foreground">
							{exerciseLabel(group.exercise.name, tEx)}
						</h3>
						<p className="type-body-sm mt-0.5 text-ink-3">
							{formatMuscleGroups(group.exercise.primaryMuscles, tMuscles)}
							{group.exercise.equipment ? ` · ${group.exercise.equipment}` : ''}
						</p>
						{block ? (
							<p className="type-body-sm text-ink-2">
								{lpSessionLine(block, rotation, locale, tBlock, tRoutineBlock)}
							</p>
						) : null}
						{group.substitutedFrom ? (
							<p className="type-body-sm text-ink-3">
								{t('swappedFrom', {
									name: exerciseLabel(group.substitutedFrom.name, tEx),
								})}
							</p>
						) : null}
					</div>
					<span className="type-data shrink-0 text-ink-3">
						{t('setsCount', { completed: completedSets, total: totalSets })}
					</span>
				</button>
				{sessionId ? (
					<ExerciseNoteButton
						sessionId={sessionId}
						routineExerciseId={group.routineExerciseId}
						exerciseName={exerciseLabel(group.exercise.name, tEx)}
						note={sessionNote ?? null}
					/>
				) : null}
			</div>
			{sessionNote ? (
				<p className="type-body-sm mt-2 whitespace-pre-line pl-7 text-ink-2">
					{t('yourNote', { note: sessionNote })}
				</p>
			) : null}

			{!collapsed && (
				<div id={panelId} className="mt-3 pl-7">
					{hasWarmups ? (
						<p className="type-body-sm mb-2 text-ink-3">
							{t('warmupsNotCounted')}
						</p>
					) : null}
					{/* One table at every width (ui-pass lote 3, the owner's choice
					    A): below `sm` six columns sized by their content, with the
					    planned one taking what is left and wrapping; from `sm` the
					    twelve-column grid as before. The done column's caption is
					    for screen readers below `sm`, where the glyph says it and
					    the word took the planned column's room. Captions are Body
					    small in sentence case (§5.3). */}
					<div className="grid grid-cols-[auto_minmax(0,1fr)_auto_auto_auto_auto] gap-x-2 sm:block">
						<div className="type-body-sm col-span-full mb-1 grid grid-cols-subgrid border-b border-rule-faint pb-1 text-ink-3 sm:grid-cols-12 sm:gap-2">
							<div className="sm:col-span-2">{t('setCaption')}</div>
							<div className="sm:col-span-3">{t('plannedCaption')}</div>
							<div className="sm:col-span-2">{t('repsCaption')}</div>
							<div className="sm:col-span-2">{t('weightCaption')}</div>
							<div className="sm:col-span-2">{t('rpeCaption')}</div>
							<div className="text-center sm:col-span-1">
								<span className="sr-only sm:not-sr-only">
									{t('doneCaption')}
								</span>
							</div>
						</div>

						<div className="col-span-full grid grid-cols-subgrid sm:block">
							{group.plannedSets.map(plannedSet => {
								const performedSet = group.performedSets.find(
									set => set.setNumber === plannedSet.setNumber,
								)
								return (
									<SetComparisonRow
										key={`${group.routineExerciseId}-${plannedSet.id ?? plannedSet.setNumber}`}
										setNumber={plannedSet.setNumber}
										plannedSet={plannedSet}
										performedSet={performedSet}
										weightUnit={weightUnit}
										plannedLabel={
											block && plannedSet.workingIndex != null
												? lpPlannedSetLabel(
														block,
														plannedSet.workingIndex,
														plannedSet.weight,
														{ unit: weightUnit, locale },
														tBlock,
														tRoutineBlock,
													)
												: undefined
										}
									/>
								)
							})}
							{group.extraSets.map(set => (
								<SetComparisonRow
									key={`${group.routineExerciseId}-extra-${set.setNumber}`}
									setNumber={set.setNumber}
									performedSet={set}
									weightUnit={weightUnit}
								/>
							))}
						</div>
					</div>
				</div>
			)}
		</section>
	)
}
