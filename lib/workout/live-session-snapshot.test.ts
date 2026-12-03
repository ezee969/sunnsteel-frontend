import { describe, expect, it } from 'vitest'

import type { WorkoutSession } from '@/lib/api/types/workout.type'

import {
	clearLiveSessionSnapshot,
	LIVE_SESSION_REREAD_MS,
	LIVE_SESSION_SNAPSHOT_KEY,
	LIVE_SESSION_SNAPSHOT_MAX_AGE_MS,
	LIVE_SESSION_SNAPSHOT_VERSION,
	liveSessionReReadInterval,
	type LiveSessionSnapshot,
	readLiveSessionSnapshot,
	snapshotSessionId,
	type SnapshotStorage,
	writeLiveSessionSnapshot,
} from './live-session-snapshot'

const SESSION_ID = '3f2b8c1e-4d5a-4b6c-8d7e-9f0a1b2c3d4e'
const USER = 'auth-user-1'
const NOW = Date.UTC(2026, 11, 3, 18, 0, 0)

function memoryStorage(): SnapshotStorage & { data: Map<string, string> } {
	const data = new Map<string, string>()
	return {
		data,
		getItem: key => data.get(key) ?? null,
		setItem: (key, value) => void data.set(key, value),
		removeItem: key => void data.delete(key),
	}
}

const session = (overrides: Partial<WorkoutSession> = {}) =>
	({
		id: SESSION_ID,
		status: 'IN_PROGRESS',
		routineId: 'routine-1',
		startedAt: new Date(NOW - 30 * 60 * 1000).toISOString(),
		setLogs: [
			{
				routineExerciseId: 'ex-1',
				setNumber: 1,
				reps: 8,
				weight: 100,
				isCompleted: true,
			},
		],
		...overrides,
	}) as unknown as WorkoutSession

const snapshot = (
	overrides: Partial<LiveSessionSnapshot> = {},
): LiveSessionSnapshot => ({
	version: LIVE_SESSION_SNAPSHOT_VERSION,
	authUserId: USER,
	savedAt: NOW - 60 * 1000,
	session: session(),
	previousPerformance: null,
	rest: { deadline: NOW + 90 * 1000, total: 120, label: 'Bench Press' },
	lastCompleted: { exerciseId: 'ex-1', setNumber: 1 },
	folds: [['ex-0', true]],
	scrollTop: 640,
	...overrides,
})

const read = (storage: SnapshotStorage | null, at = NOW) =>
	readLiveSessionSnapshot(storage, {
		sessionId: SESSION_ID,
		authUserId: USER,
		now: at,
	})

describe('the live session snapshot (LIVE-30)', () => {
	it('gives back the workout as the screen left it', () => {
		const storage = memoryStorage()
		writeLiveSessionSnapshot(storage, snapshot())
		expect(read(storage)).toEqual(snapshot())
	})

	it('is never another workout, another account or a finished workout', () => {
		const storage = memoryStorage()
		writeLiveSessionSnapshot(storage, snapshot())
		expect(
			readLiveSessionSnapshot(storage, {
				sessionId: 'another-session',
				authUserId: USER,
				now: NOW,
			}),
		).toBeNull()
		expect(
			readLiveSessionSnapshot(storage, {
				sessionId: SESSION_ID,
				authUserId: 'someone-else',
				now: NOW,
			}),
		).toBeNull()
		storage.data.set(
			LIVE_SESSION_SNAPSHOT_KEY,
			JSON.stringify(snapshot({ session: session({ status: 'COMPLETED' }) })),
		)
		expect(read(storage)).toBeNull()
	})

	it('forgets a workout that ends instead of keeping it', () => {
		const storage = memoryStorage()
		writeLiveSessionSnapshot(storage, snapshot())
		writeLiveSessionSnapshot(
			storage,
			snapshot({ session: session({ status: 'ABORTED' }) }),
		)
		expect(storage.data.has(LIVE_SESSION_SNAPSHOT_KEY)).toBe(false)
	})

	it('is not trusted once it is older than 48 hours, or from the future', () => {
		const storage = memoryStorage()
		writeLiveSessionSnapshot(storage, snapshot({ savedAt: NOW }))
		expect(read(storage, NOW + LIVE_SESSION_SNAPSHOT_MAX_AGE_MS)).not.toBeNull()
		expect(read(storage, NOW + LIVE_SESSION_SNAPSHOT_MAX_AGE_MS + 1)).toBeNull()
		expect(read(storage, NOW - 5 * 60 * 1000)).toBeNull()
	})

	it('survives damage: bad JSON, an old version, odd fields', () => {
		const storage = memoryStorage()
		storage.data.set(LIVE_SESSION_SNAPSHOT_KEY, '{not json')
		expect(read(storage)).toBeNull()
		storage.data.set(
			LIVE_SESSION_SNAPSHOT_KEY,
			JSON.stringify({ ...snapshot(), version: 0 }),
		)
		expect(read(storage)).toBeNull()
		storage.data.set(
			LIVE_SESSION_SNAPSHOT_KEY,
			JSON.stringify({
				...snapshot(),
				rest: { deadline: 'soon', total: 120 },
				lastCompleted: { exerciseId: 7 },
				folds: [['ex-1', true], ['ex-2'], 'x', [3, false]],
				scrollTop: -20,
				previousPerformance: 'none',
			}),
		)
		const restored = read(storage)
		expect(restored?.rest).toBeNull()
		expect(restored?.lastCompleted).toBeNull()
		expect(restored?.folds).toEqual([['ex-1', true]])
		expect(restored?.scrollTop).toBe(0)
		expect(restored && 'previousPerformance' in restored).toBe(false)
		expect(read(null)).toBeNull()
	})

	it('tells which session a copy is of, and forgets it on request', () => {
		const storage = memoryStorage()
		expect(snapshotSessionId(storage)).toBeNull()
		writeLiveSessionSnapshot(storage, snapshot())
		expect(snapshotSessionId(storage)).toBe(SESSION_ID)
		clearLiveSessionSnapshot(storage)
		expect(snapshotSessionId(storage)).toBeNull()
	})

	it('reads the session again while the server cannot be reached, never after a refusal', () => {
		const unreachable = new TypeError('Failed to fetch')
		expect(
			liveSessionReReadInterval({ status: 'error', error: unreachable }),
		).toBe(LIVE_SESSION_REREAD_MS)
		expect(
			liveSessionReReadInterval({ status: 'error', error: { status: 503 } }),
		).toBe(LIVE_SESSION_REREAD_MS)
		expect(
			liveSessionReReadInterval({ status: 'error', error: { status: 404 } }),
		).toBe(false)
		expect(
			liveSessionReReadInterval({ status: 'error', error: { status: 403 } }),
		).toBe(false)
		expect(liveSessionReReadInterval({ status: 'success', error: null })).toBe(
			false,
		)
		expect(liveSessionReReadInterval({ status: 'pending', error: null })).toBe(
			false,
		)
	})

	it('forgets the copy rather than keep an older one when storage refuses', () => {
		const storage = memoryStorage()
		writeLiveSessionSnapshot(storage, snapshot())
		const full: SnapshotStorage = {
			...storage,
			setItem: () => {
				throw new Error('QuotaExceededError')
			},
		}
		writeLiveSessionSnapshot(full, snapshot({ savedAt: NOW }))
		expect(storage.data.has(LIVE_SESSION_SNAPSHOT_KEY)).toBe(false)
	})
})
