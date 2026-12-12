'use client'

import { ArrowLeft } from 'lucide-react'
import dynamic from 'next/dynamic'
import { useParams, useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { useEffect, useMemo, useState } from 'react'

import HeroSection from '@/components/layout/HeroSection'
import { InlineError } from '@/components/layout/inline-error'
import { Button } from '@/components/ui/button'
import { ClassicalLoader } from '@/components/ui/classical-loader'
import { Stepper } from '@/components/ui/stepper'
// Step components — steps 3 and 4 are loaded on demand, see TD-09 and the
// matching comment in routines/new/page.tsx.
import { RoutineBasicInfo } from '@/features/routines/wizard/RoutineBasicInfo'
import { TrainingDays } from '@/features/routines/wizard/TrainingDays'
import {
	ProgressionScheme,
	RoutineWizardData,
} from '@/features/routines/wizard/types'
import { WizardStepSkeleton } from '@/features/routines/wizard/WizardStepSkeleton'
import { useApiErrorMessage } from '@/hooks/use-api-error-message'

const BuildDays = dynamic(
	() => import('@/features/routines/wizard/BuildDays').then(m => m.BuildDays),
	{ loading: () => <WizardStepSkeleton />, ssr: false },
)

const ReviewAndCreate = dynamic(
	() =>
		import('@/features/routines/wizard/ReviewAndCreate').then(
			m => m.ReviewAndCreate,
		),
	{ loading: () => <WizardStepSkeleton />, ssr: false },
)
import { WizardNavigation } from '@/features/routines/wizard/WizardNavigation'
import { useCreateRoutine, useRoutine, useUpdateRoutine } from '@/lib/api/hooks'
import { RoutineDay, RoutineExercise } from '@/lib/api/types'
import { orderedRoutineDays } from '@/lib/utils/routine-schedule'

const STEP_KEYS = [
	{
		id: 1,
		title: 'stepBasicInfoTitle',
		description: 'stepBasicInfoDescription',
	},
	{
		id: 2,
		title: 'stepTrainingDaysTitle',
		description: 'stepTrainingDaysDescription',
	},
	{
		id: 3,
		title: 'stepBuildDaysTitle',
		description: 'stepBuildDaysDescription',
	},
	{
		id: 4,
		title: 'stepReviewUpdateTitle',
		description: 'stepReviewUpdateDescription',
	},
] as const

// Normalize/compatibility mapping for legacy backend values
// Backend may send 'DYNAMIC' | 'DYNAMIC_DOUBLE'; the wizard uses
// 'DOUBLE_PROGRESSION' | 'DYNAMIC_DOUBLE_PROGRESSION' | 'LINEAR_PERIODIZATION'
// | 'NONE'. An unknown value reads as NONE, so every current scheme must be
// listed: an unlisted one would be saved back as NONE.
const mapProgressionScheme = (
	value: string | undefined | null,
): ProgressionScheme => {
	if (!value) return 'NONE'
	switch (value) {
		case 'NONE':
		case 'DOUBLE_PROGRESSION':
		case 'DYNAMIC_DOUBLE_PROGRESSION':
		case 'LINEAR_PERIODIZATION':
			return value as ProgressionScheme
		case 'DYNAMIC':
			return 'DOUBLE_PROGRESSION'
		case 'DYNAMIC_DOUBLE':
			return 'DYNAMIC_DOUBLE_PROGRESSION'
		default:
			return 'NONE'
	}
}

export default function EditRoutinePage() {
	const errorText = useApiErrorMessage()
	const t = useTranslations('routines.builder')
	const STEPS = useMemo(
		() =>
			STEP_KEYS.map(step => ({
				id: step.id,
				title: t(step.title),
				description: t(step.description),
			})),
		[t],
	)
	const params = useParams<{ id: string }>()
	const routineId = (params?.id ?? '') as string
	const router = useRouter()
	const [currentStep, setCurrentStep] = useState(1)
	const [visitedSteps, setVisitedSteps] = useState(new Set([1]))
	const [routineData, setRoutineData] = useState<RoutineWizardData>({
		name: '',
		description: '',
		scheduleMode: 'WEEKLY',
		trainingDays: [],
		restDays: [],
		rotationWeekdays: [],
		days: [],
	})

	const {
		data: routine,
		isLoading,
		error,
		refetch: rereadRoutine,
		isFetching: rereadingRoutine,
	} = useRoutine(routineId)
	const updateRoutineMutation = useUpdateRoutine()
	const createRoutineMutation = useCreateRoutine()

	// Initialize form with routine data when loaded
	useEffect(() => {
		if (routine) {
			// Transform the routine data to match our form state. A day's wizard
			// slot is its weekday on a weekly routine, its position on a rotation.
			const orderedDays = orderedRoutineDays(routine)
			const slotOf = (day: RoutineDay, index: number) =>
				routine.scheduleMode === 'ROTATION' ? index : (day.dayOfWeek ?? index)
			const transformedData: RoutineWizardData = {
				name: routine.name,
				description: routine.description || '',
				// ROUT-07: an editor must show what was declared, or saving would
				// silently clear it.
				goal: routine.goal ?? null,
				experienceLevel: routine.experienceLevel ?? null,
				scheduleMode: routine.scheduleMode,
				restDays: routine.restDays ?? [],
				rotationWeekdays: routine.rotationWeekdays ?? [],
				trainingDays: orderedDays.map(slotOf),
				days: orderedDays.map((day: RoutineDay, index) => ({
					slot: slotOf(day, index),
					name: day.name ?? '',
					exercises: day.exercises.map((exercise: RoutineExercise) => ({
						exerciseId: exercise.exercise.id,
						note: exercise.note ?? undefined,
						progressionScheme: mapProgressionScheme(
							(exercise as unknown as { progressionScheme?: string })
								.progressionScheme,
						),
						minWeightIncrement: exercise.minWeightIncrement || 2.5,
						warmUpsFollowLoad: exercise.warmUpsFollowLoad ?? false,
						linkedToNext: exercise.linkedToNext ?? false,
						// ROUT-17: kept as read, so saving leaves the block where it is.
						linearPeriodization: exercise.linearPeriodization ?? null,
						sets: exercise.sets.map((set, index) => ({
							setNumber: index + 1,
							repType: set.repType,
							reps: set.reps ?? null,
							minReps: set.minReps ?? null,
							maxReps: set.maxReps ?? null,
							weight: set.weight,
							rir: (set as unknown as { rir?: number | null }).rir ?? null,
							kind: set.kind ?? 'WORKING',
							warmUpShare: set.warmUpShare ?? null,
						})),
						restSeconds: exercise.restSeconds,
					})),
				})),
			}

			setRoutineData(transformedData)
		}
	}, [routine])

	const updateRoutineData = (updates: Partial<RoutineWizardData>) => {
		setRoutineData(prev => ({ ...prev, ...updates }))
	}

	const handleNext = () => {
		if (currentStep < STEPS.length) {
			const nextStep = currentStep + 1
			setCurrentStep(nextStep)
			setVisitedSteps(prev => new Set([...prev, nextStep]))
		}
	}

	const handlePrevious = () => {
		if (currentStep > 1) {
			setCurrentStep(currentStep - 1)
		}
	}

	const handleStepClick = (stepId: number) => {
		// Navigation will be controlled by Stepper's canStepClick; do a minimal guard here.
		setCurrentStep(stepId)
	}

	const isStepValid = (stepId: number): boolean => {
		switch (stepId) {
			case 1:
				return routineData.name.trim() !== ''
			case 2:
				return routineData.trainingDays.length > 0
			case 3:
				return routineData.days.every(day => day.exercises.length > 0)
			case 4:
				// Review step is considered valid if all previous steps are valid
				return [1, 2, 3].every(isStepValid)
			default:
				return false
		}
	}

	const arePreviousStepsValid = (stepId: number) => {
		if (stepId <= 1) return true
		const prevIds = Array.from({ length: stepId - 1 }, (_, i) => i + 1)
		return prevIds.every(isStepValid)
	}

	const canProceedToNextStep = () => {
		return isStepValid(currentStep)
	}

	const handleCancel = () => {
		router.push('/routines')
	}

	const renderCurrentStep = () => {
		if (isLoading) {
			return (
				<div className="flex flex-col items-center justify-center h-64 space-y-4">
					<ClassicalLoader size="lg" label={t('loadingRoutineData')} />
					<p className="type-body-sm text-ink-3">
						{t('loadingRoutineDataEllipsis')}
					</p>
				</div>
			)
		}

		if (error) {
			// ui-pass lote 12 (§28.6): the design system's failed state. The
			// masthead already leads back to the routines, so the state does not
			// repeat it. Lote 13: Try again reads the routine again;
			// `router.refresh()` re-rendered the page and never asked for it.
			return (
				<InlineError
					title={t('errorLoadingRoutine')}
					message={errorText(error) || t('errorLoadingRoutineBody')}
					onRetry={() => void rereadRoutine()}
					retrying={rereadingRoutine}
				/>
			)
		}

		switch (currentStep) {
			case 1:
				return (
					<RoutineBasicInfo data={routineData} onUpdate={updateRoutineData} />
				)
			case 2:
				return (
					<TrainingDays
						data={routineData}
						onUpdate={updateRoutineData}
						isEditing
					/>
				)
			case 3:
				return (
					<BuildDays
						data={routineData}
						onUpdate={updateRoutineData}
						isEditing
					/>
				)
			case 4:
				return (
					<ReviewAndCreate
						data={routineData}
						onUpdate={updateRoutineData}
						routineId={routineId}
						isEditing={true}
						onComplete={() => {
							router.push('/routines')
						}}
					/>
				)
			default:
				return null
		}
	}

	const isFirstStep = currentStep === 1
	const isSubmitting =
		createRoutineMutation.isPending || updateRoutineMutation.isPending

	return (
		<div className="container mx-auto max-w-3xl sm:py-8">
			{/* Classical Hero */}
			<HeroSection
				sectionClassName="mb-4 sm:mb-6"
				title={<>{t('refineTitle')}</>}
				subtitle={<>{t('refineSubtitle')}</>}
			/>
			{/* Header */}
			<div className="mb-4 sm:mb-8">
				<div className="mb-2 flex items-center gap-4 sm:mb-4">
					<Button
						variant="ghost"
						size="sm"
						onClick={handleCancel}
						className="flex items-center gap-2"
					>
						<ArrowLeft aria-hidden className="h-4 w-4" />
						{t('backToRoutines')}
					</Button>
				</div>
			</div>

			{/* Stepper: sticky on top for easier navigation on mobile */}
			<div className="shell-pin z-20 mb-4 border-b border-rule bg-background sm:mb-8">
				<div className="py-2">
					<Stepper
						steps={STEPS}
						currentStep={currentStep}
						onStepClick={handleStepClick}
						visitedSteps={visitedSteps}
						// Allow clicking directly to any step whose previous steps are valid (edit flow)
						canStepClick={id =>
							arePreviousStepsValid(id) || visitedSteps.has(id)
						}
						// Render completed state based on data validity (not only position)
						completedSteps={
							new Set(
								[1, 2, 3, 4].filter(id => id < currentStep && isStepValid(id)),
							)
						}
					/>
				</div>
			</div>

			{/* UX-25 (§28.3): the step body is a ruled region, not a panel. The
			    stepper above names and describes the step, so its title here is
			    for screen readers only; the boxes inside it are the exercises, the unit of
			    work. It was a panel holding a day panel holding exercise panels. */}
			{/* ui-pass lote 2 (WCAG 2.4.11): a control reached by Tab is scrolled
			    clear of the pinned stepper (105-119px) and of the sticky
			    Previous/Next bar (65px), not under either. */}
			<section
				aria-labelledby="wizard-step-title"
				className="[&_*]:scroll-mt-36 [&_*]:scroll-mb-20"
			>
				<h2 id="wizard-step-title" className="sr-only">
					{STEPS[currentStep - 1].title}
				</h2>
				{renderCurrentStep()}
			</section>

			{/* Navigation */}
			<WizardNavigation
				currentStep={currentStep}
				totalSteps={STEPS.length}
				onPrevious={handlePrevious}
				onNext={handleNext}
				isPreviousDisabled={isFirstStep}
				isNextDisabled={!canProceedToNextStep()}
				isSubmitting={isSubmitting}
			/>
		</div>
	)
}
