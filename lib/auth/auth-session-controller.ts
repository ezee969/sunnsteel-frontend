import type { AuthChangeEvent, Session } from '@supabase/supabase-js'

import type { AuthResponse } from '@/lib/api/services/supabaseAuthService'

import {
	AuthVerificationCancelledError,
	isVerificationUnreachable,
} from './auth-verification-error'

/**
 * LIVE-30: a verification the backend could not answer is tried again, sooner
 * at first and then every half minute, until it is answered or a newer auth
 * event takes over.
 */
const VERIFY_RETRY_BASE_MS = 2_000
const VERIFY_RETRY_MAX_MS = 30_000
export const verificationRetryDelay = (retry: number): number =>
	Math.min(VERIFY_RETRY_BASE_MS * 2 ** retry, VERIFY_RETRY_MAX_MS)

interface AuthSessionDependencies {
	verifyToken: (token: string) => Promise<AuthResponse>
	invalidateVerification: () => void
	clearSessionMarker: () => Promise<void>
	setSession: (session: Session | null) => void
	setUser: (user: AuthResponse['user'] | null) => void
	setError: (error: Error | null) => void
	setIsLoading: (loading: boolean) => void
	setSessionCleanupError: (error: Error | null) => void
	setIsSessionCleanupPending: (pending: boolean) => void
	clearQueries: () => void
	invalidateUser: () => void
}

/** Auth event orchestration, independent of React so races can be tested in Node. */
export function createAuthSessionController(deps: AuthSessionDependencies) {
	let accountId: string | null | undefined
	let generation = 0
	let disposed = false
	let verified = false
	let pendingToken: string | null = null
	let cleanupSuccess: (() => void) | null = null
	const timers = new Set<ReturnType<typeof setTimeout>>()

	const isCurrent = (version: number) => !disposed && generation === version

	async function clearSessionMarker(version: number, onSuccess: () => void) {
		try {
			await deps.clearSessionMarker()
			if (!isCurrent(version)) return
			cleanupSuccess = null
			deps.setSessionCleanupError(null)
			deps.setIsSessionCleanupPending(false)
			onSuccess()
		} catch (error) {
			if (!isCurrent(version)) return
			cleanupSuccess = onSuccess
			deps.setSessionCleanupError(
				error instanceof Error ? error : new Error(String(error)),
			)
			deps.setIsSessionCleanupPending(false)
			deps.setIsLoading(false)
		}
	}

	function startSessionMarkerCleanup(version: number, onSuccess: () => void) {
		cleanupSuccess = onSuccess
		deps.clearQueries()
		deps.setUser(null)
		deps.setSessionCleanupError(null)
		deps.setIsSessionCleanupPending(true)
		schedule(version, () => clearSessionMarker(version, onSuccess))
	}

	function schedule(version: number, work: () => Promise<void>, delay = 0) {
		// Never return an async callback to Supabase or run refresh-triggering
		// work under its auth lock. Pending work is cancelled on effect cleanup.
		const timer = setTimeout(() => {
			timers.delete(timer)
			if (isCurrent(version)) void work()
		}, delay)
		timers.add(timer)
	}

	function verify(
		version: number,
		event: AuthChangeEvent,
		session: Session,
		retry: number,
	) {
		schedule(
			version,
			async () => {
				try {
					if (event === 'USER_UPDATED' && retry === 0) deps.invalidateUser()
					const profile = await deps.verifyToken(session.access_token)
					if (!isCurrent(version)) return
					verified = true
					pendingToken = null
					deps.setUser(profile.user)
				} catch (error) {
					if (!isCurrent(version)) return
					if (isVerificationUnreachable(error)) {
						// LIVE-30: the backend could not be asked, which says nothing
						// about the session. It stands -- no marker cleared, no cache
						// dropped, no Login -- and the question is asked again. The
						// token stays pending, so a repeated sign-in event for it does
						// not start a second verification.
						verify(version, event, session, retry + 1)
						return
					}
					verified = false
					pendingToken = null
					if (error instanceof AuthVerificationCancelledError) return
					const verificationError =
						error instanceof Error ? error : new Error(String(error))
					startSessionMarkerCleanup(version, () => {
						deps.setError(verificationError)
						deps.setIsLoading(false)
					})
				}
			},
			retry === 0 ? 0 : verificationRetryDelay(retry - 1),
		)
	}

	function handleAuthStateChange(
		event: AuthChangeEvent,
		session: Session | null,
	) {
		if (disposed) return

		const nextAccountId = session?.user.id ?? null
		const accountChanged =
			accountId !== undefined && accountId !== nextAccountId
		accountId = nextAccountId

		if (!session) {
			const version = ++generation
			verified = false
			pendingToken = null
			// Invalidate synchronously: an older /verify must not restore the cookie.
			deps.invalidateVerification()
			startSessionMarkerCleanup(version, () => {
				// TD-21: clear the marker BEFORE exposing a null session to any render.
				deps.setError(null)
				deps.setSession(null)
				deps.setIsLoading(false)
			})
			return
		}

		cleanupSuccess = null
		deps.setSessionCleanupError(null)
		deps.setIsSessionCleanupPending(false)

		if (accountChanged) {
			verified = false
			pendingToken = null
			deps.invalidateVerification()
			deps.clearQueries()
			deps.setUser(null)
		}

		deps.setSession(session)
		// TD-18: protected data queries start before backend verification finishes.
		deps.setIsLoading(false)

		if (
			(event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED') &&
			(verified || pendingToken === session.access_token)
		) {
			return
		}

		if (event === 'USER_UPDATED') {
			deps.invalidateVerification()
		}

		const version = ++generation
		pendingToken = session.access_token
		deps.setError(null)
		verify(version, event, session, 0)
	}

	return {
		handleAuthStateChange,
		retrySessionCleanup() {
			if (disposed || !cleanupSuccess) return
			const onSuccess = cleanupSuccess
			const version = ++generation
			startSessionMarkerCleanup(version, onSuccess)
		},
		dispose() {
			disposed = true
			generation++
			for (const timer of timers) clearTimeout(timer)
			timers.clear()
		},
	}
}
