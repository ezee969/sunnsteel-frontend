'use client'

import { GlossaryLine } from '@/components/layout/glossary-line'
import { LockedModule } from '@/components/layout/locked-module'
import { GoalSuggestionList } from '@/features/progress/goal-suggestions'
import { PersonalGoals } from '@/features/progress/personal-goals'
import { PlateauWatch } from '@/features/progress/plateau-watch'
import { ProgressTab } from '@/features/progress/progress-tab'
import { TrainingSignals } from '@/features/progress/training-signals'
import { useHashForward } from '@/hooks/use-hash-forward'
import { useWeightUnit } from '@/hooks/use-weight-unit'
import { useEntitlement } from '@/lib/api/hooks/useBilling'
import { useGoalSuggestions } from '@/lib/api/hooks/useGoalSuggestions'
import { useWorkoutAnalytics } from '@/lib/api/hooks/useWorkoutAnalytics'
import {
	useDeloadSuggestion,
	usePersonalGoals,
	usePlateaus,
	useTrainingSignals,
	useUpdatePlateauPreferences,
} from '@/lib/api/hooks/useWorkoutSession'
import { PROGRESS_HASH_RULES } from '@/lib/utils/progress-tabs'

/**
 * Progress › Overview (UX-11): how training is going and whether anything
 * is worth a look -- goals, plateaus and training signals with the deload
 * suggestion. An old `/progress#…` link to a section that moved is sent to
 * its tab before anything renders.
 */
export default function ProgressOverviewPage() {
	const forwarding = useHashForward(PROGRESS_HASH_RULES)
	const weightUnit = useWeightUnit()
	const personalGoals = usePersonalGoals()
	// BILL-02: suggestions, signals and the deload suggestion are Pro's.
	const suggestionsAccess = useEntitlement('GOAL_SUGGESTIONS')
	const signalsAccess = useEntitlement('TRAINING_SIGNALS')
	const goalSuggestions = useGoalSuggestions({
		enabled: suggestionsAccess.allowed === true,
	})
	const plateaus = usePlateaus()
	const plateauPreferences = useUpdatePlateauPreferences()
	const trainingSignals = useTrainingSignals({
		enabled: signalsAccess.allowed === true,
	})
	const deloadSuggestion = useDeloadSuggestion({
		enabled: signalsAccess.allowed === true,
	})
	// The same read the goals hooks make, from the cache.
	const analytics = useWorkoutAnalytics()
	// ui-pass lote 3 (CLS): the Overview fills in reading order. Goals waits
	// for its suggestions too and fills once, and the sections below it show
	// when it has: Goals filled in two steps (the goals, then ~300px of
	// suggestions), and each pushed Plateau watch and Training signals, which
	// had already arrived, down the screen (CLS 0.23 at 390). Every read still
	// starts at once; only when each section shows changes. A suggestions read
	// that fails or is not allowed holds nothing, and while the account's
	// analytics are still being built (seconds or more) nothing is held.
	const goalsPending =
		personalGoals.isPending ||
		suggestionsAccess.isLoading ||
		(suggestionsAccess.allowed === true && goalSuggestions.isLoading)
	const holdBelowGoals = goalsPending && analytics.data?.state !== 'BUILDING'

	if (forwarding) return null

	return (
		<ProgressTab>
			<GlossaryLine terms={['estimated1rm', 'rpe', 'deload']} />
			<PersonalGoals
				data={personalGoals.data}
				weightUnit={weightUnit}
				isPending={goalsPending}
				isError={Boolean(personalGoals.error)}
				onRetry={() => void personalGoals.retry()}
				suggestions={
					goalsPending ? null : suggestionsAccess.allowed === false ? (
						<LockedModule feature="GOAL_SUGGESTIONS" />
					) : (
						<GoalSuggestionList
							suggestions={goalSuggestions.data?.suggestions ?? []}
							weightUnit={weightUnit}
						/>
					)
				}
			/>

			{holdBelowGoals ? null : (
				<>
					<PlateauWatch
						data={plateaus.data}
						weightUnit={weightUnit}
						isPending={plateaus.isPending}
						isError={plateaus.isError}
						onRetry={() => void plateaus.refetch()}
						savingMinSessions={
							plateauPreferences.isPending
								? plateauPreferences.variables?.minSessions
								: undefined
						}
						saveFailed={plateauPreferences.isError}
						onMinSessionsChange={minSessions =>
							plateauPreferences.mutate({ minSessions })
						}
					/>

					<TrainingSignals
						data={trainingSignals.data}
						weightUnit={weightUnit}
						isPending={trainingSignals.isPending}
						isError={trainingSignals.isError}
						onRetry={() => void trainingSignals.refetch()}
						deloadSuggestion={deloadSuggestion.data}
						locked={signalsAccess.allowed === false}
					/>
				</>
			)}
		</ProgressTab>
	)
}
