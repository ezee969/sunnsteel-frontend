'use client'

import { formatRepsDone, type WeightUnit } from '@sunsteel/contracts'
import { Check, Minus } from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'

import type { Locale } from '@/i18n/config'
import type { SetLog } from '@/lib/api/types/workout.type'
import type { ExerciseGroup } from '@/lib/utils/exercise-groups'
import { formatWeight as formatPlannedWeight } from '@/lib/utils/weight-unit'
import { formatReps, formatWeight } from '@/lib/utils/workout-metrics'

interface SetComparisonRowProps {
	setNumber: number
	/** Absent for a LIVE-15 extra set, which had no prescription. */
	plannedSet?: ExerciseGroup['plannedSets'][number]
	performedSet?: SetLog
	weightUnit: WeightUnit
	/** ROUT-17: a block's planned set, "72.5 kg · RIR 2–3", in place of reps @ load. */
	plannedLabel?: string
}

/**
 * A logged set against its prescription, as a ruled ledger line. The session's
 * boxed set rows are editable wells (§11.5 keeps those boxed); this one is a
 * record, so it is ruled. The group's column header carries the captions at
 * every width. Below `sm` the row is a subgrid of the group's six columns,
 * sized by their content, so it reads as the table it is from `sm`: each set
 * was a block of six lines, with a caption over every value (ui-pass lote 3,
 * the owner's choice A, 2026-12-09).
 */
export function SetComparisonRow({
	setNumber,
	plannedSet,
	performedSet,
	weightUnit,
	plannedLabel,
}: SetComparisonRowProps) {
	const locale = useLocale() as Locale
	const t = useTranslations('workout.setComparisonRow')
	const tKinds = useTranslations('workout.setKinds')
	const isCompleted = Boolean(performedSet?.isCompleted)
	// LIVE-12: the kind it was done as, else the one it was planned as.
	const kind = performedSet?.kind ?? plannedSet?.kind ?? 'WORKING'

	// Completion is the glyph plus its name, in `--success` (§4.3 rules 2, 8).
	// It was a filled-ink badge, the primary control's colour.
	const completion = (
		<span className={isCompleted ? 'text-success-strong' : 'text-ink-3'}>
			{isCompleted ? (
				<Check className="h-4 w-4" aria-hidden />
			) : (
				<Minus className="h-4 w-4" aria-hidden />
			)}
			<span className="sr-only">
				{isCompleted ? t('completed') : t('notCompleted')}
			</span>
		</span>
	)

	// Below `sm` the kind heads the planned cell, the column that can wrap: in
	// the set column a word like "Calentamiento" widened it for every row.
	const kindLabel = kind !== 'WORKING' ? tKinds(kind) : null

	return (
		<div className="rule-row col-span-full grid grid-cols-subgrid items-center py-2 sm:grid-cols-12 sm:gap-2">
			<div className="sm:col-span-2">
				<span className="type-label text-foreground">
					{t('setLabel', { number: setNumber })}
					{kindLabel ? (
						<span className="type-body-sm ml-2 hidden text-ink-3 sm:inline">
							{kindLabel}
						</span>
					) : null}
				</span>
			</div>

			<div className="min-w-0 sm:col-span-3">
				{kindLabel ? (
					<div className="type-body-sm text-ink-3 sm:hidden">{kindLabel}</div>
				) : null}
				<div className="type-data text-ink-2">
					{plannedLabel
						? plannedLabel
						: !plannedSet
							? t('extraSet')
							: plannedSet.repType === 'FIXED'
								? t('repsValue', { count: plannedSet.reps ?? 0 })
								: t('repsRange', {
										min: plannedSet.minReps ?? 0,
										max: plannedSet.maxReps ?? 0,
									})}
					{!plannedLabel && plannedSet?.weight
						? ` @ ${formatPlannedWeight(plannedSet.weight, weightUnit, locale)}`
						: null}
				</div>
			</div>

			<div className="sm:col-span-2">
				<div className="type-data type-data-strong text-foreground">
					{/* LIVE-26: a match set reads 13 + 3 + 2. */}
					{performedSet?.matchReps?.length
						? formatRepsDone(performedSet)
						: formatReps(performedSet?.reps)}
				</div>
			</div>

			<div className="sm:col-span-2">
				<div className="type-data type-data-strong text-foreground">
					{formatWeight(performedSet?.weight, weightUnit, locale)}
				</div>
			</div>

			<div className="sm:col-span-2">
				<div className="type-data text-ink-2">
					{performedSet?.rpe ? `${performedSet.rpe}/10` : '—'}
				</div>
			</div>

			<div className="flex justify-center sm:col-span-1">{completion}</div>
		</div>
	)
}
