'use client'

import {
	type DayOrder,
	type ExerciseGroup as ExerciseGroupContract,
	exerciseGroups,
	movedDay,
	movedGroupDay,
	removalChangesGroup,
	routineDayLabel,
	ungroupedDay,
} from '@sunsteel/contracts'
import { ArrowDown, ArrowUp, MoreHorizontal, Plus } from 'lucide-react'
import { useParams, useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'
import {
	useCallback,
	useEffect,
	useLayoutEffect,
	useMemo,
	useRef,
	useState,
} from 'react'

import { GlossaryLine } from '@/components/layout/glossary-line'
import { RouteError } from '@/components/layout/RouteError'
import {
	AlertDialog,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useToast } from '@/components/ui/toast'
import { AddSessionExerciseDialog } from '@/features/workout/add-session-exercise-dialog'
import { ExerciseGroup } from '@/features/workout/exercise-group'
import {
	ExerciseSwapDialog,
	type SwapTarget,
} from '@/features/workout/exercise-swap-dialog'
import { RestTimerBar } from '@/features/workout/rest-timer-bar'
import { SessionActionCard } from '@/features/workout/session-action-card'
import { SessionConfirmationDialog } from '@/features/workout/session-confirmation-dialog'
import { SessionHeader } from '@/features/workout/session-header'
import { SessionLoadingSkeleton } from '@/features/workout/session-loading-skeleton'
import { WorkoutNoteButton } from '@/features/workout/session-notes'
import { SessionRecapDialog } from '@/features/workout/session-recap'
import { WorkoutEndTimeField } from '@/features/workout/workout-end-time-field'
import { useApiErrorMessage } from '@/hooks/use-api-error-message'
import { useCollapsibleExercises } from '@/hooks/use-collapsible-exercises'
import { useOnline } from '@/hooks/use-connection'
import {
	useKeepLiveSession,
	useLiveSessionResume,
} from '@/hooks/use-live-session-resume'
import { useMotionPreference } from '@/hooks/use-motion-preference'
import { useRestTimer } from '@/hooks/use-rest-timer'
import { useScreenWakeLock } from '@/hooks/use-screen-wake-lock'
import { useSessionManagement } from '@/hooks/use-session-management'
import { exerciseLabel } from '@/i18n/catalog'
import { usePushSubscriptions } from '@/lib/api/hooks/usePushNotifications'
import { useRestAlert } from '@/lib/api/hooks/useRestAlert'
import {
	useDeleteSetLog,
	useFinishSentHere,
	usePreviousPerformance,
	useRemoveSessionExercise,
	useRemoveSessionSet,
	useReorderSessionExercises,
	useSession,
	useUpsertSetLog,
} from '@/lib/api/hooks/useWorkoutSession'
import { HttpError } from '@/lib/api/services/http-error'
import type { SetLog } from '@/lib/api/types/workout.type'
import { AUTO_COLLAPSE_DELAY_MS } from '@/lib/constants/session.constants'
import { allRequiredDone } from '@/lib/utils/session-focus'
import {
	isRotationDay,
	sessionLinearBlock,
} from '@/lib/utils/session-linear-block'
import { noteFor } from '@/lib/utils/session-notes'
import {
	sessionPrescription,
	sessionRoutineTitle,
} from '@/lib/utils/session-prescription'
import {
	completesExercise,
	groupSetLogsByExercise,
	isExerciseDone,
} from '@/lib/utils/session-progress.utils'
import {
	describeRound,
	describeUpNext,
	nextSetAfter,
	type RoundSlot,
	roundStatus,
} from '@/lib/utils/session-rounds'
import {
	applySessionSubstitutions,
	substitutionFor,
} from '@/lib/utils/session-substitutions'
import type {
	GroupedExerciseLogs,
	UpsertSetLogPayload,
} from '@/lib/utils/workout-session.types'
import { forgetLiveWorkout } from '@/lib/workout/live-workout-device'

/**
 * The Phase 4 scope class and shell bleed are gone: Phase 7 landed the palette
 * globally, so this section no longer needs its own copy of it. The screen's
 * remaining v1.0 gaps - the action panel composition, the masthead wrap, field
 * width caps and the micro-caps inside set rows - are Phase 8's batch, listed
 * in docs/ui-design-system.md §14.
 */
const SHELL_CLASS = 'min-h-screen bg-background'

/** LIVE-22: "A1" from contracts' "Superset A1" -- the container names the group. */
const positionLabel = (label: string) => label.split(' ').pop() ?? label

/**
 * WCAG 2.4.11 (v1.1): a field or exercise brought into view -- by Tab, or by
 * the round's scroll to the next exercise -- lands clear of the pinned
 * masthead above it and the rest bar below it, instead of under them.
 */
const SCROLL_CLEAR_CLASS =
	'[&_input]:scroll-mt-52 [&_section]:scroll-mt-52 [&_input]:scroll-mb-28 lg:[&_input]:scroll-mt-32 lg:[&_section]:scroll-mt-32'

/**
 * Render the active workout session page with session metadata, progress, finish/abort controls, and editable set logs.
 *
 * Renders a hero, session header (status and start time), a card showing routine name and progress, finish/abort actions with confirmation dialog, and a list of set logs that will be grouped by routine structure when routine metadata is available. Handles saving individual set logs and finishing or aborting the session.
 *
 * @returns The React element tree for the active session UI.
 */
export default function ActiveSessionPage() {
	const errorText = useApiErrorMessage()
	const t = useTranslations('workout.sessionPage')
	const tRounds = useTranslations('workout.rounds')
	const tPrescription = useTranslations('workout.prescription')
	const tEndTime = useTranslations('workout.endTime')
	const tEx = useTranslations('catalog.exercises')
	const tSwap = useTranslations('workout.exerciseSwap')
	const params = useParams<{ id: string | string[] }>()
	const router = useRouter()
	const idParam = Array.isArray(params.id) ? params.id[0] : params.id

	// LIVE-30: what the device kept of this workout, shown at once while the
	// server is asked again (the read stays staleTime 0).
	const { snapshot: resumed, fromDevice } = useLiveSessionResume(idParam)

	// Data fetching
	const {
		data: session,
		isLoading,
		error,
		refetch: refetchSession,
		isFetching: refreshingSession,
	} = useSession(idParam, resumed)
	const online = useOnline()
	const { data: previousPerformance, error: previousPerformanceError } =
		usePreviousPerformance(idParam, resumed)
	// A refusal (the session was discarded, or is not this account's) stands
	// even over the device's copy; a failed connection does not.
	const isRefused =
		error instanceof HttpError && error.status >= 400 && error.status < 500
	useEffect(() => {
		if (isRefused) forgetLiveWorkout(idParam)
	}, [isRefused, idParam])
	const { mutate: upsertSetLog } = useUpsertSetLog(idParam)
	const { mutate: deleteSetLog } = useDeleteSetLog(idParam)
	const { push } = useToast()
	const routineId = session?.routineId ?? ''
	// ROUT-15/LIVE-11: the session trains its own snapshot day, which is also
	// the only place a training block's day can be read from.
	const day = useMemo(
		() => sessionPrescription(session),
		// eslint-disable-next-line react-hooks/exhaustive-deps
		[session?.routineDay],
	)

	// LIVE-02: hold the screen awake only while the session is genuinely in
	// progress. Gating on the status rather than the route means finishing or
	// aborting drops the lock immediately, without waiting for the redirect.
	useScreenWakeLock(session?.status === 'IN_PROGRESS')

	// LIVE-01: rest runs off the exercise's own restSeconds, started by the
	// tap that ticks a set complete.
	const restTimer = useRestTimer()

	// NOTIF-03: the same deadline, sent to the server so the OS can ring when
	// the screen is locked and LIVE-01's WebAudio tone cannot. Only attempted
	// for accounts that actually have a subscribed device, so an account that
	// never enabled notifications makes no extra request per set.
	const { data: pushSubscriptions } = usePushSubscriptions()
	const restAlert = useRestAlert(
		idParam,
		(pushSubscriptions?.subscriptions.length ?? 0) > 0,
	)
	const restingExerciseRef = useRef<string>(
		resumed?.rest?.label || t('nextSetFallback'),
	)
	// LIVE-30: a rest period that was running when the app closed carries on
	// from its own deadline.
	const restResumed = useRef(false)
	const resumeRest = restTimer.resume
	useEffect(() => {
		if (restResumed.current) return
		restResumed.current = true
		if (resumed?.rest) resumeRest(resumed.rest.deadline, resumed.rest.total)
	}, [resumed, resumeRest])
	useEffect(() => {
		if (restTimer.deadline === null) {
			restAlert.cancel()
			return
		}
		restAlert.schedule(restTimer.deadline, restingExerciseRef.current)
	}, [restAlert, restTimer.deadline])

	// Session management
	const {
		isConfirmingFinish,
		progressData,
		handleFinishAttempt,
		confirmFinish,
		cancelFinish,
		isFinishing,
		finishStatus,
		recap,
		completeRecap,
		endTime,
	} = useSessionManagement({
		sessionId: idParam,
		day,
		setLogs: session?.setLogs,
		startedAt: session?.startedAt,
		lastActivityAt: session?.lastActivityAt,
	})

	// ui-pass lote 13 (logic 1): a session no longer in progress -- opened
	// from a link to a past one, or ended on another device while this screen
	// was open -- has its own page in History, with its real duration. This
	// screen counted its time on and offered Finish and Discard. A session
	// this tab ended stays, for its recap or the way to the dashboard; the
	// 48-hour recovery dialog, which can end it over this screen, sends the
	// member on itself.
	const finishSentHere = useFinishSentHere(idParam)
	const endedElsewhere =
		!!session && session.status !== 'IN_PROGRESS' && !finishSentHere
	useEffect(() => {
		if (endedElsewhere) router.replace(`/workouts/history/${idParam}`)
	}, [endedElsewhere, idParam, router])

	// Collapsible exercises state
	const {
		toggleExercise,
		isCollapsed,
		collapseExercise,
		expandExercise,
		choices: foldChoices,
	} = useCollapsibleExercises(resumed?.folds)

	// LIVE-14: the set last ticked, which decides where the rounds go next.
	const [lastCompleted, setLastCompleted] = useState<{
		exerciseId: string
		setNumber: number
	} | null>(() => resumed?.lastCompleted ?? null)

	// LIVE-30: the device keeps the workout as this screen shows it.
	useKeepLiveSession({
		session,
		previousPerformance,
		rest: {
			deadline: restTimer.deadline,
			total: restTimer.total,
			label: restingExerciseRef.current,
		},
		lastCompleted,
		folds: foldChoices,
	})

	// LIVE-11: the slot whose exercise is being swapped, if any.
	const [swapTarget, setSwapTarget] = useState<SwapTarget | null>(null)
	// LIVE-25: the day can change during the workout -- an exercise added for
	// good, an exercise moved -- and the routine follows.
	const [addingExercise, setAddingExercise] = useState(false)
	const reorder = useReorderSessionExercises(idParam)
	// LIVE-27: a prescribed set removed for good, once confirmed.
	const removeSet = useRemoveSessionSet(idParam)
	const [pendingRemoval, setPendingRemoval] = useState<{
		routineExerciseId: string
		setNumber: number
		name: string
	} | null>(null)
	// LIVE-28: an exercise removed for good with all its sets, once confirmed.
	const removeExercise = useRemoveSessionExercise(idParam)
	const [pendingExerciseRemoval, setPendingExerciseRemoval] = useState<{
		routineExerciseId: string
		name: string
		sets: number
		done: number
		block: boolean
		group: boolean
	} | null>(null)

	// Handlers
	const handleSaveSetLog = useCallback(
		(payload: UpsertSetLogPayload) => {
			upsertSetLog(payload)
		},
		[upsertSetLog],
	)

	// LIVE-15: only the last added set of an exercise can be taken back.
	const handleRemoveSet = useCallback(
		(routineExerciseId: string, setNumber: number) => {
			deleteSetLog(
				{ routineExerciseId, setNumber },
				{
					onError: error =>
						push({
							title: t('couldNotRemoveSetTitle'),
							description:
								error instanceof Error ? errorText(error) : t('tryAgain'),
							variant: 'warning',
						}),
				},
			)
		},
		[deleteSetLog, errorText, push, t],
	)

	const handleBack = useCallback(() => {
		// LIVE-30: the app can open straight onto the workout, with no page
		// before it to go back to.
		if (window.history.length > 1) router.back()
		else router.push('/dashboard')
	}, [router])

	// Group set logs by exercise for display
	const groupedLogs = useMemo<GroupedExerciseLogs[]>(() => {
		if (!session?.setLogs || !day) return [] as GroupedExerciseLogs[]

		// A swapped slot is shown and logged as the exercise actually performed.
		return groupSetLogsByExercise(
			session.setLogs as SetLog[],
			applySessionSubstitutions(day.exercises, session.exerciseSubstitutions),
			session.id,
		)
	}, [session?.setLogs, session?.id, session?.exerciseSubstitutions, day])
	const previousSets = useMemo(
		() =>
			new Map(
				(previousPerformance?.sets ?? []).map(set => [
					`${set.routineExerciseId}:${set.setNumber}`,
					set,
				]),
			),
		[previousPerformance?.sets],
	)

	// LIVE-14: the day's exercises as rounds see them -- grouped by the links
	// the session's snapshot recorded (ROUT-12), in the order they are shown.
	const roundSlots = useMemo<RoundSlot[]>(
		() =>
			groupedLogs.map(group => ({
				exerciseId: group.exerciseId,
				exerciseName: group.exerciseName,
				linkedToNext: Boolean(
					day?.exercises.find(exercise => exercise.id === group.exerciseId)
						?.linkedToNext,
				),
				sets: group.sets,
			})),
		[day, groupedLogs],
	)
	const upNext = useMemo(
		() => nextSetAfter(roundSlots, lastCompleted),
		[roundSlots, lastCompleted],
	)
	// LIVE-22: Finish becomes the screen's one filled control once every
	// exercise's required sets are done.
	const canFinish = allRequiredDone(groupedLogs)

	// LIVE-22 (§27.2-27.4): the set to do now is the next open one in the
	// rounds' order, and its exercise is the current one. Exercises open
	// while current and fold before and after it -- the ones already done when
	// the workout opened start folded; one finished now is folded by LIVE-21
	// after its last tick -- and a member's own tap always wins.
	const doneAtLoad = useRef<ReadonlySet<string> | null>(null)
	if (doneAtLoad.current === null && groupedLogs.length > 0)
		doneAtLoad.current = new Set(
			groupedLogs
				.filter(group => isExerciseDone(group.sets))
				.map(group => group.exerciseId),
		)
	const foldedByDefault = (group: GroupedExerciseLogs) =>
		upNext?.exerciseId !== group.exerciseId &&
		(!group.sets.some(set => set.isCompleted) ||
			Boolean(doneAtLoad.current?.has(group.exerciseId)))

	// LIVE-21: an exercise its last tick finished folds a moment later, and a
	// round handing over glides to the next exercise and tints it on arrival.
	const { reduced: reducedMotion } = useMotionPreference()
	const reducedMotionRef = useRef(reducedMotion)
	const groupedLogsRef = useRef(groupedLogs)
	useEffect(() => {
		reducedMotionRef.current = reducedMotion
		groupedLogsRef.current = groupedLogs
	}, [reducedMotion, groupedLogs])
	const [arrival, setArrival] = useState<string | null>(null)
	const [scrollRequest, setScrollRequest] = useState<{
		exerciseId: string
		block: ScrollLogicalPosition
	} | null>(null)
	// Runs after the commit that opened or folded the exercises, so the target
	// is already where it will stay when the scroll starts.
	useEffect(() => {
		if (!scrollRequest) return
		document
			.getElementById(`exercise-${scrollRequest.exerciseId}`)
			?.scrollIntoView({
				behavior: reducedMotionRef.current ? 'auto' : 'smooth',
				block: scrollRequest.block,
			})
	}, [scrollRequest])
	// LIVE-22 (§27.3): after a tick from the keyboard, focus moves on to the
	// next set's first field, once any fold and hand-off have landed. A tap
	// moves only the current-set mark, so no phone keypad is raised mid-rest.
	const pendingFocus = useRef<string | null>(null)
	const [focusRequest, setFocusRequest] = useState<string | null>(null)
	useEffect(() => {
		if (!focusRequest) return
		const field = document.getElementById(focusRequest)
		field?.focus({ preventScroll: true })
		field?.scrollIntoView({
			behavior: reducedMotionRef.current ? 'auto' : 'smooth',
			block: 'nearest',
		})
		setFocusRequest(null)
	}, [focusRequest])
	const foldTimers = useRef(new Map<string, ReturnType<typeof setTimeout>>())
	useEffect(() => {
		const timers = foldTimers.current
		return () => timers.forEach(clearTimeout)
	}, [])
	const handOff = useCallback(
		(exerciseId: string) => {
			expandExercise(exerciseId)
			setArrival(exerciseId)
			setScrollRequest({ exerciseId, block: 'start' })
		},
		[expandExercise],
	)
	const foldWhenDone = useCallback(
		(exerciseId: string, then: string | null) => {
			clearTimeout(foldTimers.current.get(exerciseId))
			foldTimers.current.set(
				exerciseId,
				setTimeout(() => {
					foldTimers.current.delete(exerciseId)
					// A set unticked meanwhile keeps the exercise open.
					const latest = groupedLogsRef.current.find(
						group => group.exerciseId === exerciseId,
					)
					if (!latest || !isExerciseDone(latest.sets)) return
					// The tick is about to unmount: hand focus to the exercise's
					// own toggle, unless the member has moved on.
					const section = document.getElementById(`exercise-${exerciseId}`)
					const active = document.activeElement
					if (active === document.body || section?.contains(active))
						document
							.getElementById(`exercise-${exerciseId}-toggle`)
							?.focus({ preventScroll: true })
					collapseExercise(exerciseId)
					if (then) handOff(then)
					else setScrollRequest({ exerciseId, block: 'nearest' })
					if (pendingFocus.current) {
						setFocusRequest(pendingFocus.current)
						pendingFocus.current = null
					}
				}, AUTO_COLLAPSE_DELAY_MS),
			)
		},
		[collapseExercise, handOff],
	)

	// LIVE-30: reopened from the device's copy, the screen goes back to where
	// it was scrolled, before the first paint of the workout.
	const hasWorkout = !isLoading && !!session && !!day
	const scrollResumed = useRef(false)
	useLayoutEffect(() => {
		if (scrollResumed.current || !hasWorkout) return
		scrollResumed.current = true
		if (fromDevice && resumed?.scrollTop)
			document.querySelector('main')?.scrollTo({ top: resumed.scrollTop })
	}, [hasWorkout, fromDevice, resumed])

	if (isLoading || endedElsewhere) {
		return <SessionLoadingSkeleton />
	}

	// Error state. With the device's copy on screen (LIVE-30) a failed
	// connection keeps the workout; the shell says it is offline.
	// §27.6: a whole route that fails is RouteError -- the masthead, the
	// reason in a well and the one action on the page's left axis -- not a
	// centred crimson stack of its own.
	if (error && (!session || isRefused)) {
		return (
			<div className="ledger-page py-6 md:py-8">
				<RouteError
					title={t('errorTitle')}
					message={errorText(error) || t('failedToLoadSession')}
				>
					<Button onClick={handleBack}>{t('goBack')}</Button>
				</RouteError>
			</div>
		)
	}

	// No session found
	if (!session) {
		return (
			<div className="ledger-page py-6 md:py-8">
				<RouteError
					title={t('sessionNotFoundTitle')}
					description={t('sessionNotFoundBody')}
				>
					<Button onClick={handleBack}>{t('goBack')}</Button>
				</RouteError>
			</div>
		)
	}

	if (!day) {
		return (
			<div className="ledger-page py-6 md:py-8">
				<RouteError
					title={t('dayNotFoundTitle')}
					description={t('dayNotFoundBody')}
				>
					<Button onClick={handleBack}>{t('goBack')}</Button>
				</RouteError>
			</div>
		)
	}

	// LIVE-25: the plan a change of the day is written to, as the swap names it.
	const planName = session.temporaryOverride
		? tSwap('planDeload')
		: session.trainingBlock?.name
			? tSwap('planBlock', { name: session.trainingBlock.name })
			: tSwap('planRoutine')
	const PlanName = planName[0].toUpperCase() + planName.slice(1)
	const canEditDay = session.status === 'IN_PROGRESS'

	const commitMove = (order: DayOrder, title: string) =>
		reorder.mutate(order, {
			onSuccess: () =>
				push({
					title,
					description: t('movedDescription', { plan: PlanName }),
					variant: 'success',
				}),
			onError: error =>
				push({
					title: t('moveFailedTitle'),
					description: errorText(error),
					variant: 'warning',
				}),
		})

	// LIVE-25/LIVE-29: one place up or down, as the list shows it. A group is
	// one place: an exercise on its own jumps it whole, a member moves inside
	// it, and the group moves as one from its header. No move splits a group;
	// leaving one is its own action.
	const daySlots = roundSlots.map(slot => ({
		id: slot.exerciseId,
		linkedToNext: slot.linkedToNext,
	}))
	const groupKindAt = (index: number) =>
		exerciseGroups(roundSlots).find(group => group.indices.includes(index))
			?.kind ?? 'SUPERSET'
	const runOrder = (order: DayOrder | null, title: string) =>
		canEditDay && order
			? () => {
					if (!reorder.isPending) commitMove(order, title)
				}
			: undefined

	// LIVE-22: one exercise of the list, inside or outside a group.
	const renderExercise = (group: GroupedExerciseLogs, groupIndex: number) => {
		const status = roundStatus(roundSlots, groupIndex)
		const completedSets = group.sets.filter(set => set.isCompleted).length
		const totalSets = group.sets.length
		const slot = day.exercises.find(
			exercise => exercise.id === group.exerciseId,
		)
		const prescribed = slot?.exercise
		const substitution = substitutionFor(
			session.exerciseSubstitutions,
			group.exerciseId,
		)

		return (
			<ExerciseGroup
				key={group.exerciseId}
				exerciseId={group.exerciseId}
				exerciseName={group.exerciseName}
				sets={group.sets}
				isCollapsed={isCollapsed(group.exerciseId, foldedByDefault(group))}
				onToggleCollapse={() =>
					toggleExercise(
						group.exerciseId,
						isCollapsed(group.exerciseId, foldedByDefault(group)),
					)
				}
				isCurrent={upNext?.exerciseId === group.exerciseId}
				currentSetNumber={
					upNext?.exerciseId === group.exerciseId ? upNext.setNumber : null
				}
				restSeconds={group.restSeconds}
				completedSets={completedSets}
				totalSets={totalSets}
				onSave={handleSaveSetLog}
				previousSets={previousSets}
				roundLine={status ? positionLabel(status.label) : null}
				upNext={
					status && upNext?.exerciseId === group.exerciseId
						? describeUpNext(upNext, tRounds)
						: null
				}
				onSetCompleted={(setNumber, viaKeyboard) => {
					// LIVE-14: in a superset or circuit the next set is the
					// partner's; the rest is this exercise's own (0:00 when it
					// hands straight over), and the alert names what follows.
					const just = { exerciseId: group.exerciseId, setNumber }
					const next = nextSetAfter(roundSlots, just)
					setLastCompleted(just)
					restingExerciseRef.current = exerciseLabel(
						next?.exerciseName ?? group.exerciseName,
						tEx,
					)
					restTimer.start(group.restSeconds)
					const handsOverTo =
						status && next && next.exerciseId !== group.exerciseId
							? next.exerciseId
							: null
					// LIVE-22: the field a keyboard tick hands focus to.
					const focusTarget =
						viaKeyboard && next
							? `set-${next.exerciseId}-${next.setNumber}-reps`
							: null
					// LIVE-21: a finished exercise folds first and the
					// hand-off follows, so the fold never moves the
					// scroll's target mid-way.
					if (completesExercise(group.sets, setNumber)) {
						pendingFocus.current = focusTarget
						foldWhenDone(group.exerciseId, handsOverTo)
					} else {
						if (handsOverTo) handOff(handsOverTo)
						if (focusTarget) setFocusRequest(focusTarget)
					}
				}}
				arriving={arrival === group.exerciseId}
				onArrivalEnd={() => setArrival(null)}
				substitutedFrom={substitution && prescribed ? prescribed.name : null}
				onSwapRequest={
					session.status === 'IN_PROGRESS' && prescribed
						? () =>
								setSwapTarget({
									routineExerciseId: group.exerciseId,
									performed: {
										id: substitution?.exercise.id ?? prescribed.id,
										name: group.exerciseName,
									},
									prescribed: {
										id: prescribed.id,
										name: prescribed.name,
									},
									hasCompletedSets: completedSets > 0,
									// ROUT-17: a block's slot can be swapped
									// for this workout only.
									linearBlock: Boolean(
										sessionLinearBlock(slot ?? { progressionScheme: '' }).state,
									),
								})
						: undefined
				}
				onRemoveSet={
					session.status === 'IN_PROGRESS' ? handleRemoveSet : undefined
				}
				onRemoveSetForGood={
					canEditDay
						? setNumber =>
								setPendingRemoval({
									routineExerciseId: group.exerciseId,
									setNumber,
									name: exerciseLabel(group.exerciseName, tEx),
								})
						: undefined
				}
				onRemoveExercise={
					// A day keeps one exercise: the last one can only be swapped.
					canEditDay && groupedLogs.length > 1
						? () =>
								setPendingExerciseRemoval({
									routineExerciseId: group.exerciseId,
									name: exerciseLabel(group.exerciseName, tEx),
									sets: totalSets,
									done: completedSets,
									block: Boolean(slot && sessionLinearBlock(slot).state),
									group: removalChangesGroup(day.exercises, group.exerciseId),
								})
						: undefined
				}
				onMoveUp={runOrder(
					movedDay(daySlots, group.exerciseId, -1),
					t('movedTitle', { exercise: exerciseLabel(group.exerciseName, tEx) }),
				)}
				onMoveDown={runOrder(
					movedDay(daySlots, group.exerciseId, 1),
					t('movedTitle', { exercise: exerciseLabel(group.exerciseName, tEx) }),
				)}
				onLeaveGroup={(() => {
					const leave = runOrder(
						ungroupedDay(daySlots, group.exerciseId),
						t('leftGroupTitle', {
							exercise: exerciseLabel(group.exerciseName, tEx),
							kind: groupKindAt(groupIndex),
						}),
					)
					return leave
						? { kind: groupKindAt(groupIndex), onSelect: leave }
						: undefined
				})()}
				linearBlock={
					group.linearPeriodization
						? {
								state: group.linearPeriodization,
								rotation: isRotationDay(session.routineDay),
								routineId: routineId || undefined,
							}
						: null
				}
				linearBlockUnset={group.linearBlockUnset}
				sessionId={session.id}
				instruction={group.note}
				sessionNote={noteFor(session.exerciseNotes, group.exerciseId)}
			/>
		)
	}

	// LIVE-22: the list in runs -- a lone exercise, or a whole group.
	const listRuns = (() => {
		const groups = exerciseGroups(roundSlots)
		const startOf = new Map(groups.map(group => [group.indices[0], group]))
		const runs: {
			group: ExerciseGroupContract | null
			indices: number[]
			label: string | null
			round: string | null
		}[] = []
		for (let index = 0; index < groupedLogs.length;) {
			const group = startOf.get(index)
			if (!group) {
				runs.push({ group: null, indices: [index], label: null, round: null })
				index += 1
				continue
			}
			const status = roundStatus(roundSlots, index)
			runs.push({
				group,
				indices: group.indices,
				label: tRounds('groupLabel', {
					kind: group.kind,
					letter: group.letter,
				}),
				round: status ? describeRound(status, tRounds) : null,
			})
			index = group.indices[group.indices.length - 1] + 1
		}
		return runs
	})()

	return (
		<div className={SHELL_CLASS}>
			{/* Header */}
			<SessionHeader
				routineName={sessionRoutineTitle(session, tPrescription)}
				dayName={routineDayLabel(day)}
				startedAt={session.startedAt}
				progressData={progressData}
				canFinish={canFinish}
				isFinishing={isFinishing}
				onFinishAttempt={() => handleFinishAttempt('COMPLETED')}
				onNavigateBack={handleBack}
				// ui-pass lote 1 (owner's choice, 2026-12-08): the server did not
				// answer the re-read and the screen shows what it last had
				// (LIVE-30). Offline, the shell already says so (TRUST-03); online,
				// nothing did. In the header, in the figures' place, so the sets
				// below never move under a thumb.
				refresh={{
					failed: Boolean(error) && !isRefused && online,
					retrying: refreshingSession,
					onRetry: () => void refetchSession(),
				}}
			/>

			{/* The rest bar is fixed, so it would sit on top of the last set and
			    the finish action. Reserve room for it only while it is shown. */}
			<div
				// v1.1 §26.4: a phone reaches the first set sooner; the regions keep
				// their order and their rules.
				// LIVE-22: no bottom padding for the rest bar; it is in the flow
				// now, after the content, rather than fixed over it.
				className={`ledger-page space-y-6 py-4 md:space-y-8 md:py-8 ${SCROLL_CLEAR_CLASS}`}
			>
				{/* Exercise Groups */}
				{previousPerformanceError ? (
					<p
						className="type-label border-l-2 border-warning-strong bg-surface-sunk px-3 py-2 text-ink-2"
						role="status"
					>
						{t('previousPerformanceUnavailable')}
					</p>
				) : null}

				{/* Rows rule themselves with `.rule-row` (§11.5). A `divide-*` colour
				    here repainted every row's `.mark` edge but the last's (TD-42). */}
				{/* v1.1 §26.5 / §10.2: from `md` the exercises are one column at a
				    reading width -- header, sets and rules aligned -- instead of
				    three numbers floating in 300px columns at 1440. */}
				<div className="border-y border-rule md:max-w-3xl">
					{/* LIVE-22: the outline runs page, exercises, exercise; the
				masthead's title is the page's h1. */}
					<h2 className="sr-only">{t('exercisesHeading')}</h2>
					{/* LIVE-22 (§27.4): a superset or circuit shares one container --
					    its label and round in the header, one rule along its left edge
					    (the action colour while it holds the current set) -- and its
					    members keep only their place in it. */}
					{listRuns.map(run =>
						run.group ? (
							<div
								key={`group-${run.group.letter}`}
								role="group"
								aria-label={run.label ?? undefined}
								className={`rule-row my-2 border-l-[3px] py-2 pl-1 sm:pl-2 ${
									run.indices.some(
										index =>
											groupedLogs[index].exerciseId === upNext?.exerciseId,
									)
										? 'border-l-primary'
										: 'border-l-rule'
								}`}
							>
								<div className="flex items-start justify-between gap-2">
									<p className="type-body-sm px-1 pt-2 text-ink-2">
										{run.label}
										{run.round ? ` · ${run.round}` : ''}
									</p>
									{/* LIVE-29: the group moves as one, its links kept. */}
									{(() => {
										const first = groupedLogs[run.indices[0]].exerciseId
										const title = t('groupMovedTitle', {
											group: run.label ?? '',
										})
										const up = runOrder(
											movedGroupDay(daySlots, first, -1),
											title,
										)
										const down = runOrder(
											movedGroupDay(daySlots, first, 1),
											title,
										)
										return up || down ? (
											<DropdownMenu>
												<DropdownMenuTrigger asChild>
													<Button
														type="button"
														variant="ghost"
														size="icon"
														className="size-11 md:size-10"
														aria-label={t('groupMoreForAria', {
															group: run.label ?? '',
														})}
													>
														<MoreHorizontal className="size-5" aria-hidden />
													</Button>
												</DropdownMenuTrigger>
												<DropdownMenuContent align="end">
													{up ? (
														<DropdownMenuItem onSelect={() => up()}>
															<ArrowUp aria-hidden />
															{t('moveGroupUp')}
														</DropdownMenuItem>
													) : null}
													{down ? (
														<DropdownMenuItem onSelect={() => down()}>
															<ArrowDown aria-hidden />
															{t('moveGroupDown')}
														</DropdownMenuItem>
													) : null}
												</DropdownMenuContent>
											</DropdownMenu>
										) : null
									})()}
								</div>
								{run.indices.map(index =>
									renderExercise(groupedLogs[index], index),
								)}
							</div>
						) : (
							renderExercise(groupedLogs[run.indices[0]], run.indices[0])
						),
					)}
				</div>

				{/* LIVE-25: an exercise joins the day for good; never a primary
				    action, which belongs to finishing (§28.1). */}
				{canEditDay ? (
					<Button
						type="button"
						variant="outline"
						className="w-full md:max-w-3xl"
						onClick={() => setAddingExercise(true)}
					>
						<Plus className="h-4 w-4" aria-hidden />
						{t('addExercise')}
					</Button>
				) : null}

				{/* UX-18: the terms the set rows use, defined one tap away.
				LIVE-22 (§27.5): after the work, so the first exercise is reached
				sooner; the definitions are unchanged. */}
				<GlossaryLine
					terms={
						groupedLogs.some(group =>
							group.sets.some(set => set.kind === 'MATCH'),
						)
							? ['rpe', 'rir', 'setKinds', 'matchSet']
							: ['rpe', 'rir', 'setKinds']
					}
				/>

				{/* LIVE-16: the note about the whole workout, written as it happens. */}
				<section aria-labelledby="workout-note-heading" className="space-y-3">
					<h2
						id="workout-note-heading"
						className="type-section rule-heading pb-2 text-foreground"
					>
						{t('workoutNoteHeading')}
					</h2>
					<p className="type-body-sm max-w-[68ch] whitespace-pre-line text-ink-2">
						{session.notes?.trim() || t('noNoteYet')}
					</p>
					<WorkoutNoteButton
						sessionId={session.id}
						note={session.notes ?? null}
					/>
				</section>

				{/* LIVE-22 (§27.5): the terminal actions follow the work. */}
				<SessionActionCard
					canFinish={canFinish}
					isFinishing={isFinishing}
					onFinishAttempt={() => handleFinishAttempt('COMPLETED')}
					onDiscardAttempt={() => handleFinishAttempt('ABORTED')}
				/>

				{/* Empty state */}
				{groupedLogs.length === 0 && (
					<div className="border-t border-rule py-16 text-center">
						<h3 className="type-section text-foreground">
							{t('noExercisesTitle')}
						</h3>
						<p className="mt-4 text-sm text-ink-2">{t('noExercisesBody')}</p>
					</div>
				)}
			</div>

			{/* Rest timer (LIVE-01). Pinned to the bottom of <main> (LIVE-22), so
			    it is rendered last, after the content it stays below. */}
			<RestTimerBar
				remaining={restTimer.remaining}
				total={restTimer.total}
				isOver={restTimer.isOver}
				onExtend={restTimer.extend}
				onDismiss={restTimer.dismiss}
			/>

			{/* Confirmation Dialog */}
			<SessionConfirmationDialog
				isOpen={isConfirmingFinish}
				onClose={cancelFinish}
				onConfirm={confirmFinish}
				progressData={progressData}
				routineName={sessionRoutineTitle(session, tPrescription)}
				isFinishing={isFinishing}
				status={finishStatus}
				endTime={
					endTime ? (
						<WorkoutEndTimeField
							id="finish-end-time"
							label={
								endTime.timeline.asks ? tEndTime('askLabel') : tEndTime('label')
							}
							note={endTime.timeline.asks ? tEndTime('pauseNote') : undefined}
							value={endTime.value}
							onChange={endTime.setValue}
							earliest={endTime.timeline.earliest}
							latest={endTime.openedAt}
							startedAt={session.startedAt}
							lastSet={endTime.timeline.lastSet}
							problem={endTime.problem}
							lateSets
						/>
					) : undefined
				}
			/>
			<ExerciseSwapDialog
				sessionId={session.id}
				routineId={routineId || undefined}
				trainingBlockName={session.trainingBlock?.name}
				deload={!!session.temporaryOverride}
				target={swapTarget}
				otherExerciseIds={groupedLogs
					.filter(group => group.exerciseId !== swapTarget?.routineExerciseId)
					.flatMap(group => (group.sets[0] ? [group.sets[0].exerciseId] : []))}
				onClose={() => setSwapTarget(null)}
			/>
			<AddSessionExerciseDialog
				sessionId={session.id}
				open={addingExercise}
				onOpenChange={setAddingExercise}
				plan={planName}
			/>
			<AlertDialog
				open={!!pendingRemoval}
				onOpenChange={open => {
					if (!open && !removeSet.isPending) setPendingRemoval(null)
				}}
			>
				<AlertDialogContent>
					<AlertDialogHeader>
						<AlertDialogTitle>
							{pendingRemoval
								? t('removeSetTitle', { number: pendingRemoval.setNumber })
								: null}
						</AlertDialogTitle>
						<AlertDialogDescription>
							{pendingRemoval
								? t('removeSetBody', {
										exercise: pendingRemoval.name,
										plan: planName,
									})
								: null}
						</AlertDialogDescription>
					</AlertDialogHeader>
					<AlertDialogFooter>
						<AlertDialogCancel disabled={removeSet.isPending}>
							{t('removeSetKeep')}
						</AlertDialogCancel>
						<Button
							type="button"
							variant="destructiveSolid"
							disabled={removeSet.isPending}
							onClick={() => {
								if (!pendingRemoval) return
								const { routineExerciseId, setNumber, name } = pendingRemoval
								removeSet.mutate(
									{ routineExerciseId, setNumber },
									{
										onSuccess: () => {
											setPendingRemoval(null)
											push({
												title: t('removedTitle'),
												description: t('removedDescription', {
													plan: PlanName,
													exercise: name,
												}),
												variant: 'success',
											})
										},
										onError: error => {
											setPendingRemoval(null)
											push({
												title: t('removeFailedTitle'),
												description: errorText(error),
												variant: 'warning',
											})
										},
									},
								)
							}}
						>
							{t('removeSetConfirm')}
						</Button>
					</AlertDialogFooter>
				</AlertDialogContent>
			</AlertDialog>
			<AlertDialog
				open={!!pendingExerciseRemoval}
				onOpenChange={open => {
					if (!open && !removeExercise.isPending)
						setPendingExerciseRemoval(null)
				}}
			>
				<AlertDialogContent>
					<AlertDialogHeader>
						<AlertDialogTitle>
							{pendingExerciseRemoval
								? t('removeExerciseTitle', {
										exercise: pendingExerciseRemoval.name,
									})
								: null}
						</AlertDialogTitle>
						<AlertDialogDescription>
							{pendingExerciseRemoval
								? [
										t('removeExerciseBody', {
											sets: pendingExerciseRemoval.sets,
											plan: planName,
										}),
										pendingExerciseRemoval.done > 0
											? t('removeExerciseDone', {
													done: pendingExerciseRemoval.done,
												})
											: null,
										pendingExerciseRemoval.block
											? t('removeExerciseBlock')
											: null,
										pendingExerciseRemoval.group
											? t('removeExerciseGroup')
											: null,
									]
										.filter(Boolean)
										.join(' ')
								: null}
						</AlertDialogDescription>
					</AlertDialogHeader>
					<AlertDialogFooter>
						<AlertDialogCancel disabled={removeExercise.isPending}>
							{t('removeExerciseKeep')}
						</AlertDialogCancel>
						<Button
							type="button"
							variant="destructiveSolid"
							disabled={removeExercise.isPending}
							onClick={() => {
								if (!pendingExerciseRemoval) return
								const { routineExerciseId, name } = pendingExerciseRemoval
								removeExercise.mutate(routineExerciseId, {
									onSuccess: () => {
										setPendingExerciseRemoval(null)
										push({
											title: t('exerciseRemovedTitle', { exercise: name }),
											description: t('exerciseRemovedDescription', {
												plan: PlanName,
											}),
											variant: 'success',
										})
									},
									onError: error => {
										setPendingExerciseRemoval(null)
										push({
											title: t('removeExerciseFailedTitle'),
											description: errorText(error),
											variant: 'warning',
										})
									},
								})
							}}
						>
							{t('removeExerciseConfirm')}
						</Button>
					</AlertDialogFooter>
				</AlertDialogContent>
			</AlertDialog>
			<SessionRecapDialog
				recap={recap}
				onContinue={completeRecap}
				rotation={isRotationDay(session.routineDay)}
			/>
		</div>
	)
}
