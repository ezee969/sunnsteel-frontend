import {
	clearLiveSessionSnapshot,
	getSnapshotStorage,
	snapshotSessionId,
} from './live-session-snapshot'
import {
	clearedLiveWorkoutCookie,
	isSessionId,
	liveWorkoutCookie,
	liveWorkoutFromCookies,
} from './live-workout-launch'

/**
 * LIVE-30: what this device remembers about the workout in progress -- the
 * launch cookie (`live-workout-launch.ts`) and the screen's copy
 * (`live-session-snapshot.ts`) -- kept and forgotten together.
 */

const isSecure = () => window.location.protocol === 'https:'

/** A workout is in progress: opening the app goes to it. */
export function rememberLiveWorkout(sessionId: string): void {
	if (typeof document === 'undefined' || !isSessionId(sessionId)) return
	if (liveWorkoutFromCookies(document.cookie) !== sessionId)
		document.cookie = liveWorkoutCookie(sessionId, isSecure())
	// Only one workout is ever in progress; a copy of another one is stale.
	const storage = getSnapshotStorage()
	const copied = snapshotSessionId(storage)
	if (copied && copied !== sessionId) clearLiveSessionSnapshot(storage)
}

/**
 * The workout ended, or the account signed out. With a session id, only what
 * names that session is forgotten, so reading an old workout from history
 * never forgets the one in progress.
 */
export function forgetLiveWorkout(sessionId?: string): void {
	if (typeof document === 'undefined') return
	const named = liveWorkoutFromCookies(document.cookie)
	if (sessionId === undefined || named === sessionId)
		document.cookie = clearedLiveWorkoutCookie(isSecure())
	const storage = getSnapshotStorage()
	const copied = snapshotSessionId(storage)
	if (copied && (sessionId === undefined || copied === sessionId))
		clearLiveSessionSnapshot(storage)
}
