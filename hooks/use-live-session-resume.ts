'use client'

import { useQueryClient } from '@tanstack/react-query'
import {
	useCallback,
	useEffect,
	useMemo,
	useRef,
	useSyncExternalStore,
} from 'react'

import { isSessionCached } from '@/lib/api/hooks/useWorkoutSession'
import type {
	PreviousPerformanceResponse,
	WorkoutSession,
} from '@/lib/api/types/workout.type'
import {
	getSnapshotStorage,
	LIVE_SESSION_SNAPSHOT_VERSION,
	type LiveSessionSnapshot,
	readLiveSessionSnapshot,
	writeLiveSessionSnapshot,
} from '@/lib/workout/live-session-snapshot'
import {
	forgetLiveWorkout,
	rememberLiveWorkout,
} from '@/lib/workout/live-workout-device'
import { liveWorkoutFromCookies } from '@/lib/workout/live-workout-launch'
import { useSupabaseAuth } from '@/providers/supabase-auth-provider'

// A cookie announces no change; the value is read again on every render.
const noCookieEvents = () => () => {}

/**
 * The workout in progress this device knows of: LIVE-30's cookie, read in the
 * browser only (null on the server). A hint, never authority: the server's
 * answer decides, and the shell forgets the cookie when it says none.
 */
export function useDeviceLiveWorkout(): string | null {
	return useSyncExternalStore(
		noCookieEvents,
		() => liveWorkoutFromCookies(document.cookie),
		() => null,
	)
}

export interface LiveSessionResume {
	/** This account's copy of this workout, if the device kept one. */
	snapshot: LiveSessionSnapshot | null
	/**
	 * True when the page opened with nothing of the workout in memory -- the
	 * app was closed and opened again -- so the screen goes back to where it
	 * was scrolled as well. An in-app return keeps opening at the top.
	 */
	fromDevice: boolean
}

/** LIVE-30: read once per workout and account, before the session read starts. */
export function useLiveSessionResume(sessionId: string): LiveSessionResume {
	const queryClient = useQueryClient()
	const { session } = useSupabaseAuth()
	const authUserId = session?.user.id
	return useMemo(() => {
		const snapshot =
			sessionId && authUserId
				? readLiveSessionSnapshot(getSnapshotStorage(), {
						sessionId,
						authUserId,
						now: Date.now(),
					})
				: null
		return {
			snapshot,
			fromDevice: !!snapshot && !isSessionCached(queryClient, sessionId),
		}
		// Read once per workout and account: the copy only seeds the screen.
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [sessionId, authUserId])
}

export interface LiveSessionState {
	session: WorkoutSession | undefined
	previousPerformance: PreviousPerformanceResponse | null | undefined
	rest: { deadline: number | null; total: number; label: string }
	lastCompleted: { exerciseId: string; setNumber: number } | null
	folds: ReadonlyMap<string, boolean>
}

/**
 * LIVE-30: keep the device's copy of the workout as the screen shows it --
 * whenever what it shows changes, and when the app goes to the background,
 * which is the last moment a phone gives before it may close the app.
 * A workout that is no longer in progress is forgotten instead.
 */
export function useKeepLiveSession(state: LiveSessionState): void {
	const { session: auth } = useSupabaseAuth()
	const authUserId = auth?.user.id
	const latest = useRef(state)
	useEffect(() => {
		latest.current = state
	})

	const save = useCallback(() => {
		const { session, previousPerformance, rest, lastCompleted, folds } =
			latest.current
		if (!session || !authUserId) return
		if (session.status !== 'IN_PROGRESS') {
			forgetLiveWorkout(session.id)
			return
		}
		rememberLiveWorkout(session.id)
		writeLiveSessionSnapshot(getSnapshotStorage(), {
			version: LIVE_SESSION_SNAPSHOT_VERSION,
			authUserId,
			savedAt: Date.now(),
			session,
			...(previousPerformance !== undefined ? { previousPerformance } : {}),
			rest:
				rest.deadline !== null && rest.total > 0
					? { deadline: rest.deadline, total: rest.total, label: rest.label }
					: null,
			lastCompleted,
			folds: Array.from(folds),
			scrollTop: document.querySelector('main')?.scrollTop ?? 0,
		})
	}, [authUserId])

	const { session, previousPerformance, rest, lastCompleted, folds } = state
	useEffect(() => {
		save()
	}, [
		save,
		session,
		previousPerformance,
		rest.deadline,
		rest.total,
		lastCompleted,
		folds,
	])

	useEffect(() => {
		const onHide = () => {
			if (document.visibilityState === 'hidden') save()
		}
		document.addEventListener('visibilitychange', onHide)
		window.addEventListener('pagehide', save)
		return () => {
			document.removeEventListener('visibilitychange', onHide)
			window.removeEventListener('pagehide', save)
		}
	}, [save])
}
