/**
 * LIVE-30: opening the installed app lands on the workout in progress.
 *
 * An iPhone that closes a backgrounded home-screen app opens it again at the
 * manifest's `start_url` (`/`), which the middleware used to answer with the
 * dashboard, so a member mid-workout had to find Resume and wait for the
 * workout to load again. The device now carries a small cookie naming the live
 * session while one is in progress, and the middleware sends `/` there.
 *
 * The cookie is a hint, never authority: it holds only a session id, the
 * backend still decides who may read that session, and the app clears it as
 * soon as it learns the workout ended. Pure and free of browser globals, so the
 * middleware (edge) and the page share it.
 */

export const LIVE_WORKOUT_COOKIE = 'ss-live-workout'

/** LIVE-10's threshold: past it, the workout asks to be recovered anyway. */
export const LIVE_WORKOUT_MAX_AGE_SECONDS = 48 * 60 * 60

const WORKOUT_SESSION_PREFIX = '/workouts/sessions/'

/** Session ids are UUIDs; anything else is not put into an address. */
const SESSION_ID = /^[A-Za-z0-9-]{1,64}$/

export const isSessionId = (value: unknown): value is string =>
	typeof value === 'string' && SESSION_ID.test(value)

/** The workout screen, whatever session it shows. */
export const isWorkoutSessionPath = (pathname: string): boolean =>
	pathname.startsWith(WORKOUT_SESSION_PREFIX)

export const workoutSessionPath = (sessionId: string): string =>
	`${WORKOUT_SESSION_PREFIX}${sessionId}`

/** Where `/` sends a signed-in member: the live workout, if the device names one. */
export function liveWorkoutLaunchPath(
	cookieValue: string | undefined,
): string | null {
	return isSessionId(cookieValue) ? workoutSessionPath(cookieValue) : null
}

export function liveWorkoutCookie(sessionId: string, secure: boolean): string {
	return [
		`${LIVE_WORKOUT_COOKIE}=${sessionId}`,
		'Path=/',
		`Max-Age=${LIVE_WORKOUT_MAX_AGE_SECONDS}`,
		'SameSite=Lax',
		...(secure ? ['Secure'] : []),
	].join('; ')
}

export function clearedLiveWorkoutCookie(secure: boolean): string {
	return [
		`${LIVE_WORKOUT_COOKIE}=`,
		'Path=/',
		'Max-Age=0',
		'SameSite=Lax',
		...(secure ? ['Secure'] : []),
	].join('; ')
}

/** The live session a `document.cookie` string names, if any. */
export function liveWorkoutFromCookies(cookies: string): string | null {
	for (const part of cookies.split(';')) {
		const [name, ...rest] = part.trim().split('=')
		if (name !== LIVE_WORKOUT_COOKIE) continue
		const value = rest.join('=')
		return isSessionId(value) ? value : null
	}
	return null
}
