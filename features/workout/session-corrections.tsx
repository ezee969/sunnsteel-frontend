'use client'

import {
	type CorrectSessionSetRequest,
	earliestWorkoutEnd,
	type SessionCorrection,
	type SessionCorrectionWindow,
	type WeightUnit,
} from '@sunsteel/contracts'
import { History, Loader2, PencilLine } from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'
import { useMemo, useState } from 'react'

import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { useToast } from '@/components/ui/toast'
import { useApiErrorMessage } from '@/hooks/use-api-error-message'
import { exerciseLabel } from '@/i18n/catalog'
import type { Locale } from '@/i18n/config'
import { useCorrectSession } from '@/lib/api/hooks/useWorkoutSession'
import { formatTimeAgo } from '@/lib/utils/date'
import { sanitizeDecimalInput } from '@/lib/utils/decimal-input'
import type { ExerciseGroup } from '@/lib/utils/exercise-groups'
import {
	buildCorrectionRequest,
	changedSets,
	type CorrectionDraftSet,
	describeCorrectionWindow,
	describeKeptLinearBlock,
	describeKeptProgression,
	describeSetCorrection,
	describeSetValues,
	draftFromLogs,
	type DraftProblem,
} from '@/lib/utils/session-corrections'
import { lpFixedLoadLogIds } from '@/lib/utils/session-linear-block'
import {
	formatWeight,
	formatWeightAmount,
	getWeightUnitLabel,
} from '@/lib/utils/weight-unit'
import {
	chosenEnd,
	describeEndTimeProblem,
	formatEndTime,
	lastSetOf,
	toDateTimeLocal,
} from '@/lib/utils/workout-end-time'

import { WorkoutEndTimeField } from './workout-end-time-field'

/**
 * LIVE-17: the invitation to correct and the trail of corrections. The
 * invitation shows only while the server says the window is open; the trail
 * shows on any workout that has one, because a changed record deserves to
 * say it was changed.
 */
export function SessionCorrectionSummary({
	correctionWindow,
	corrections,
	weightUnit,
	onStart,
	editing,
}: {
	correctionWindow: SessionCorrectionWindow | undefined
	corrections: SessionCorrection[]
	weightUnit: WeightUnit
	onStart: () => void
	editing: boolean
}) {
	const t = useTranslations('workout.corrections')
	const locale = useLocale()
	const note = correctionWindow
		? describeCorrectionWindow(correctionWindow, t, locale)
		: null
	if (!note && corrections.length === 0) return null
	return (
		<section
			aria-labelledby="session-corrections-heading"
			className="space-y-3"
		>
			<h2
				id="session-corrections-heading"
				className="type-section rule-heading flex items-center gap-2 pb-2 text-foreground"
			>
				<History className="size-4 text-ink-3" aria-hidden />
				{t('heading')}
			</h2>
			{note ? (
				<div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
					<p className="type-body-sm max-w-[68ch] text-ink-3">{note}</p>
					{correctionWindow?.correctableUntil && !editing ? (
						<Button type="button" variant="outline" size="sm" onClick={onStart}>
							<PencilLine className="size-4" aria-hidden />
							{t('correctSets')}
						</Button>
					) : null}
				</div>
			) : null}
			{corrections.length ? (
				<ol
					aria-label={t('savedCorrectionsLabel')}
					className="border-t border-rule-faint"
				>
					{[...corrections].reverse().map(correction => (
						<li key={correction.id} className="rule-row space-y-1 py-3">
							<p className="type-body-sm text-ink-3">
								{t('correctedAgo', {
									time: formatTimeAgo(correction.createdAt, locale),
								})}
							</p>
							<ul className="space-y-0.5">
								{correction.endedAt ? (
									<li className="type-body-sm text-ink-2">
										{t('endTimeCorrectionLine', {
											before: formatEndTime(
												correction.endedAt.before,
												locale,
												correction.endedAt.before,
											),
											after: formatEndTime(
												correction.endedAt.after,
												locale,
												correction.endedAt.before,
											),
										})}
									</li>
								) : null}
								{correction.changes.map(change => (
									<li
										key={`${correction.id}-${change.setLogId}`}
										className="type-body-sm text-ink-2"
									>
										{describeSetCorrection(change, weightUnit, t)}
									</li>
								))}
							</ul>
						</li>
					))}
				</ol>
			) : null}
		</section>
	)
}

// Tight padding so a value like 92.5 fits the narrow phone column.
const FIELD =
	'px-1 md:max-w-[var(--field-max)] text-center font-mono tabular-nums'
// One grid for the caption row and every set row; capped so a wide screen
// does not stretch a two-digit number across the page (§10.2).
const ROW =
	'grid max-w-[var(--cluster-max)] grid-cols-[2.5rem_repeat(3,minmax(0,1fr))_2.75rem] gap-2'

/**
 * The logged sets of one finished workout as editable rows. Only sets that
 * were logged can be corrected; a planned set never touched has nothing to
 * correct.
 */
export function SessionCorrectionEditor({
	sessionId,
	groups,
	weightUnit,
	startedAt,
	endedAt,
	onDone,
}: {
	sessionId: string
	groups: ExerciseGroup[]
	weightUnit: WeightUnit
	/** LIVE-24: the end can move earlier, back to the last set. */
	startedAt: string
	endedAt: string
	onDone: () => void
}) {
	const errorText = useApiErrorMessage()
	const t = useTranslations('workout.corrections')
	const tEnd = useTranslations('workout.endTime')
	const tBlock = useTranslations('workout.linearBlock')
	const tEx = useTranslations('catalog.exercises')
	const locale = useLocale() as Locale
	const { push } = useToast()
	const correct = useCorrectSession(sessionId)
	const logs = useMemo(
		() =>
			groups.flatMap(group =>
				[...group.performedSets].sort((a, b) => a.setNumber - b.setNumber),
			),
		[groups],
	)
	const [draft, setDraft] = useState<Record<string, CorrectionDraftSet>>(() =>
		draftFromLogs(logs, weightUnit),
	)
	const [problems, setProblems] = useState<DraftProblem[]>([])
	const [pending, setPending] = useState<{
		sets: CorrectSessionSetRequest[]
		endedAt?: string
	} | null>(null)
	const recordedEnd = useMemo(() => new Date(endedAt), [endedAt])
	const initialEnd = useMemo(() => toDateTimeLocal(recordedEnd), [recordedEnd])
	const [endValue, setEndValue] = useState(initialEnd)
	const [endProblem, setEndProblem] = useState<string | null>(null)
	// The sets as they will read: a set ticked here is stamped with the end
	// and moves with it, so only sets done during the workout hold it back.
	const earliestEnd = earliestWorkoutEnd({
		startedAt,
		completedAts: logs
			.filter(log => draft[log.id]?.isCompleted && log.isCompleted)
			.map(log => log.completedAt),
		movesWithEnd: recordedEnd,
	})
	const unit = getWeightUnitLabel(weightUnit)
	// ROUT-17: a block's working sets keep their prescribed load.
	const fixedLoadIds = useMemo(() => lpFixedLoadLogIds(groups), [groups])
	const logById = useMemo(() => new Map(logs.map(log => [log.id, log])), [logs])
	const nameByLog = useMemo(() => {
		const names = new Map<string, string>()
		for (const group of groups)
			for (const log of group.performedSets)
				names.set(log.id, exerciseLabel(group.exercise.name, tEx))
		return names
	}, [groups, tEx])

	const update = (id: string, patch: Partial<CorrectionDraftSet>) =>
		setDraft(current => ({ ...current, [id]: { ...current[id], ...patch } }))

	const review = () => {
		const { sets, problems: found } = buildCorrectionRequest(
			draft,
			logs,
			weightUnit,
			t,
			fixedLoadIds,
		)
		setProblems(found)
		let movedEnd: string | undefined
		if (endValue !== initialEnd) {
			const result = chosenEnd(endValue, earliestEnd, recordedEnd)
			if ('problem' in result) {
				setEndProblem(
					describeEndTimeProblem(
						result.problem,
						{
							earliest: earliestEnd,
							latest: recordedEnd,
							startedAt,
							finishing: false,
						},
						locale,
						tEnd,
					),
				)
				return
			}
			if (result.endedAt.getTime() !== recordedEnd.getTime())
				movedEnd = result.endedAt.toISOString()
		}
		if (found.length) return
		const changes = changedSets(sets, logs)
		if (changes.length === 0 && !movedEnd) {
			push({
				title: t('nothingToCorrectTitle'),
				description: t('nothingToCorrectDescription'),
			})
			return
		}
		setPending({ sets: changes, endedAt: movedEnd })
	}

	const save = () => {
		if (!pending) return
		correct.mutate(
			pending.endedAt
				? { sets: pending.sets, endedAt: pending.endedAt }
				: { sets: pending.sets },
			{
				onSuccess: result => {
					setPending(null)
					push({
						title: t('workoutCorrectedTitle'),
						description:
							[
								describeKeptProgression(
									result.progressionKept.map(item =>
										exerciseLabel(item.exerciseName, tEx),
									),
									t,
								),
								describeKeptLinearBlock(
									(result.linearBlockKept ?? []).map(item =>
										exerciseLabel(item.exerciseName, tEx),
									),
									t,
								),
							]
								.filter(Boolean)
								.join(' ') || t('everythingRecalculated'),
						variant: 'success',
					})
					onDone()
				},
				onError: error => {
					setPending(null)
					push({
						title: t('couldNotCorrectTitle'),
						description: errorText(error),
						variant: 'destructive',
					})
				},
			},
		)
	}

	const problemFor = (id: string) =>
		problems.find(problem => problem.setLogId === id)?.message

	return (
		<section aria-labelledby="correct-sets-heading" className="space-y-4">
			<div>
				<h2
					id="correct-sets-heading"
					className="type-section rule-heading pb-2 text-foreground"
				>
					{t('correctSetsHeading')}
				</h2>
				<p className="type-body-sm mt-2 max-w-[68ch] text-ink-3">
					{t('weightsInUnit', { unit })}
				</p>
			</div>
			{/* LIVE-24: when the workout ended, before the sets. */}
			<WorkoutEndTimeField
				id="correct-end-time"
				label={tEnd('correctionLabel')}
				note={tEnd('correctionHint', {
					earliest: formatEndTime(earliestEnd, locale, recordedEnd),
				})}
				value={endValue}
				onChange={value => {
					setEndValue(value)
					setEndProblem(null)
				}}
				earliest={earliestEnd}
				latest={recordedEnd}
				startedAt={startedAt}
				lastSet={lastSetOf(earliestEnd, startedAt)}
				problem={endProblem}
			/>
			<div className="border-y border-rule">
				{groups
					.filter(group => group.performedSets.length > 0)
					.map(group => (
						<div
							key={group.routineExerciseId}
							role="group"
							aria-labelledby={`correct-${group.routineExerciseId}`}
							className="rule-row space-y-2 py-4"
						>
							<h3
								id={`correct-${group.routineExerciseId}`}
								className="type-panel text-foreground"
							>
								{exerciseLabel(group.exercise.name, tEx)}
							</h3>
							<div
								className={`type-body-sm ${ROW} items-end text-ink-3`}
								aria-hidden
							>
								<span>{t('setCaption')}</span>
								<span>{t('weightCaption')}</span>
								<span>{t('repsCaption')}</span>
								<span>{t('rpeCaption')}</span>
								<span className="text-center">{t('doneCaption')}</span>
							</div>
							{[...group.performedSets]
								.sort((a, b) => a.setNumber - b.setNumber)
								.map(log => {
									const row = draft[log.id]
									const problem = problemFor(log.id)
									const errorId = `correct-${log.id}-error`
									const label = t('setAria', {
										exercise: exerciseLabel(group.exercise.name, tEx),
										number: log.setNumber,
									})
									const fixedLoad = fixedLoadIds.has(log.id)
									return (
										<div key={log.id} className="space-y-1">
											<div className={`${ROW} items-center`}>
												<span className="type-data text-ink-2">
													{log.setNumber}
												</span>
												{fixedLoad ? (
													// ROUT-17: the block prescribed this load; the
													// server refuses to change it, so it is shown, not
													// offered.
													<p className="type-data text-center text-foreground md:max-w-[var(--field-max)]">
														<span className="sr-only">
															{`${label}: ${tBlock('loadAria', {
																value: formatWeight(
																	log.weight,
																	weightUnit,
																	locale,
																),
															})}`}
														</span>
														{/* The unit is in the editor's intro line. */}
														<span aria-hidden>
															{log.weight
																? formatWeightAmount(
																		log.weight,
																		weightUnit,
																		locale,
																	)
																: '—'}
														</span>
													</p>
												) : (
													<Input
														type="text"
														inputMode="decimal"
														autoComplete="off"
														aria-label={`${label}: ${t('weightCaption').toLowerCase()} (${unit})`}
														aria-invalid={problem ? true : undefined}
														aria-describedby={problem ? errorId : undefined}
														value={row.weight}
														onChange={event =>
															update(log.id, {
																weight: sanitizeDecimalInput(
																	event.target.value,
																),
															})
														}
														className={FIELD}
													/>
												)}
												<Input
													type="number"
													inputMode="numeric"
													min="0"
													step="1"
													aria-label={`${label}: ${t('repsCaption').toLowerCase()}`}
													aria-invalid={problem ? true : undefined}
													aria-describedby={problem ? errorId : undefined}
													value={row.reps}
													onChange={event =>
														update(log.id, { reps: event.target.value })
													}
													className={FIELD}
												/>
												<Input
													type="text"
													inputMode="decimal"
													autoComplete="off"
													aria-label={`${label}: ${t('rpeAria')}`}
													aria-invalid={problem ? true : undefined}
													aria-describedby={problem ? errorId : undefined}
													value={row.rpe}
													onChange={event =>
														update(log.id, {
															rpe: sanitizeDecimalInput(event.target.value),
														})
													}
													className={FIELD}
												/>
												<div className="flex justify-center">
													<Checkbox
														checked={row.isCompleted}
														onCheckedChange={checked =>
															update(log.id, { isCompleted: checked === true })
														}
														aria-label={`${label}: ${t('doneCaption').toLowerCase()}`}
														className="size-5"
													/>
												</div>
											</div>
											{problem ? (
												<p
													id={errorId}
													role="alert"
													className="type-body-sm text-destructive"
												>
													{problem}
												</p>
											) : null}
										</div>
									)
								})}
						</div>
					))}
			</div>
			<div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
				<Button type="button" variant="outline" onClick={onDone}>
					{t('cancel')}
				</Button>
				<Button type="button" onClick={review}>
					{t('reviewCorrection')}
				</Button>
			</div>

			<Dialog
				open={pending !== null}
				onOpenChange={open => {
					if (!open && !correct.isPending) setPending(null)
				}}
			>
				<DialogContent className="max-h-[90vh] max-w-lg overflow-y-auto">
					<DialogHeader>
						<DialogTitle>{t('saveThisCorrectionTitle')}</DialogTitle>
						<DialogDescription>{t('effects')}</DialogDescription>
					</DialogHeader>
					<ul className="space-y-1 border-t border-rule-faint pt-3">
						{pending?.endedAt ? (
							<li className="type-body-sm text-ink-2">
								{t('endTimeCorrectionLine', {
									before: formatEndTime(recordedEnd, locale, recordedEnd),
									after: formatEndTime(pending.endedAt, locale, recordedEnd),
								})}
							</li>
						) : null}
						{(pending?.sets ?? []).map(set => {
							const log = logById.get(set.setLogId)
							if (!log) return null
							return (
								<li key={set.setLogId} className="type-body-sm text-ink-2">
									{t('setCorrectionLine', {
										exerciseName: nameByLog.get(set.setLogId) ?? '',
										setNumber: log.setNumber,
										before: describeSetValues(
											{
												weight: log.weight ?? null,
												reps: log.reps ?? null,
												rpe: log.rpe ?? null,
												isCompleted: log.isCompleted,
											},
											weightUnit,
											t,
										),
										after: describeSetValues(set, weightUnit, t),
									})}
								</li>
							)
						})}
					</ul>
					<DialogFooter>
						<Button
							type="button"
							variant="outline"
							onClick={() => setPending(null)}
							disabled={correct.isPending}
						>
							{t('keepEditing')}
						</Button>
						<Button type="button" onClick={save} disabled={correct.isPending}>
							{correct.isPending ? (
								<Loader2 className="size-4 animate-spin" aria-hidden />
							) : null}
							{t('saveCorrection')}
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>
		</section>
	)
}
