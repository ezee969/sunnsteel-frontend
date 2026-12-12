'use client'

import {
	isSetKind,
	MATCH_MINI_SETS_MAX,
	repsDone,
	SET_KINDS,
	type SetKind,
	type WeightUnit,
} from '@sunsteel/contracts'
import {
	Check,
	ChevronDown,
	Plus,
	Trash2,
	TriangleAlert,
	WifiOff,
	X,
} from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'
import { useRef } from 'react'

import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuRadioGroup,
	DropdownMenuRadioItem,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Input } from '@/components/ui/input'
import { useCompactWorkout } from '@/hooks/use-compact-workout'
import { type SetValues, useSetLogForm } from '@/hooks/use-set-log-form'
import type { Locale } from '@/i18n/config'
import type { PreviousSetPerformance } from '@/lib/api/types/workout.type'
import { sanitizeDecimalInput } from '@/lib/utils/decimal-input'
import {
	formatPreviousPerformance,
	isSetPerformanceImproved,
} from '@/lib/utils/previous-performance.utils'
import { saveStateLabel } from '@/lib/utils/save-status-store'
import {
	formatWeight,
	formatWeightAmount,
	formatWeightInput,
	getWeightUnitLabel,
	parseWeightInput,
} from '@/lib/utils/weight-unit'
import type { LogRowProps } from '@/lib/utils/workout-session.types'

interface SetLogInputProps extends LogRowProps {
	/** LIVE-22: names every field after its set and exercise. */
	exerciseName: string
	plannedReps?: number | null
	plannedMinReps?: number | null
	plannedMaxReps?: number | null
	plannedWeight?: number | null
	rpe?: number
	previousPerformance?: PreviousSetPerformance
	weightUnit: WeightUnit
	/** LIVE-15: a set logged beyond the prescription. */
	isExtra?: boolean
	/** LIVE-15: the set above in this workout, offered as a one-tap fill. */
	setAbove?: SetValues & { setNumber: number }
	/** LIVE-15: present only on the last added set, the one that can go. */
	onRemove?: () => void
	/** LIVE-12: what the set is for in this workout. */
	kind?: SetKind
	/**
	 * ROUT-17: a working set of an 8-week block. Its load is the step's and
	 * cannot be typed, its target is the step's RIR (or the recovery step's
	 * reps), and the member logs only reps: no RPE, no kind, no fills.
	 */
	linearBlock?: { loadKg: number; target: string | null }
	/**
	 * LIVE-22 (§27.3): where the set stands. Only the current set is a well
	 * with bounded fields; a done set reads as data and an upcoming one as a
	 * quiet ruled row. Both stay editable: a tap gives the field its edge.
	 */
	state?: SetRowState
	/** LIVE-22: the exercise's line already states this target, so the row need not. */
	showRepsTarget?: boolean
	showWeightTarget?: boolean
	showRir?: boolean
	/** LIVE-22: the prescription's weight, kg, shown as a suggestion until edited or ticked. */
	suggestedWeight?: number | null
	/**
	 * LIVE-26: on a match set, its target -- the target set's logged reps,
	 * null until that set has some -- and that set's number.
	 */
	match?: { target: number | null; targetSetNumber: number | null }
	/** LIVE-26: a match set's mini-sets as saved. */
	matchReps?: number[]
	/** LIVE-26: whether this set may be made a match set here. */
	matchAllowed?: boolean
	/**
	 * LIVE-27: remove this prescribed set for good -- today and from the plan.
	 * Present only on a set that is not done and may go.
	 */
	onRemoveForGood?: () => void
}

export type SetRowState = 'current' | 'done' | 'upcoming'

/** A LIVE-15 fill control: repeated on every row, so it is never primary. */
const FILL_CLASS = 'type-body-sm h-11 px-2 text-ink-2 md:h-8'

/**
 * A numeric field keeps its own size classes so the 16px-below-`md` rule
 * survives: that is an iOS zoom-on-focus mitigation (TD-29), not a type choice,
 * so `font-mono` sets only the family and never the size.
 *
 * a11y review 1: 44px tall below `md`, where this row is touched mid-workout.
 * Final review 5 / v1.0 §10.2: capped at `--field-max` above it, so a two-digit
 * number is never stretched across a third of the screen at 1440.
 *
 * TD-35: below `sm` the field drops its side padding — it has no border and
 * centres its value — which is what lets a five-character weight ("102.5") fit
 * the weight column at 320.
 */
const FIELD_CLASS =
	'h-11 md:h-9 md:max-w-[var(--field-max)] rounded-none border px-0 sm:px-1 text-center font-mono font-normal tabular-nums shadow-none focus-visible:ring-2 focus-visible:ring-ring/40 ' +
	// LIVE-22: no spin buttons -- a desktop browser reserves their width inside
	// the field even unhovered, which clipped a value at the narrowest widths.
	'[appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none ' +
	// A11Y-02 / LIVE-18 (§22): gym mode's taller fields and larger digits.
	'large-controls:h-14 large-controls:text-xl large-controls:placeholder:text-base'

// v1.1 §26.5: a bounded cell on the row's well -- `--surface` with a faint
// edge -- so a typed value reads as entered and the target under it as
// read-only (§11.7, §11.12). Under higher contrast the edge is a full rule.
const FIELD_BOUNDED_CLASS =
	'border-rule-faint bg-surface contrast-more:border-rule'

// LIVE-22 (§27.3): a done or upcoming set reads as data; focusing a field
// gives it the bounded cell back, so it is still edited in place.
const FIELD_QUIET_CLASS =
	'border-transparent bg-transparent focus-visible:border-rule-faint focus-visible:bg-surface'

/**
 * LIVE-22 (§27.3): the column names, once above an exercise's sets, so a row
 * no longer captions each field. Hidden from assistive technology: every
 * field already carries its full name. The columns repeat the row's own
 * widths so the names sit over their fields.
 */
export const SetColumnsHeader = ({
	weightUnit,
	linearBlock,
}: {
	weightUnit: WeightUnit
	linearBlock: boolean
}) => {
	const t = useTranslations('workout.setLogInput')
	const cell = 'border-l border-transparent pl-1 text-center'
	return (
		<div
			aria-hidden
			className="type-body-sm flex items-end justify-between gap-1 border-l-[3px] border-transparent pb-1 pl-2 pr-1 text-ink-3 sm:pr-2.5 sm:gap-2 md:justify-start"
		>
			<div className="min-w-9 shrink-0 sm:min-w-[46px] md:w-16">
				{t('columnSet')}
			</div>
			<div
				className={`min-w-0 flex-1 sm:min-w-[62px] md:max-w-[var(--field-max)] ${cell}`}
			>
				{t('repsPlaceholder')}
			</div>
			<div
				className={`min-w-0 flex-[1.4] sm:min-w-[72px] sm:flex-1 md:max-w-[var(--field-max)] ${cell}`}
			>
				{getWeightUnitLabel(weightUnit)}
			</div>
			{linearBlock ? null : (
				<div
					className={`min-w-0 flex-1 sm:min-w-[48px] md:max-w-[var(--field-max)] ${cell}`}
				>
					{t('rpePlaceholder')}
				</div>
			)}
			<div className="w-7 shrink-0 border-l border-transparent pl-2 md:ml-auto large-controls:w-10" />
		</div>
	)
}

/**
 * LIVE-22 (§27.3): below `sm` a row shows only its number under the "Set"
 * column header, which already says what it is; the whole label stays for
 * screen readers and returns from `sm`.
 */
const SetNumberLabel = ({
	label,
	number,
}: {
	label: string
	number: number
}) => (
	<>
		<span aria-hidden className="sm:hidden">
			{number}
		</span>
		<span className="max-sm:sr-only">{label}</span>
	</>
)

/**
 * LIVE-22 (§27.3): an empty field on a row that is not the current one says
 * nothing the column header has not -- a dash, so a narrow field never clips
 * its word.
 */
const QUIET_PLACEHOLDER = '–'

const FIELD_INVALID_CLASS = 'text-destructive ring-2 ring-destructive/50'

/**
 * Reusable component for logging workout set data with auto-save functionality
 */
export const SetLogInput = ({
	sessionId,
	routineExerciseId,
	exerciseId,
	setNumber,
	reps,
	weight,
	isCompleted,
	plannedReps,
	plannedMinReps,
	plannedMaxReps,
	plannedWeight,
	plannedRir,
	rpe,
	previousPerformance,
	weightUnit,
	isExtra,
	setAbove,
	onRemove,
	kind = 'WORKING',
	linearBlock,
	exerciseName,
	state = 'current',
	showRepsTarget = true,
	showWeightTarget = true,
	showRir = true,
	suggestedWeight,
	match,
	matchReps,
	matchAllowed = false,
	onRemoveForGood,
	onSave,
	onSetCompleted,
}: SetLogInputProps) => {
	const isMatch = kind === 'MATCH'
	const locale = useLocale() as Locale
	const t = useTranslations('workout.setLogInput')
	const tKinds = useTranslations('workout.setKinds')
	const tBlock = useTranslations('workout.linearBlock')
	const {
		repsState,
		weightState,
		rpeState,
		isCompletedState,
		saveState,
		setReps,
		setWeight,
		setRpe,
		handleCompletionToggle,
		fill,
		changeKind,
		retrySave,
		matchRepsState,
		setMiniSet,
		addMiniSet,
		removeMiniSet,
		isValid,
		validationError,
		validationField,
		completionField,
	} = useSetLogForm({
		sessionId,
		routineExerciseId,
		exerciseId,
		setNumber,
		initialReps: reps,
		initialWeight: weight,
		initialRpe: rpe,
		initialIsCompleted: isCompleted,
		onSave,
		onSetCompleted,
		weightUnit,
		fixedWeightKg: linearBlock?.loadKg,
		suggestedWeightKg: suggestedWeight,
		isMatch,
		initialMatchReps: matchReps,
	})
	// LIVE-26: how far the match set has come against its target.
	const matchTarget = isMatch ? (match?.target ?? null) : null
	const miniSets = matchRepsState
		.map(value => Number(value))
		.filter(value => value > 0)
	const matchDone = repsDone({
		reps: Number(repsState) || 0,
		matchReps: miniSets,
	})
	const showMiniSets =
		matchTarget !== null &&
		(matchRepsState.length > 0 ||
			(isCompletedState && (Number(repsState) || 0) < matchTarget))

	const tSaveStatus = useTranslations('core.saveStatus')
	const tPrev = useTranslations('workout.previousPerformance')
	const statusText = saveStateLabel(saveState, tSaveStatus)
	// LIVE-18/UX-21: under larger controls, and always on a phone, the row
	// keeps only its fields and its tick; the fills and Remove move into the
	// set's own menu.
	const grouped = useCompactWorkout()
	// a11y review 7: the invalid field and its message are linked, so a screen
	// reader user editing one of several repeated rows hears which one failed.
	const errorId = `set-${routineExerciseId}-${setNumber}-error`
	// LIVE-21: a refused tick focuses the field it needs. `Input` takes no ref
	// (React 18), so each field is found by its id.
	const repsId = `set-${routineExerciseId}-${setNumber}-reps`
	const weightId = `set-${routineExerciseId}-${setNumber}-weight`
	const rpeId = `set-${routineExerciseId}-${setNumber}-rpe`
	const repsTargetId = `${repsId}-target`
	const weightTargetId = `${weightId}-target`
	// LIVE-22: a field is described by its target, and by its error while it
	// has one, so a screen reader hears both.
	const describedBy = (targetId: string | null, invalid: boolean) =>
		[targetId, invalid ? errorId : null].filter(Boolean).join(' ') || undefined
	const focusField = (id: string) => document.getElementById(id)?.focus()
	// LIVE-21's refused tick points at the field it needs. LIVE-22: inputs are
	// never disabled while saving, because disabling a focused field blurs it
	// and closes a phone's keyboard in the middle of an entry.
	const tick = (viaKeyboard: boolean) => {
		const missing = handleCompletionToggle(true, viaKeyboard)
		if (missing) focusField(missing === 'reps' ? repsId : weightId)
	}
	// The checkbox toggles on a click; a Space press reaches it as one, so the
	// key is remembered for the click that follows.
	const keyTick = useRef(false)
	// LIVE-22: Enter moves on to the next field, and on the last one ticks the
	// set, so a keyboard logs a set without reaching for the box.
	const onEnter =
		(next: string | null) => (event: React.KeyboardEvent<HTMLInputElement>) => {
			if (event.key !== 'Enter' || event.nativeEvent.isComposing) return
			event.preventDefault()
			if (next) focusField(next)
			else if (!isCompletedState) tick(true)
		}
	const repsInvalid =
		completionField === 'reps' || (!isValid && validationField === 'reps')
	const weightInvalid =
		completionField === 'weight' || (!isValid && validationField === 'weight')
	const fieldMessage = completionField
		? completionField === 'reps'
			? t('completeNeedsReps')
			: t('completeNeedsWeight')
		: !isValid
			? validationError
			: undefined
	const rpeInvalid = !isValid && validationField === 'rpe'
	// TD-28: the save state is drawn on the completion checkbox instead of in
	// its own column -- after the RPE input there is no width left for one. A
	// Tailwind ring is a box-shadow, so it costs no layout space. The focus
	// ring still wins while focused, because that rule is variant-scoped.
	//
	// These are genuine system states rather than earned marks, which is what
	// `success` and `warning` are for. Completion is `--success` too (§4.3
	// rule 2); gold is reserved for the improvement line below.
	// §11.7: a save that failed is a warning, as its toast is (ui-pass lote 12);
	// the line under the row says which of the three warnings it is.
	const saveRingClass =
		saveState === 'saving' ||
		saveState === 'pending' ||
		saveState === 'waiting' ||
		saveState === 'error'
			? 'ring-2 ring-warning-strong'
			: saveState === 'saved'
				? 'ring-2 ring-success'
				: ''

	const plannedRepsText =
		plannedMinReps && plannedMaxReps
			? `${plannedMinReps}-${plannedMaxReps}`
			: (plannedReps ?? '—')
	const hasImproved = previousPerformance
		? isSetPerformanceImproved(
				{
					reps: Number(repsState) || 0,
					weight: parseWeightInput(weightState, weightUnit),
				},
				previousPerformance,
			)
		: false

	// LIVE-15: a fill is offered only on a set not yet done, and only when it
	// would change what the fields hold.
	const holds = (values: SetValues) =>
		(values.reps > 0 ? String(values.reps) : '') === repsState &&
		formatWeightInput(values.weight ?? undefined, weightUnit) === weightState &&
		(values.rpe != null ? String(values.rpe) : '') === rpeState
	// ROUT-17: a block's working set has its load fixed and reps of its own,
	// so neither fill has anything to offer it.
	const canFillAbove =
		!linearBlock &&
		!isCompletedState &&
		setAbove !== undefined &&
		(setAbove.reps > 0 || (setAbove.weight ?? 0) > 0) &&
		!holds(setAbove)
	const canFillPrevious =
		!linearBlock &&
		!isCompletedState &&
		previousPerformance !== undefined &&
		!holds(previousPerformance)
	const previousText = previousPerformance
		? formatPreviousPerformance(previousPerformance, weightUnit, tPrev, locale)
		: ''
	const isCurrent = state === 'current'
	const fieldTone = isCurrent ? FIELD_BOUNDED_CLASS : FIELD_QUIET_CLASS
	// LIVE-22 (§27.3): the current set is the one well; a done set keeps the
	// completion rule; an upcoming one keeps only the transparent rule that
	// holds the left axis. Rows are ruled from each other, never boxed, and
	// only along the top: a rule colour for every side painted over the mark
	// (ui-pass lote 12).
	const rowTone = isCurrent
		? `bg-surface-sunk ${isCompletedState ? 'mark-success' : 'mark-current'}`
		: isCompletedState
			? 'mark-success'
			: ''

	return (
		// The second of the three things v0.1 keeps boxed (§11.5): a dense grid of
		// editable numeric fields needs edges to stay parseable. It is a `sunk`
		// well — square, no resting border, separated from the ground by tone.
		<div
			data-testid="set-log-container"
			data-state={state}
			className={`mark border-t border-t-rule-faint py-2 pl-2 pr-1 transition-colors sm:pr-2.5 duration-[var(--motion-base)] ease-standard ${rowTone}`}
		>
			{/* TD-35: the fixed column minimums (46 + 62 + 72 + 48px) plus the
			    checkbox column needed 273px, and at 320 this row has 228. Below `sm`
			    the three field columns drop their minimums and size to their
			    captions instead, and the weight column takes the larger share
			    because it carries the longest value. The gap and the checkbox
			    column's padding stay: together they keep the checkbox's 44px hit
			    area clear of the RPE field. From `sm` nothing changes. */}
			<div className="flex items-stretch justify-between gap-1 sm:gap-2 md:justify-start">
				{/* Set number & RIR */}
				<div className="flex min-w-9 shrink-0 flex-col justify-center gap-0.5 sm:min-w-[46px] md:w-16">
					{/* LIVE-12: the set number opens the kind menu. A warm-up never
					    counts as work; only working and optional sets progress.
					    ROUT-17: a block's working set keeps its kind and has no
					    fills, so its number is a plain label. */}
					{linearBlock ? (
						<span
							className={`type-body-sm flex min-h-11 items-center md:min-h-0 large-controls:min-h-12 ${
								isCompletedState
									? 'text-success'
									: isCurrent
										? 'text-foreground'
										: 'text-ink-3'
							}`}
						>
							<SetNumberLabel
								label={t('setLabel', { number: setNumber })}
								number={setNumber}
							/>
						</span>
					) : (
						<DropdownMenu>
							<DropdownMenuTrigger asChild>
								<button
									type="button"
									aria-label={
										grouped || !isCurrent
											? t('setKindMenuMoreAria', {
													number: setNumber,
													kind: tKinds(kind),
												})
											: t('setKindMenuChangeAria', {
													number: setNumber,
													kind: tKinds(kind),
												})
									}
									className={`type-body-sm -mx-1 flex min-h-11 items-center gap-0.5 rounded-sm px-1 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40 md:min-h-0 large-controls:min-h-12 ${
										isCompletedState
											? 'text-success'
											: isCurrent
												? 'text-foreground'
												: 'text-ink-3'
									}`}
								>
									<SetNumberLabel
										label={t('setLabel', { number: setNumber })}
										number={setNumber}
									/>
									<ChevronDown className="h-3 w-3" aria-hidden />
								</button>
							</DropdownMenuTrigger>
							<DropdownMenuContent align="start">
								<DropdownMenuLabel>{t('setKindHeading')}</DropdownMenuLabel>
								<DropdownMenuRadioGroup
									value={kind}
									onValueChange={value => {
										if (isSetKind(value) && value !== kind) changeKind(value)
									}}
								>
									{SET_KINDS.filter(
										option => option !== 'MATCH' || isMatch || matchAllowed,
									).map(option => (
										<DropdownMenuRadioItem key={option} value={option}>
											{tKinds(option)}
										</DropdownMenuRadioItem>
									))}
								</DropdownMenuRadioGroup>
								{onRemoveForGood ? (
									<>
										<DropdownMenuSeparator />
										<DropdownMenuItem
											variant="destructive"
											onSelect={onRemoveForGood}
										>
											<Trash2 className="h-4 w-4" aria-hidden />
											{t('removeSetForGood')}
										</DropdownMenuItem>
									</>
								) : null}
								{/* LIVE-22: off the current set, the fills and Remove live
								    here at every width. */}
								{(grouped || !isCurrent) &&
								((canFillAbove && setAbove) ||
									(canFillPrevious && previousPerformance) ||
									onRemove) ? (
									<>
										<DropdownMenuSeparator />
										{canFillAbove && setAbove ? (
											<DropdownMenuItem onSelect={() => fill(setAbove)}>
												{t('sameAsSet', { number: setAbove.setNumber })}
											</DropdownMenuItem>
										) : null}
										{canFillPrevious && previousPerformance ? (
											<DropdownMenuItem
												onSelect={() => fill(previousPerformance)}
											>
												{t('useLastTimeWithValue', { value: previousText })}
											</DropdownMenuItem>
										) : null}
										{onRemove ? (
											<DropdownMenuItem
												variant="destructive"
												onSelect={onRemove}
											>
												<X className="h-4 w-4" aria-hidden />
												{t('removeSetAria', { number: setNumber })}
											</DropdownMenuItem>
										) : null}
									</>
								) : null}
							</DropdownMenuContent>
						</DropdownMenu>
					)}
					{linearBlock ? null : kind !== 'WORKING' ? (
						<span className="type-body-sm leading-none text-ink-3">
							{tKinds(kind)}
						</span>
					) : isExtra ? (
						<span className="type-body-sm leading-none text-ink-3">
							{t('extra')}
						</span>
					) : showRir && plannedRir !== undefined && plannedRir !== null ? (
						<span className="type-data leading-none text-ink-3">
							{t('rir', { value: plannedRir })}
						</span>
					) : null}
				</div>

				{/* Reps */}
				<div className="flex min-w-0 flex-1 flex-col items-center gap-0.5 border-l border-transparent pl-1 sm:min-w-[62px] md:max-w-[var(--field-max)]">
					<Input
						id={repsId}
						type="number"
						inputMode="numeric"
						enterKeyHint={linearBlock ? 'done' : 'next'}
						aria-label={t('repsAria', {
							number: setNumber,
							exercise: exerciseName,
						})}
						placeholder={isCurrent ? t('repsPlaceholder') : QUIET_PLACEHOLDER}
						aria-invalid={repsInvalid || undefined}
						aria-describedby={describedBy(
							linearBlock || isExtra || isMatch || showRepsTarget
								? repsTargetId
								: null,
							repsInvalid,
						)}
						value={repsState}
						onChange={e => setReps(e.target.value)}
						onKeyDown={onEnter(linearBlock ? null : weightId)}
						className={`${FIELD_CLASS} ${fieldTone} ${
							repsInvalid ? FIELD_INVALID_CLASS : ''
						}`}
					/>
					{/* LIVE-22 (§27.3): a target the exercise's line already states is
					not repeated on the row; a different one, a block's step and an
					extra set's "no target" still are. */}
					{linearBlock || isExtra || isMatch || showRepsTarget ? (
						<span
							id={repsTargetId}
							className="type-body-sm text-center text-ink-3"
						>
							{linearBlock
								? (linearBlock.target ?? t('noTarget'))
								: isMatch
									? matchTarget !== null
										? t('matchTarget', { value: matchTarget })
										: t('matchTargetWaiting', {
												number: match?.targetSetNumber ?? setNumber - 1,
											})
									: isExtra
										? t('noTarget')
										: plannedMinReps && plannedMaxReps
											? t('targetRange', {
													min: plannedMinReps,
													max: plannedMaxReps,
												})
											: t('targetReps', { value: plannedRepsText })}
						</span>
					) : null}
				</div>

				{/* Weight */}
				<div className="flex min-w-0 flex-[1.4] flex-col items-center gap-0.5 border-l border-transparent pl-1 sm:min-w-[72px] sm:flex-1 md:max-w-[var(--field-max)]">
					{linearBlock ? (
						// ROUT-17: the step's load, read-only. It sits where the field
						// would, at the field's height and digit size, without the
						// field's well, so it reads as set rather than typed; the unit
						// goes in the caption so a five-digit load fits at 320.
						<>
							<p className="flex h-11 w-full items-center justify-center font-mono tabular-nums text-foreground md:h-9 large-controls:h-14 large-controls:text-xl">
								<span className="sr-only">
									{tBlock('loadAria', {
										value: formatWeight(linearBlock.loadKg, weightUnit, locale),
									})}
								</span>
								<span aria-hidden>
									{formatWeightAmount(linearBlock.loadKg, weightUnit, locale)}
								</span>
							</p>
							<span className="type-body-sm text-center text-ink-3">
								{tBlock('loadCaption', {
									unit: getWeightUnitLabel(weightUnit),
								})}
							</span>
						</>
					) : (
						<>
							<Input
								id={weightId}
								// Text, not number: iOS keeps a comma region's "2,5" only
								// in a text field, and the sanitizer reads it as 2.5.
								type="text"
								inputMode="decimal"
								autoComplete="off"
								enterKeyHint="next"
								aria-label={
									weightUnit === 'LB'
										? t('weightLbAria', {
												number: setNumber,
												exercise: exerciseName,
											})
										: t('weightKgAria', {
												number: setNumber,
												exercise: exerciseName,
											})
								}
								placeholder={
									// LIVE-22 (§27.3): the prescription's weight, as a suggestion.
									suggestedWeight != null && suggestedWeight > 0
										? formatWeightInput(suggestedWeight, weightUnit)
										: isCurrent
											? t('weightPlaceholder')
											: QUIET_PLACEHOLDER
								}
								aria-invalid={weightInvalid || undefined}
								aria-describedby={describedBy(
									!isMatch && (isExtra || showWeightTarget)
										? weightTargetId
										: null,
									weightInvalid,
								)}
								value={weightState}
								onChange={e => setWeight(sanitizeDecimalInput(e.target.value))}
								onKeyDown={onEnter(rpeId)}
								className={`${FIELD_CLASS} ${fieldTone} ${
									weightInvalid ? FIELD_INVALID_CLASS : ''
								}`}
							/>
							{!isMatch && (isExtra || showWeightTarget) ? (
								<span
									id={weightTargetId}
									className="type-body-sm text-center text-ink-3"
								>
									{isExtra
										? t('noTarget')
										: t('targetWeight', {
												value: formatWeight(plannedWeight, weightUnit, locale),
											})}
								</span>
							) : null}
						</>
					)}
				</div>

				{/* RPE (LIVE-04). Optional: the set log and the history view have
				    always carried RPE, but nothing could enter it, so the history
				    column was permanently empty. ROUT-17: a block's working set
				    logs reps only; its effort is the step's RIR target. */}
				{linearBlock ? null : (
					<div className="flex min-w-0 flex-1 flex-col items-center gap-0.5 border-l border-transparent pl-1 sm:min-w-[48px] md:max-w-[var(--field-max)]">
						<Input
							id={rpeId}
							type="text"
							inputMode="decimal"
							autoComplete="off"
							enterKeyHint="done"
							aria-label={t('rpeAria', {
								number: setNumber,
								exercise: exerciseName,
							})}
							placeholder={isCurrent ? t('rpePlaceholder') : QUIET_PLACEHOLDER}
							aria-invalid={rpeInvalid || undefined}
							aria-describedby={describedBy(null, rpeInvalid)}
							value={rpeState}
							onChange={e => setRpe(sanitizeDecimalInput(e.target.value))}
							onKeyDown={onEnter(null)}
							className={`${FIELD_CLASS} ${fieldTone} ${
								rpeInvalid ? FIELD_INVALID_CLASS : ''
							}`}
						/>
					</div>
				)}

				{/* Completion checkbox, doubling as the save-state indicator */}
				<div className="flex shrink-0 items-center border-l border-transparent pl-2 md:ml-auto">
					{/* Colour alone must not carry this, so the same state is announced
					    to screen readers. The visible error footer below is unaffected. */}
					<span className="sr-only" role="status" aria-live="polite">
						{statusText}
					</span>
					<Checkbox
						checked={isCompletedState}
						onKeyDown={event => {
							if (event.key === ' ') keyTick.current = true
						}}
						onCheckedChange={(checked: boolean | 'indeterminate') => {
							const viaKeyboard = keyTick.current
							keyTick.current = false
							// Focus inside the tap, so a phone opens its keypad.
							if (checked === true) tick(viaKeyboard)
							else handleCompletionToggle(false)
						}}
						aria-label={t('completeAria', {
							number: setNumber,
							exercise: exerciseName,
						})}
						// Checked colour comes from the primitive (`--success-strong`,
						// v1.0 §4.3 rule 2). This call site only sizes the box and draws
						// the save-state ring; it must not re-specify the fill.
						// LIVE-22: the current set's tick is the larger target. The tap area
						// is inset from inside the 1px border, so 13px each way gives the
						// 20px box 44px and the current 24px box 48px (ui-pass lote 2;
						// -inset-3 left the 20px box 42px).
						className={`relative ${isCurrent ? 'size-6' : 'size-5'} after:absolute after:-inset-3.25 after:content-[''] large-controls:size-8 ${saveRingClass}`}
					/>
				</div>
			</div>

			{/* LIVE-26 (§27.3 amendment): a match set short of its target takes
			    mini-sets a few breaths apart, one field at a time, under its
			    row. There is no countdown: a few breaths is not a timer. */}
			{showMiniSets && matchTarget !== null ? (
				<div className="mt-2 border-t border-rule-faint pt-1.5">
					<div className="type-body-sm flex items-center justify-between gap-2">
						<span
							className={
								matchDone >= matchTarget
									? 'flex items-center gap-1 text-success'
									: 'text-ink-3'
							}
						>
							{matchDone >= matchTarget ? (
								<>
									<Check className="size-4 shrink-0" aria-hidden />
									{t('matchDone')}
								</>
							) : isCurrent ? (
								t('matchPause')
							) : (
								t('matchShort', {
									missing: matchTarget - matchDone,
									target: matchTarget,
								})
							)}
						</span>
						<span className="type-data text-ink-2" aria-live="polite">
							{t('matchProgress', { done: matchDone, target: matchTarget })}
						</span>
					</div>
					<div className="mt-1 flex flex-wrap items-center gap-1">
						{matchRepsState.map((value, index) => (
							<div key={index} className="flex items-center gap-1">
								<span aria-hidden className="type-data text-ink-3">
									+
								</span>
								<Input
									id={`${repsId}-mini-${index}`}
									type="number"
									inputMode="numeric"
									enterKeyHint="done"
									aria-label={t('miniSetAria', {
										index: index + 1,
										number: setNumber,
										exercise: exerciseName,
									})}
									placeholder={QUIET_PLACEHOLDER}
									value={value}
									onChange={e => setMiniSet(index, e.target.value)}
									className={`${FIELD_CLASS} ${FIELD_BOUNDED_CLASS} w-14 md:w-14`}
								/>
								{index === matchRepsState.length - 1 ? (
									<Button
										type="button"
										variant="ghost"
										size="sm"
										className={FILL_CLASS}
										aria-label={t('removeMiniSetAria', {
											index: index + 1,
											number: setNumber,
										})}
										onClick={() => removeMiniSet(index)}
									>
										<X className="h-4 w-4" aria-hidden />
									</Button>
								) : null}
							</div>
						))}
						{matchRepsState.length < MATCH_MINI_SETS_MAX &&
						matchDone < matchTarget ? (
							<Button
								type="button"
								variant="ghost"
								size="sm"
								className={FILL_CLASS}
								aria-label={t('addMiniSetAria', {
									number: setNumber,
									exercise: exerciseName,
								})}
								onClick={() => {
									addMiniSet()
									// The new field takes the focus, so the reps go straight in.
									requestAnimationFrame(() =>
										focusField(`${repsId}-mini-${matchRepsState.length}`),
									)
								}}
							>
								<Plus className="h-4 w-4" aria-hidden />
								{t('addMiniSet')}
							</Button>
						) : null}
					</div>
				</div>
			) : null}

			{/* LIVE-22 (§27.3): "Last time" belongs to the set being done. */}
			{previousPerformance && isCurrent ? (
				<div
					className={`type-body-sm mt-2 flex items-center justify-between border-t border-rule-faint pt-1.5 ${
						hasImproved ? 'text-honour' : 'text-ink-3'
					}`}
				>
					<span>{t('lastTime')}</span>
					<span className="type-data flex items-center gap-2">
						{previousText}
						{/* An improvement is earned, so it is one of the few places
						    gold belongs. */}
						{hasImproved ? (
							<span className="type-body-sm text-honour">
								{t('improvement')}
							</span>
						) : null}
					</span>
				</div>
			) : null}

			{!grouped &&
			isCurrent &&
			(canFillAbove || canFillPrevious || onRemove) ? (
				<div className="mt-1 flex flex-wrap items-center gap-x-1">
					{/* LIVE-22: the fills sit under the set being done; every
					    other row keeps them in its Set N menu. */}
					{canFillAbove && setAbove ? (
						<Button
							type="button"
							variant="ghost"
							size="sm"
							className={FILL_CLASS}
							onClick={() => fill(setAbove)}
						>
							{t('sameAsSet', { number: setAbove.setNumber })}
						</Button>
					) : null}
					{canFillPrevious && previousPerformance ? (
						<Button
							type="button"
							variant="ghost"
							size="sm"
							className={FILL_CLASS}
							aria-label={t('useLastTimeWithValue', { value: previousText })}
							onClick={() => fill(previousPerformance)}
						>
							{t('useLastTime')}
						</Button>
					) : null}
					{onRemove ? (
						<Button
							type="button"
							variant="ghost"
							size="sm"
							className={`${FILL_CLASS} ml-auto`}
							aria-label={t('removeSetAria', { number: setNumber })}
							onClick={onRemove}
						>
							<X className="h-4 w-4" aria-hidden />
							{t('remove')}
						</Button>
					) : null}
				</div>
			) : null}

			{/* Validation error, or the field a tick needs (LIVE-21) */}
			{fieldMessage && (
				<div
					id={errorId}
					role="alert"
					className="type-body-sm mt-2 text-center text-destructive"
				>
					{fieldMessage}
				</div>
			)}

			{/* TRUST-03: offline, the set waits in this page for the connection. */}
			{saveState === 'waiting' && (
				<p
					className="type-body-sm mt-2 flex items-center justify-center gap-2 text-ink-2"
					role="status"
				>
					<WifiOff
						className="size-4 shrink-0 text-warning-strong"
						aria-hidden
					/>
					<span>{t('waitingSaving')}</span>
				</p>
			)}

			{/* A save that failed (silent unless it did), with Try again. It is a
			    warning, as its toast is: crimson stays for destroying data
			    (§4.3 rule 5, §28.8; ui-pass lote 12). */}
			{saveState === 'error' && (
				<div
					className="type-body-sm mt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-ink-2"
					role="alert"
				>
					<span className="flex items-center gap-2">
						<TriangleAlert
							className="size-4 shrink-0 text-warning-strong"
							aria-hidden
						/>
						<span>{t('errorSaving')}</span>
					</span>
					<Button
						type="button"
						variant="link"
						className="type-body-sm h-11 p-0 md:h-auto"
						aria-label={t('retrySaveLabel', { set: setNumber })}
						onClick={retrySave}
					>
						{t('retrySave')}
					</Button>
				</div>
			)}
		</div>
	)
}
