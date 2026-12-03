import { describe, expect, it } from 'vitest'

import {
	clearedLiveWorkoutCookie,
	isSessionId,
	isWorkoutSessionPath,
	LIVE_WORKOUT_COOKIE,
	LIVE_WORKOUT_MAX_AGE_SECONDS,
	liveWorkoutCookie,
	liveWorkoutFromCookies,
	liveWorkoutLaunchPath,
} from './live-workout-launch'

const ID = '3f2b8c1e-4d5a-4b6c-8d7e-9f0a1b2c3d4e'

describe('the live workout launch (LIVE-30)', () => {
	it('opens the workout a valid id names, and nothing else', () => {
		expect(liveWorkoutLaunchPath(ID)).toBe(`/workouts/sessions/${ID}`)
		for (const value of [
			undefined,
			'',
			'../settings',
			'a/b',
			'x'.repeat(65),
			'id%2F..',
			'id?next=/login',
		])
			expect(liveWorkoutLaunchPath(value)).toBeNull()
		expect(isSessionId(42)).toBe(false)
	})

	it('writes a cookie for the whole site that outlives the app for 48 hours', () => {
		expect(liveWorkoutCookie(ID, false)).toBe(
			`${LIVE_WORKOUT_COOKIE}=${ID}; Path=/; Max-Age=${LIVE_WORKOUT_MAX_AGE_SECONDS}; SameSite=Lax`,
		)
		expect(liveWorkoutCookie(ID, true)).toMatch(/; Secure$/)
		expect(LIVE_WORKOUT_MAX_AGE_SECONDS).toBe(172800)
		expect(clearedLiveWorkoutCookie(true)).toBe(
			`${LIVE_WORKOUT_COOKIE}=; Path=/; Max-Age=0; SameSite=Lax; Secure`,
		)
	})

	it('reads the live session back out of document.cookie', () => {
		expect(
			liveWorkoutFromCookies(`ss-locale=es; ${LIVE_WORKOUT_COOKIE}=${ID}`),
		).toBe(ID)
		expect(liveWorkoutFromCookies('ss-locale=es')).toBeNull()
		expect(liveWorkoutFromCookies(`${LIVE_WORKOUT_COOKIE}=`)).toBeNull()
		expect(liveWorkoutFromCookies(`${LIVE_WORKOUT_COOKIE}=../x`)).toBeNull()
	})

	it('knows the workout screen by its address', () => {
		expect(isWorkoutSessionPath(`/workouts/sessions/${ID}`)).toBe(true)
		expect(isWorkoutSessionPath('/workouts')).toBe(false)
		expect(isWorkoutSessionPath('/workouts/history')).toBe(false)
		expect(isWorkoutSessionPath('/dashboard')).toBe(false)
	})
})
