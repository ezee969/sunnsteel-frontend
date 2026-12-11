import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'

import { supabaseAuthService } from '@/lib/api/services/supabaseAuthService'
import { sanitizeInternalRedirect } from '@/lib/utils/internal-redirect'
import { logger } from '@/lib/utils/logger'

/**
 * Entrada's four mutations (sign in, sign up, ask for a reset link, set a new
 * password) are never retried (ui-pass lote 10): Supabase's refusals carry no
 * HTTP status, so the app's rule for mutations sent each one three times and
 * a wrong password was said 2.4s late, pushing the form down as it arrived.
 */
const SAY_AT_ONCE = { retry: false } as const

/** Email a password-reset link (FIX-11). */
export const useRequestPasswordReset = () => {
	const t = useTranslations('core.errorMessages')
	return useMutation({
		...SAY_AT_ONCE,
		mutationFn: ({ email }: { email: string }) =>
			supabaseAuthService.requestPasswordReset(email, t),
	})
}

/** Set a new password for the current (recovery) session. */
export const useUpdatePassword = () => {
	const t = useTranslations('core.errorMessages')
	return useMutation({
		...SAY_AT_ONCE,
		mutationFn: ({ password }: { password: string }) =>
			supabaseAuthService.updatePassword(password, t),
	})
}

/**
 * Hook for signing up with email and password
 * Redirects based on verification requirements.
 */
export const useSupabaseSignUp = () => {
	const router = useRouter()
	const t = useTranslations('core.errorMessages')

	return useMutation({
		...SAY_AT_ONCE,
		mutationFn: async ({
			email,
			password,
			name,
			next,
		}: {
			email: string
			password: string
			name: string
			/** Where a new account goes first (SITE-01's hand-off). */
			next?: string
		}) => {
			return await supabaseAuthService.signUp(email, password, name, t, next)
		},
		onSuccess: (data, variables) => {
			if (data.requiresEmailVerification) {
				logger.debug('[auth] signup requires verification')
				router.push('/login?message=verify-email')
				return
			}

			logger.debug('[auth] signup succeeded; redirecting')
			setTimeout(() => {
				router.push(sanitizeInternalRedirect(variables?.next))
			}, 100)
		},
	})
}

/**
 * Hook for signing in with email and password
 */
export const useSupabaseSignIn = () => {
	const router = useRouter()
	const t = useTranslations('core.errorMessages')

	return useMutation({
		...SAY_AT_ONCE,
		mutationFn: async ({
			email,
			password,
		}: {
			email: string
			password: string
			redirectTo?: string
		}) => {
			logger.debug('[auth] login mutation start')
			const result = await supabaseAuthService.signIn(email, password, t)
			logger.debug('[auth] login mutation success', { userId: result.user?.id })
			return result
		},
		onSuccess: (data, variables) => {
			logger.debug('[auth] login onSuccess', { userId: data.user?.id })
			setTimeout(() => {
				const target = sanitizeInternalRedirect(variables?.redirectTo)
				router.push(target)
			}, 300)
		},
		onError: error => {
			logger.error('[auth] login onError', error)
		},
	})
}

/**
 * Hook for signing in with Google
 */
export const useSupabaseGoogleSignIn = () => {
	return useMutation({
		mutationFn: async (callbackUrl?: string) => {
			const result = await supabaseAuthService.signInWithGoogle(callbackUrl)
			window.location.href = result.url
			return result
		},
	})
}

/**
 * Hook for signing out
 */
export const useSupabaseSignOut = () => {
	const router = useRouter()
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: async () => {
			await supabaseAuthService.signOut()
		},
		onSuccess: () => {
			queryClient.clear()
			router.replace('/login')
		},
	})
}
