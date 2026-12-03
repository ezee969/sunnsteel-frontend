'use client'

import type { Session } from '@supabase/supabase-js'
import { useQueryClient } from '@tanstack/react-query'
import {
	createContext,
	ReactNode,
	useCallback,
	useContext,
	useEffect,
	useRef,
	useState,
} from 'react'

import type { AuthResponse } from '@/lib/api/services/supabaseAuthService'
import { supabaseAuthService } from '@/lib/api/services/supabaseAuthService'
import { createAuthSessionController } from '@/lib/auth/auth-session-controller'
import { supabase } from '@/lib/supabase/client'
import { logger } from '@/lib/utils/logger'
import { forgetSplash, getSplashStorage } from '@/lib/utils/splash-session'
import { forgetLiveWorkout } from '@/lib/workout/live-workout-device'

interface SupabaseAuthContextType {
	isAuthenticated: boolean
	isLoading: boolean
	session: Session | null
	user: AuthResponse['user'] | null
	error: Error | null
	isSessionCleanupPending: boolean
	sessionCleanupError: Error | null
	retrySessionCleanup: () => void
}

const SupabaseAuthContext = createContext<SupabaseAuthContextType>({
	isAuthenticated: false,
	isLoading: true,
	session: null,
	user: null,
	error: null,
	isSessionCleanupPending: false,
	sessionCleanupError: null,
	retrySessionCleanup: () => {},
})

export const SupabaseAuthProvider = ({ children }: { children: ReactNode }) => {
	const queryClient = useQueryClient()
	const [session, setSession] = useState<Session | null>(null)
	const [user, setUser] = useState<AuthResponse['user'] | null>(null)
	const [isLoading, setIsLoading] = useState(true)
	const [error, setError] = useState<Error | null>(null)
	const [isSessionCleanupPending, setIsSessionCleanupPending] = useState(false)
	const [sessionCleanupError, setSessionCleanupError] = useState<Error | null>(
		null,
	)
	const controllerRef = useRef<ReturnType<
		typeof createAuthSessionController
	> | null>(null)
	const retrySessionCleanup = useCallback(() => {
		controllerRef.current?.retrySessionCleanup()
	}, [])

	useEffect(() => {
		const controller = createAuthSessionController({
			verifyToken: token => supabaseAuthService.verifyToken(token),
			invalidateVerification: () =>
				supabaseAuthService.invalidateVerification(),
			clearSessionMarker: () => supabaseAuthService.clearSessionMarker(),
			setSession,
			setUser,
			setError,
			setIsLoading,
			setSessionCleanupError,
			setIsSessionCleanupPending,
			clearQueries: () => queryClient.clear(),
			invalidateUser: () => {
				void queryClient.invalidateQueries({ queryKey: ['user'] })
			},
		})
		controllerRef.current = controller
		// INITIAL_SESSION remains the sole source of startup session state.
		const {
			data: { subscription },
		} = supabase.auth.onAuthStateChange((event, session) => {
			logger.debug('[auth] state change', event, {
				hasSession: !!session,
				userId: session?.user?.id,
			})
			controller.handleAuthStateChange(event, session)
		})

		return () => {
			controllerRef.current = null
			controller.dispose()
			subscription.unsubscribe()
		}
	}, [queryClient])

	// A known signed-out state (never the loading one) forgets the splash, so
	// the next sign-in in this tab plays it again, and the device's copy of a
	// live workout (LIVE-30), which belongs to the account that signed out.
	useEffect(() => {
		if (isLoading || session) return
		forgetSplash(getSplashStorage())
		forgetLiveWorkout()
	}, [isLoading, session])

	const value = {
		// isAuthenticated requires both a Supabase session AND a verified backend user profile
		isAuthenticated: !!session && !!user,
		isLoading,
		session,
		user,
		error,
		isSessionCleanupPending,
		sessionCleanupError,
		retrySessionCleanup,
	}

	return (
		<SupabaseAuthContext.Provider value={value}>
			{children}
		</SupabaseAuthContext.Provider>
	)
}

export const useSupabaseAuth = () => {
	const context = useContext(SupabaseAuthContext)
	if (context === undefined) {
		throw new Error(
			'useSupabaseAuth must be used within a SupabaseAuthProvider',
		)
	}
	return context
}
