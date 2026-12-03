export class AuthVerificationCancelledError extends Error {
	constructor() {
		super('Authentication changed while verification was pending')
		this.name = 'AuthVerificationCancelledError'
	}
}

/**
 * LIVE-30: whether a verification failed because the backend could not be
 * asked -- no connection (a `fetch` that cannot reach the server rejects with
 * a `TypeError` in every browser), a timeout, a rate limit or the server
 * failing -- rather than because it refused the token. Only a refusal ends
 * the session: the backend verifies the token on every request anyway (TD-18),
 * so a phone reopening the app with poor signal must not be signed out.
 */
export function isVerificationUnreachable(error: unknown): boolean {
	if (error instanceof TypeError) return true
	const status =
		typeof error === 'object' && error !== null && 'status' in error
			? (error as { status?: unknown }).status
			: undefined
	return (
		typeof status === 'number' &&
		(status >= 500 || status === 408 || status === 429)
	)
}
