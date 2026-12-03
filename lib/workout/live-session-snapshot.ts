import type {
	PreviousPerformanceResponse,
	WorkoutSession,
} from '@/lib/api/types/workout.type'

import { isSessionId } from './live-workout-launch'

/**
 * LIVE-30: the live workout as this device last showed it.
 *
 * A phone that closes a backgrounded app throws its memory away, and the app
 * keeps no query cache across loads, so coming back used to mean a loading
 * screen while the workout was read again, the rest countdown gone and the
 * screen back at the top. The workout screen now keeps one copy of what it
 * shows in `localStorage` and opens from it at once; the server is asked again
 * straight away (the session read stays `staleTime: 0`) and its answer
 * replaces the copy.
 *
 * It is a picture, not a queue: nothing in it is ever sent to the server, so
 * it is not `OFFLINE-01`. It is one workout of one account, only while that
 * workout is in progress, and it is forgotten when the workout ends, on sign-
 * out, and after `LIVE_SESSION_SNAPSHOT_MAX_AGE_MS`.
 */

export const LIVE_SESSION_SNAPSHOT_KEY = 'ss-live-session'
export const LIVE_SESSION_SNAPSHOT_VERSION = 1
/** The same 48 hours as the cookie, and LIVE-10's abandoned-session threshold. */
export const LIVE_SESSION_SNAPSHOT_MAX_AGE_MS = 48 * 60 * 60 * 1000
/** A clock a little ahead of the one that wrote the copy is still trusted. */
const CLOCK_SKEW_MS = 60 * 1000
/** How often a session read that could not reach the server is tried again. */
export const LIVE_SESSION_REREAD_MS = 15 * 1000

/**
 * LIVE-30: the session read's own interval. A read that failed because the
 * server could not be reached (the phone just woke, a deploy restarted the
 * API) leaves the screen on the device's copy; the query's three retries are
 * over in seconds and the browser never fires `online` for a server that was
 * down, so nothing would read it again until the next set. It is tried again
 * every `LIVE_SESSION_REREAD_MS` until it answers. A refusal (a 4xx: the
 * session is gone or not this member's) is final and is never re-read.
 */
export function liveSessionReReadInterval(state: {
	status: string
	error: unknown
}): number | false {
	if (state.status !== 'error') return false
	const status =
		typeof state.error === 'object' &&
		state.error !== null &&
		'status' in state.error
			? (state.error as { status?: unknown }).status
			: undefined
	if (typeof status === 'number' && status >= 400 && status < 500) return false
	return LIVE_SESSION_REREAD_MS
}

export type SnapshotStorage = Pick<
	Storage,
	'getItem' | 'setItem' | 'removeItem'
>

export interface LiveSessionSnapshot {
	version: typeof LIVE_SESSION_SNAPSHOT_VERSION
	/** The Supabase user the copy belongs to; another account never reads it. */
	authUserId: string
	savedAt: number
	session: WorkoutSession
	/** Absent until it had loaded; `null` is the server's "nothing to compare". */
	previousPerformance?: PreviousPerformanceResponse | null
	/** LIVE-01's running rest, by its absolute deadline. */
	rest: { deadline: number; total: number; label: string } | null
	/** LIVE-14: the set last ticked, which decides the next one in a round. */
	lastCompleted: { exerciseId: string; setNumber: number } | null
	/** The member's own folds and opens (`useCollapsibleExercises`). */
	folds: [string, boolean][]
	/** How far the workout screen was scrolled. */
	scrollTop: number
}

export function getSnapshotStorage(): SnapshotStorage | null {
	try {
		return typeof window === 'undefined' ? null : window.localStorage
	} catch {
		return null
	}
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
	typeof value === 'object' && value !== null && !Array.isArray(value)

const isFiniteNumber = (value: unknown): value is number =>
	typeof value === 'number' && Number.isFinite(value)

function readRest(value: unknown): LiveSessionSnapshot['rest'] {
	if (!isRecord(value)) return null
	const { deadline, total, label } = value
	if (!isFiniteNumber(deadline) || !isFiniteNumber(total) || total <= 0)
		return null
	return { deadline, total, label: typeof label === 'string' ? label : '' }
}

function readLastCompleted(
	value: unknown,
): LiveSessionSnapshot['lastCompleted'] {
	if (!isRecord(value)) return null
	const { exerciseId, setNumber } = value
	if (typeof exerciseId !== 'string' || !isFiniteNumber(setNumber)) return null
	return { exerciseId, setNumber }
}

function readFolds(value: unknown): LiveSessionSnapshot['folds'] {
	if (!Array.isArray(value)) return []
	return value.filter(
		(entry): entry is [string, boolean] =>
			Array.isArray(entry) &&
			entry.length === 2 &&
			typeof entry[0] === 'string' &&
			typeof entry[1] === 'boolean',
	)
}

/**
 * The copy for this workout and this account, or null: another session's,
 * another account's, a finished workout's, an old or a damaged copy is never
 * shown.
 */
export function readLiveSessionSnapshot(
	storage: SnapshotStorage | null,
	{
		sessionId,
		authUserId,
		now,
	}: { sessionId: string; authUserId: string; now: number },
): LiveSessionSnapshot | null {
	let raw: string | null
	try {
		raw = storage?.getItem(LIVE_SESSION_SNAPSHOT_KEY) ?? null
	} catch {
		return null
	}
	if (!raw) return null

	let parsed: unknown
	try {
		parsed = JSON.parse(raw)
	} catch {
		return null
	}
	if (!isRecord(parsed)) return null
	if (parsed.version !== LIVE_SESSION_SNAPSHOT_VERSION) return null
	if (parsed.authUserId !== authUserId) return null

	const { savedAt, session } = parsed
	if (!isFiniteNumber(savedAt)) return null
	if (now - savedAt > LIVE_SESSION_SNAPSHOT_MAX_AGE_MS) return null
	if (savedAt - now > CLOCK_SKEW_MS) return null
	if (!isRecord(session) || session.id !== sessionId) return null
	if (session.status !== 'IN_PROGRESS') return null

	const previous = parsed.previousPerformance
	return {
		version: LIVE_SESSION_SNAPSHOT_VERSION,
		authUserId,
		savedAt,
		session: session as unknown as WorkoutSession,
		...(previous === null || isRecord(previous)
			? {
					previousPerformance:
						previous as unknown as PreviousPerformanceResponse | null,
				}
			: {}),
		rest: readRest(parsed.rest),
		lastCompleted: readLastCompleted(parsed.lastCompleted),
		folds: readFolds(parsed.folds),
		scrollTop:
			isFiniteNumber(parsed.scrollTop) && parsed.scrollTop > 0
				? parsed.scrollTop
				: 0,
	}
}

/** Keeps the copy; a full or refused storage forgets it rather than keep an older one. */
export function writeLiveSessionSnapshot(
	storage: SnapshotStorage | null,
	snapshot: LiveSessionSnapshot,
): void {
	if (!storage) return
	if (snapshot.session.status !== 'IN_PROGRESS') {
		clearLiveSessionSnapshot(storage)
		return
	}
	try {
		storage.setItem(LIVE_SESSION_SNAPSHOT_KEY, JSON.stringify(snapshot))
	} catch {
		clearLiveSessionSnapshot(storage)
	}
}

/** The session the stored copy is of, without trusting the rest of it. */
export function snapshotSessionId(
	storage: SnapshotStorage | null,
): string | null {
	try {
		const raw = storage?.getItem(LIVE_SESSION_SNAPSHOT_KEY)
		if (!raw) return null
		const parsed: unknown = JSON.parse(raw)
		if (!isRecord(parsed) || !isRecord(parsed.session)) return null
		return isSessionId(parsed.session.id) ? parsed.session.id : null
	} catch {
		return null
	}
}

export function clearLiveSessionSnapshot(
	storage: SnapshotStorage | null,
): void {
	try {
		storage?.removeItem(LIVE_SESSION_SNAPSHOT_KEY)
	} catch {
		// Nothing more can be done with a storage that refuses.
	}
}
