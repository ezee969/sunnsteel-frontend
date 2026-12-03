import type { SupabaseAuthResponse } from '@sunsteel/contracts'
import type { Session } from '@supabase/supabase-js'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { HttpError } from '@/lib/api/services/http-error'

import {
	createAuthSessionController,
	verificationRetryDelay,
} from './auth-session-controller'
import {
	AuthVerificationCancelledError,
	isVerificationUnreachable,
} from './auth-verification-error'

function deferred<T>() {
	let resolve!: (value: T) => void
	let reject!: (reason: Error) => void
	const promise = new Promise<T>((res, rej) => {
		resolve = res
		reject = rej
	})
	return { promise, resolve, reject }
}

function session(id = 'account-a', token = 'token-a'): Session {
	return {
		access_token: token,
		refresh_token: 'refresh-token',
		expires_in: 3600,
		token_type: 'bearer',
		user: {
			id,
			app_metadata: {},
			user_metadata: {},
			aud: 'authenticated',
			created_at: '2026-09-04T00:00:00Z',
		},
	}
}

const profile: SupabaseAuthResponse = {
	user: {
		id: 'backend-a',
		email: 'athlete@example.test',
		name: 'Athlete',
		supabaseUserId: 'account-a',
		weightUnit: 'KG',
	},
}

function setup() {
	const deps = {
		verifyToken: vi.fn().mockResolvedValue(profile),
		invalidateVerification: vi.fn(),
		clearSessionMarker: vi.fn().mockResolvedValue(undefined),
		setSession: vi.fn(),
		setUser: vi.fn(),
		setError: vi.fn(),
		setIsLoading: vi.fn(),
		setSessionCleanupError: vi.fn(),
		setIsSessionCleanupPending: vi.fn(),
		clearQueries: vi.fn(),
		invalidateUser: vi.fn(),
	}
	return { deps, ...createAuthSessionController(deps) }
}

beforeEach(() => vi.useFakeTimers())
afterEach(() => {
	vi.clearAllTimers()
	vi.useRealTimers()
})

describe('auth session events', () => {
	it('allows a later auth event to retry a cancelled verification', async () => {
		const { deps, handleAuthStateChange } = setup()
		deps.verifyToken.mockRejectedValueOnce(new AuthVerificationCancelledError())
		handleAuthStateChange('INITIAL_SESSION', session())
		await vi.runAllTimersAsync()
		handleAuthStateChange('SIGNED_IN', session())
		await vi.runAllTimersAsync()
		expect(deps.verifyToken).toHaveBeenCalledTimes(2)
		expect(deps.setUser).toHaveBeenCalledWith(profile.user)
		expect(deps.setError).not.toHaveBeenCalledWith(expect.any(Error))
	})

	it('returns synchronously and enables data before deferred verification', async () => {
		const { deps, handleAuthStateChange } = setup()
		const current = session()
		expect(handleAuthStateChange('INITIAL_SESSION', current)).toBeUndefined()
		expect(deps.setSession).toHaveBeenCalledWith(current)
		expect(deps.setIsLoading).toHaveBeenCalledWith(false)
		expect(deps.verifyToken).not.toHaveBeenCalled()
		await vi.runAllTimersAsync()
		expect(deps.setUser).toHaveBeenCalledWith(profile.user)
		expect(deps.invalidateUser).not.toHaveBeenCalled()
	})

	it('waits for cookie cleanup before publishing an initial null session', async () => {
		const { deps, handleAuthStateChange } = setup()
		const cleanup = deferred<void>()
		deps.clearSessionMarker.mockReturnValue(cleanup.promise)
		handleAuthStateChange('INITIAL_SESSION', null)
		await vi.runAllTimersAsync()
		expect(deps.setSession).not.toHaveBeenCalled()
		expect(deps.setIsLoading).not.toHaveBeenCalled()
		cleanup.resolve()
		await vi.runAllTimersAsync()
		expect(deps.setSession).toHaveBeenCalledWith(null)
		expect(deps.setIsLoading).toHaveBeenCalledWith(false)
	})

	it('keeps the old session hidden and offers a retry when cleanup fails', async () => {
		const { deps, handleAuthStateChange, retrySessionCleanup } = setup()
		const failure = new Error('Network unavailable')
		deps.clearSessionMarker
			.mockRejectedValueOnce(failure)
			.mockResolvedValueOnce(undefined)

		handleAuthStateChange('SIGNED_OUT', null)
		expect(deps.clearQueries).toHaveBeenCalledTimes(1)
		expect(deps.setUser).toHaveBeenCalledWith(null)
		expect(deps.setIsSessionCleanupPending).toHaveBeenCalledWith(true)
		await vi.runAllTimersAsync()

		expect(deps.setSession).not.toHaveBeenCalledWith(null)
		expect(deps.setSessionCleanupError).toHaveBeenCalledWith(failure)
		expect(deps.setIsSessionCleanupPending).toHaveBeenLastCalledWith(false)

		retrySessionCleanup()
		expect(deps.setSessionCleanupError).toHaveBeenLastCalledWith(null)
		expect(deps.setIsSessionCleanupPending).toHaveBeenLastCalledWith(true)
		await vi.runAllTimersAsync()

		expect(deps.clearSessionMarker).toHaveBeenCalledTimes(2)
		expect(deps.setSession).toHaveBeenCalledWith(null)
		expect(deps.setSessionCleanupError).toHaveBeenLastCalledWith(null)
		expect(deps.setIsSessionCleanupPending).toHaveBeenLastCalledWith(false)
	})

	it('ignores repeated sign-in notifications while pending and after success', async () => {
		const { deps, handleAuthStateChange } = setup()
		const verification = deferred<SupabaseAuthResponse>()
		deps.verifyToken.mockReturnValue(verification.promise)
		handleAuthStateChange('INITIAL_SESSION', session())
		handleAuthStateChange('SIGNED_IN', session())
		await vi.runAllTimersAsync()
		handleAuthStateChange('SIGNED_IN', session())
		verification.resolve(profile)
		await vi.runAllTimersAsync()
		handleAuthStateChange('SIGNED_IN', session())
		await vi.runAllTimersAsync()
		expect(deps.verifyToken).toHaveBeenCalledTimes(1)
		expect(deps.invalidateUser).not.toHaveBeenCalled()
	})

	it('updates a refreshed token without re-verifying an established profile', async () => {
		const { deps, handleAuthStateChange } = setup()
		handleAuthStateChange('INITIAL_SESSION', session())
		await vi.runAllTimersAsync()
		const refreshed = session('account-a', 'new-token')
		handleAuthStateChange('TOKEN_REFRESHED', refreshed)
		await vi.runAllTimersAsync()
		expect(deps.setSession).toHaveBeenLastCalledWith(refreshed)
		expect(deps.verifyToken).toHaveBeenCalledTimes(1)
	})

	it('ignores an old token failure when a refreshed token is being verified', async () => {
		const { deps, handleAuthStateChange } = setup()
		const old = deferred<SupabaseAuthResponse>()
		deps.verifyToken.mockReturnValueOnce(old.promise)
		handleAuthStateChange('INITIAL_SESSION', session())
		await vi.runAllTimersAsync()
		handleAuthStateChange('TOKEN_REFRESHED', session('account-a', 'new-token'))
		await vi.runAllTimersAsync()
		old.reject(new Error('Expired token'))
		await vi.runAllTimersAsync()
		expect(deps.setUser).toHaveBeenLastCalledWith(profile.user)
		expect(deps.clearSessionMarker).not.toHaveBeenCalled()
		expect(deps.setError).not.toHaveBeenCalledWith(expect.any(Error))
	})

	it.each(['resolve', 'reject'] as const)(
		'ignores late verification %s after logout',
		async outcome => {
			const { deps, handleAuthStateChange } = setup()
			const old = deferred<SupabaseAuthResponse>()
			deps.verifyToken.mockReturnValue(old.promise)
			handleAuthStateChange('INITIAL_SESSION', session())
			await vi.runAllTimersAsync()
			handleAuthStateChange('SIGNED_OUT', null)
			expect(deps.invalidateVerification).toHaveBeenCalledTimes(1)
			await vi.runAllTimersAsync()
			if (outcome === 'resolve') old.resolve(profile)
			else old.reject(new Error('Old request failed'))
			await vi.runAllTimersAsync()
			expect(deps.setSession).toHaveBeenLastCalledWith(null)
			expect(deps.setUser).toHaveBeenLastCalledWith(null)
			expect(deps.setUser).not.toHaveBeenCalledWith(profile.user)
			expect(deps.clearSessionMarker).toHaveBeenCalledTimes(1)
			expect(deps.setError).not.toHaveBeenCalledWith(expect.any(Error))
		},
	)

	it('clears the old account cache and ignores its profile on account switching', async () => {
		const { deps, handleAuthStateChange } = setup()
		const old = deferred<SupabaseAuthResponse>()
		const newProfile = {
			user: { ...profile.user, id: 'backend-b', supabaseUserId: 'account-b' },
		}
		deps.verifyToken
			.mockReturnValueOnce(old.promise)
			.mockResolvedValueOnce(newProfile)
		handleAuthStateChange('INITIAL_SESSION', session())
		await vi.runAllTimersAsync()
		handleAuthStateChange('SIGNED_IN', session('account-b', 'token-b'))
		expect(deps.clearQueries).toHaveBeenCalledTimes(1)
		expect(deps.setUser).toHaveBeenCalledWith(null)
		await vi.runAllTimersAsync()
		old.resolve(profile)
		await vi.runAllTimersAsync()
		expect(deps.setUser).toHaveBeenLastCalledWith(newProfile.user)
		expect(deps.setUser).not.toHaveBeenCalledWith(profile.user)
	})

	it('waits for marker cleanup before publishing a verification error', async () => {
		const { deps, handleAuthStateChange } = setup()
		const cleanup = deferred<void>()
		const failure = new Error('Verification failed')
		deps.verifyToken.mockRejectedValue(failure)
		deps.clearSessionMarker.mockReturnValue(cleanup.promise)
		handleAuthStateChange('INITIAL_SESSION', session())
		await vi.runAllTimersAsync()
		expect(deps.setError).not.toHaveBeenCalledWith(failure)
		cleanup.resolve()
		await vi.runAllTimersAsync()
		expect(deps.setError).toHaveBeenLastCalledWith(failure)
	})

	it('can retry marker cleanup after token verification fails', async () => {
		const { deps, handleAuthStateChange, retrySessionCleanup } = setup()
		const verificationFailure = new Error('Verification failed')
		const cleanupFailure = new Error('Network unavailable')
		deps.verifyToken.mockRejectedValue(verificationFailure)
		deps.clearSessionMarker
			.mockRejectedValueOnce(cleanupFailure)
			.mockResolvedValueOnce(undefined)

		handleAuthStateChange('INITIAL_SESSION', session())
		await vi.runAllTimersAsync()
		expect(deps.setSessionCleanupError).toHaveBeenCalledWith(cleanupFailure)
		expect(deps.setError).not.toHaveBeenCalledWith(verificationFailure)

		retrySessionCleanup()
		await vi.runAllTimersAsync()
		expect(deps.setError).toHaveBeenCalledWith(verificationFailure)
		expect(deps.setSessionCleanupError).toHaveBeenLastCalledWith(null)
	})

	it('does not let an older logout cleanup erase a new sign-in', async () => {
		const { deps, handleAuthStateChange } = setup()
		const cleanup = deferred<void>()
		deps.clearSessionMarker.mockReturnValue(cleanup.promise)
		handleAuthStateChange('SIGNED_OUT', null)
		await vi.runAllTimersAsync()
		const next = session('account-b', 'token-b')
		handleAuthStateChange('SIGNED_IN', next)
		await vi.runAllTimersAsync()
		cleanup.resolve()
		await vi.runAllTimersAsync()
		expect(deps.setSession).toHaveBeenLastCalledWith(next)
		expect(deps.setSession).not.toHaveBeenCalledWith(null)
	})

	it('refreshes verification and user data for an explicit user update', async () => {
		const { deps, handleAuthStateChange } = setup()
		handleAuthStateChange('INITIAL_SESSION', session())
		await vi.runAllTimersAsync()
		handleAuthStateChange('USER_UPDATED', session())
		await vi.runAllTimersAsync()
		expect(deps.invalidateVerification).toHaveBeenCalledTimes(1)
		expect(deps.invalidateUser).toHaveBeenCalledTimes(1)
		expect(deps.verifyToken).toHaveBeenCalledTimes(2)
	})

	it('cancels scheduled verification on cleanup', async () => {
		const { deps, handleAuthStateChange, dispose } = setup()
		handleAuthStateChange('INITIAL_SESSION', session())
		dispose()
		await vi.runAllTimersAsync()
		expect(deps.verifyToken).not.toHaveBeenCalled()
	})

	it('does not publish an in-flight response after cleanup', async () => {
		const { deps, handleAuthStateChange, dispose } = setup()
		const pending = deferred<SupabaseAuthResponse>()
		deps.verifyToken.mockReturnValue(pending.promise)
		handleAuthStateChange('INITIAL_SESSION', session())
		await vi.runAllTimersAsync()
		dispose()
		pending.resolve(profile)
		await vi.runAllTimersAsync()
		expect(deps.setUser).not.toHaveBeenCalled()
	})
})

describe('a backend that cannot be reached (LIVE-30)', () => {
	it('tells a lost connection, a timeout or a failing server from a refusal', () => {
		expect(isVerificationUnreachable(new TypeError('Failed to fetch'))).toBe(
			true,
		)
		expect(isVerificationUnreachable(new TypeError('Load failed'))).toBe(true)
		for (const status of [500, 502, 503, 408, 429])
			expect(isVerificationUnreachable(new HttpError('x', status))).toBe(true)
		for (const status of [400, 401, 403, 409])
			expect(isVerificationUnreachable(new HttpError('x', status))).toBe(false)
		expect(isVerificationUnreachable(new Error('Verification failed'))).toBe(
			false,
		)
	})

	it.each([
		['no connection', new TypeError('Failed to fetch')],
		['a failing server', new HttpError('Bad gateway', 502)],
	])(
		'keeps the session through %s and verifies again later',
		async (_, failure) => {
			const { deps, handleAuthStateChange } = setup()
			deps.verifyToken
				.mockRejectedValueOnce(failure)
				.mockRejectedValueOnce(failure)
				.mockResolvedValueOnce(profile)
			handleAuthStateChange('INITIAL_SESSION', session())
			await vi.advanceTimersByTimeAsync(0)
			expect(deps.verifyToken).toHaveBeenCalledTimes(1)
			// Nothing is torn down: no Login, no cleared marker, no dropped cache.
			expect(deps.setSession).toHaveBeenLastCalledWith(session())
			expect(deps.clearSessionMarker).not.toHaveBeenCalled()
			expect(deps.clearQueries).not.toHaveBeenCalled()
			expect(deps.setError).not.toHaveBeenCalledWith(expect.any(Error))

			await vi.advanceTimersByTimeAsync(verificationRetryDelay(0))
			expect(deps.verifyToken).toHaveBeenCalledTimes(2)
			await vi.advanceTimersByTimeAsync(verificationRetryDelay(1))
			expect(deps.verifyToken).toHaveBeenCalledTimes(3)
			expect(deps.setUser).toHaveBeenLastCalledWith(profile.user)
			expect(deps.clearSessionMarker).not.toHaveBeenCalled()
		},
	)

	it('does not start a second verification for the same token while retrying', async () => {
		const { deps, handleAuthStateChange } = setup()
		deps.verifyToken.mockRejectedValueOnce(new TypeError('Failed to fetch'))
		handleAuthStateChange('INITIAL_SESSION', session())
		await vi.advanceTimersByTimeAsync(0)
		handleAuthStateChange('SIGNED_IN', session())
		await vi.advanceTimersByTimeAsync(0)
		expect(deps.verifyToken).toHaveBeenCalledTimes(1)
		await vi.advanceTimersByTimeAsync(verificationRetryDelay(0))
		expect(deps.verifyToken).toHaveBeenCalledTimes(2)
		expect(deps.setUser).toHaveBeenLastCalledWith(profile.user)
	})

	it('stops retrying an old token once a refreshed one takes over, and on sign-out', async () => {
		const { deps, handleAuthStateChange } = setup()
		deps.verifyToken
			.mockRejectedValueOnce(new TypeError('Failed to fetch'))
			.mockResolvedValueOnce(profile)
		handleAuthStateChange('INITIAL_SESSION', session())
		await vi.advanceTimersByTimeAsync(0)
		handleAuthStateChange('TOKEN_REFRESHED', session('account-a', 'new-token'))
		await vi.advanceTimersByTimeAsync(0)
		expect(deps.verifyToken).toHaveBeenLastCalledWith('new-token')
		await vi.advanceTimersByTimeAsync(VERY_LONG)
		expect(deps.verifyToken).toHaveBeenCalledTimes(2)

		const signedOut = setup()
		signedOut.deps.verifyToken.mockRejectedValue(
			new TypeError('Failed to fetch'),
		)
		signedOut.handleAuthStateChange('INITIAL_SESSION', session())
		await vi.advanceTimersByTimeAsync(0)
		signedOut.handleAuthStateChange('SIGNED_OUT', null)
		await vi.advanceTimersByTimeAsync(VERY_LONG)
		expect(signedOut.deps.verifyToken).toHaveBeenCalledTimes(1)
	})

	it('still ends the session when the backend refuses the token', async () => {
		const { deps, handleAuthStateChange } = setup()
		const refusal = new HttpError('Invalid token', 401)
		deps.verifyToken.mockRejectedValue(refusal)
		handleAuthStateChange('INITIAL_SESSION', session())
		await vi.runAllTimersAsync()
		expect(deps.verifyToken).toHaveBeenCalledTimes(1)
		expect(deps.clearSessionMarker).toHaveBeenCalledTimes(1)
		expect(deps.setError).toHaveBeenLastCalledWith(refusal)
	})

	it('backs off to every half minute', () => {
		expect([0, 1, 2, 3, 4, 9].map(verificationRetryDelay)).toEqual([
			2000, 4000, 8000, 16000, 30000, 30000,
		])
	})
})

const VERY_LONG = 10 * 60 * 1000
