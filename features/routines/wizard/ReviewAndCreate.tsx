'use client'

import { CheckCircle, Loader2, Save } from 'lucide-react'
import { useTranslations } from 'next-intl'

import { InlineError } from '@/components/layout/inline-error'
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from '@/components/ui/accordion'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useApiErrorMessage } from '@/hooks/use-api-error-message'
import { useWeightUnit } from '@/hooks/use-weight-unit'
import { useExercises } from '@/lib/api/hooks'
import { useTrainingLocations } from '@/lib/api/hooks/useTrainingLocations'
import { weekdayName } from '@/lib/utils/date'

import { LinearBlockWeeks } from './components/LinearBlockWeeks'
import { RoutineDayCard } from './components/RoutineDayCard'
import { RoutineQualitySummary } from './components/RoutineQualitySummary'
import { RoutineSummaryStats } from './components/RoutineSummaryStats'
import { useRoutineExercisesLookup } from './hooks/useRoutineExercisesLookup'
import { useRoutineQualitySummary } from './hooks/useRoutineQualitySummary'
import { useRoutineSubmission } from './hooks/useRoutineSubmission'
import { useRoutineSummaryStats } from './hooks/useRoutineSummaryStats'
import type { RoutineWizardData } from './types'
import { wizardDayTitle } from './utils/schedule'

interface ReviewAndCreateProps {
	data: RoutineWizardData
	routineId?: string
	isEditing?: boolean
	onComplete: () => void
	/** ROUT-20: lets the review set every 8-week block to one week. */
	onUpdate?: (updates: Partial<RoutineWizardData>) => void
}

/**
 * Render a review-and-submit UI for creating or updating a workout routine.
 *
 * Displays a multi-section review of the routine details, training schedule,
 * workout days and summary statistics, plus the create or update action.
 *
 * @param data - RoutineWizardData containing the routine details to review
 * @param routineId - Optional ID of an existing routine being edited
 * @param isEditing - When true, the component renders in edit mode (changes labels and icons accordingly)
 * @param onComplete - Callback invoked after the submission process completes
 * @returns The rendered JSX element for the review-and-create workflow
 */
export function ReviewAndCreate({
	data,
	routineId,
	isEditing = false,
	onComplete,
	onUpdate,
}: ReviewAndCreateProps) {
	const {
		data: exercises,
		isLoading: isLoadingExercises,
		isError: exercisesFailed,
	} = useExercises()
	const {
		data: locations,
		isLoading: isLoadingLocations,
		isError: locationsFailed,
	} = useTrainingLocations()
	const weightUnit = useWeightUnit()
	const exerciseMap = useRoutineExercisesLookup(exercises)
	const t = useTranslations('routines.review')
	const tDate = useTranslations('routines.date')

	const errorText = useApiErrorMessage()
	const { submit, isLoading, error } = useRoutineSubmission({
		data,
		routineId,
		isEditing,
		onComplete,
	})
	const totals = useRoutineSummaryStats(data)
	const quality = useRoutineQualitySummary(data, exerciseMap, locations)
	const qualityStatus = exercises
		? 'ready'
		: isLoadingExercises
			? 'loading'
			: exercisesFailed
				? 'error'
				: 'loading'

	return (
		<div className="space-y-6">
			<Accordion
				type="single"
				collapsible
				defaultValue="item-1"
				className="w-full"
			>
				<AccordionItem value="item-1">
					<AccordionTrigger>
						<span className="flex items-center gap-2 text-base">
							<CheckCircle className="h-5 w-5 text-success" aria-hidden />
							{t('basicInformation')}
						</span>
					</AccordionTrigger>
					<AccordionContent className="space-y-3 pl-1">
						<div>
							<p className="text-sm font-medium text-ink-3">{t('name')}</p>
							<p className="text-base">{data.name}</p>
						</div>
						{data.description && (
							<div>
								<p className="text-sm font-medium text-ink-3">
									{t('description')}
								</p>
								<p className="text-sm text-ink-3">{data.description}</p>
							</div>
						)}
					</AccordionContent>
				</AccordionItem>

				<AccordionItem value="item-2">
					<AccordionTrigger>
						<span className="flex items-center gap-2 text-base">
							<CheckCircle className="h-5 w-5 text-success" aria-hidden />
							{t('trainingSchedule')}
						</span>
					</AccordionTrigger>
					<AccordionContent className="pl-1">
						<div className="flex flex-wrap gap-2 mb-2">
							{data.days.map((day, index) => (
								<Badge key={day.slot} variant="secondary">
									{wizardDayTitle(data.scheduleMode, day, index, tDate)}
								</Badge>
							))}
						</div>
						<p className="text-sm text-ink-3">
							{data.scheduleMode === 'ROTATION'
								? t('rotationSummary', {
										days: data.days.length,
										when:
											data.rotationWeekdays.length > 0
												? t('rotationOnWeekdays', {
														weekdays: data.rotationWeekdays
															.map(day => weekdayName(day, 'long', tDate))
															.join(', '),
													})
												: t('rotationAnyWeekday'),
									})
								: t('weeklySummary', { days: data.trainingDays.length })}
						</p>
						{data.scheduleMode === 'WEEKLY' && data.restDays.length > 0 ? (
							<p className="text-sm text-ink-3">
								{t('restDays', {
									weekdays: data.restDays
										.map(day => weekdayName(day, 'long', tDate))
										.join(', '),
								})}
							</p>
						) : null}
					</AccordionContent>
				</AccordionItem>

				<AccordionItem value="item-3">
					<AccordionTrigger>
						<span className="flex items-center gap-2 text-base">
							<CheckCircle className="h-5 w-5 text-success" aria-hidden />
							{t('workoutDetails')}
						</span>
					</AccordionTrigger>
					<AccordionContent className="space-y-4 pl-1">
						{data.days.map((day, index) => (
							<RoutineDayCard
								key={day.slot}
								label={wizardDayTitle(data.scheduleMode, day, index, tDate)}
								day={day}
								exerciseMap={exerciseMap}
								weightUnit={weightUnit}
							/>
						))}
					</AccordionContent>
				</AccordionItem>
			</Accordion>

			{onUpdate ? (
				<LinearBlockWeeks
					data={data}
					exerciseMap={exerciseMap}
					onUpdate={onUpdate}
				/>
			) : null}

			<RoutineSummaryStats totals={totals} />

			<RoutineQualitySummary
				status={qualityStatus}
				summary={quality}
				showEquipmentCheck={!isLoadingLocations && !locationsFailed}
			/>

			<div className="flex gap-4">
				<Button
					onClick={submit}
					disabled={isLoading}
					className="w-full sm:w-auto"
					variant="default"
				>
					{isLoading ? (
						<>
							<Loader2 aria-hidden className="mr-2 h-4 w-4 animate-spin" />
							{isEditing ? t('updating') : t('creating')}
						</>
					) : (
						<>
							{isEditing ? (
								<Save aria-hidden className="mr-2 h-4 w-4" />
							) : (
								<CheckCircle aria-hidden className="mr-2 h-4 w-4" />
							)}
							{isEditing ? t('updateRoutine') : t('createRoutine')}
						</>
					)}
				</Button>
			</div>
			{error && !isLoading ? (
				<InlineError
					title={isEditing ? t('updateFailed') : t('createFailed')}
					message={errorText(error)}
				/>
			) : null}

			<div className="bg-surface-sunk p-4 rounded-md">
				<h4 className="type-panel mb-2 text-foreground">{t('nextTitle')}</h4>
				<ul className="text-sm text-ink-3 space-y-1">
					<li>{t('nextSaved')}</li>
					<li>{t('nextStart')}</li>
					<li>{t('nextEdit')}</li>
					<li>{t('nextTrack')}</li>
				</ul>
			</div>
		</div>
	)
}
