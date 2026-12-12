'use client'

import { Dumbbell } from 'lucide-react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'
import React, { ReactNode, Suspense, useEffect, useState } from 'react'

import { MAIN_CONTENT_ID } from '@/components/layout/main-content'
import { SkipLink } from '@/components/layout/skip-link'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { TopProgressBar } from '@/components/ui/top-progress-bar'
import { InitialLoadAnimation } from '@/features/initial-load-animation/InitialLoadAnimation'
import { BottomNav } from '@/features/shell/components/BottomNav'
import Header from '@/features/shell/components/Header'
import Sidebar from '@/features/shell/components/Sidebar'
import { ConnectionStatus } from '@/features/shell/connection-status'
import { LocaleSync } from '@/features/shell/locale-sync'
import { ObservabilityUser } from '@/features/shell/observability-user'
import { RealtimeSync } from '@/features/shell/realtime-sync'
import { StaleSessionRecoveryDialog } from '@/features/workout/stale-session-recovery-dialog'
import { useDeviceLiveWorkout } from '@/hooks/use-live-session-resume'
import { useSidebar } from '@/hooks/use-sidebar'
import { useActiveSession } from '@/lib/api/hooks/useWorkoutSession'
import { cn } from '@/lib/utils'
import { runningHeadKey } from '@/lib/utils/running-head'
import {
	forgetLiveWorkout,
	rememberLiveWorkout,
} from '@/lib/workout/live-workout-device'
import { useSupabaseAuth } from '@/providers/supabase-auth-provider'

interface DashboardLayoutProps {
	children: ReactNode
}

/**
 * The signed-in shell. The group's `layout.tsx` gives it the app's messages
 * (SITE-01: the root layout carries `core` only).
 */
export function ProtectedShell({ children }: DashboardLayoutProps) {
	const pathname = usePathname()
	const router = useRouter()
	const t = useTranslations('shell')
	const {
		session,
		user,
		error: authError,
		isLoading,
		isSessionCleanupPending,
		sessionCleanupError,
		retrySessionCleanup,
	} = useSupabaseAuth()
	const {
		isSidebarOpen,
		setIsSidebarOpen,
		isMobile,
		isMobileMenuOpen,
		setIsMobileMenuOpen,
	} = useSidebar()

	// Determine active nav based on current pathname. A route without a sidebar
	// item resolves to '', which marks nothing - `Sidebar` hides the marker for
	// an id outside its list. The old 'dashboard' fallback marked Dashboard as
	// the current page, `aria-current` included, on /profile and /search (TD-40).
	const getActiveNavFromPath = (path: string) => {
		if (path.startsWith('/dashboard')) return 'dashboard'
		if (path.startsWith('/workouts/history')) return 'history'
		if (path.startsWith('/workouts')) return 'workouts'
		// Before '/routines': discovery has its own sidebar entry (ROUT-07),
		// and the prefix check would otherwise mark Routines as the current
		// page while standing on Discover.
		if (path.startsWith('/routines/discover')) return 'discover-routines'
		if (path.startsWith('/routines')) return 'routines'
		if (path.startsWith('/progress')) return 'progress'
		if (path.startsWith('/exercises')) return 'exercises'
		if (path.startsWith('/schedule')) return 'schedule'
		if (path.startsWith('/achievements')) return 'achievements'
		if (path.startsWith('/notifications')) return 'notifications'
		if (path.startsWith('/messages')) return 'messages'
		if (path.startsWith('/activity')) return 'activity'
		if (path.startsWith('/moderation')) return 'moderation'
		if (path.startsWith('/settings')) return 'settings'
		return ''
	}

	// The running head (§26.2, §36): only inside a section, never on a page
	// whose masthead already names it.
	const runningHead = runningHeadKey(pathname)

	const [activeNav, setActiveNav] = useState(() =>
		getActiveNavFromPath(pathname),
	)
	const { data: activeSession, dataUpdatedAt: activeSessionAnsweredAt } =
		useActiveSession()
	// LIVE-30: while a workout is in progress, opening the app goes to it
	// (the middleware reads the device's cookie at `/`); once the server says
	// none is, the device forgets it.
	useEffect(() => {
		if (!activeSessionAnsweredAt) return
		if (activeSession?.id) rememberLiveWorkout(activeSession.id)
		else forgetLiveWorkout()
	}, [activeSession?.id, activeSessionAnsweredAt])
	// ui-pass lote 13 (component 26): until the server answers, the band
	// follows the workout the device knows of, so it is there from the shell's
	// first frame and no page moves down when the answer arrives (0.0626 at
	// 390 before). The answer decides: none in progress, and the band goes.
	const deviceWorkoutId = useDeviceLiveWorkout()
	const liveWorkoutId = activeSessionAnsweredAt
		? activeSession?.id
		: deviceWorkoutId
	const [isNavActive, setIsNavActive] = useState(false)

	const isOnSessionPage = pathname.startsWith('/workouts/sessions/')
	// ui-pass lote 13: the band steps aside on its own workout's screen only.
	// A past session opened at the live address passes to History (logic 1),
	// and the band stays across that step rather than leaving and coming back.
	const isOnLiveWorkout =
		!!liveWorkoutId && pathname === `/workouts/sessions/${liveWorkoutId}`

	// Client-side protection for all routes under (protected).
	// The Supabase session alone decides whether we stay: it is what authorizes
	// every API request. The backend verification is only allowed to kick us out
	// when it has actually failed (expired token, account conflict) — waiting for
	// it to succeed would put a round trip in front of the first render (TD-18).
	useEffect(() => {
		if (isLoading) return
		if (!session || (authError && !user)) {
			router.replace('/login')
		}
	}, [session, user, authError, isLoading, router])

	// Update activeNav when pathname changes and stop progress once the route resolves
	useEffect(() => {
		setActiveNav(getActiveNavFromPath(pathname))
		// Finish navigation progress shortly after route resolves
		const done = setTimeout(() => setIsNavActive(false), 300)
		return () => clearTimeout(done)
	}, [pathname])

	// Route chunks are pulled in by next/link prefetch and by the per-component
	// `preloadOnHover` helpers. Eagerly importing every page module here cost
	// bandwidth on cold start for routes the user may never visit.

	// Remove loading state handling - use loading.tsx files instead

	// While determining/redirecting auth state, render a stable empty shell.
	// Gated on `session`, not on the verified profile: children mount (and their
	// queries fire) as soon as we have a token to send.
	if (isSessionCleanupPending || sessionCleanupError) {
		return (
			<div className="relative flex min-h-screen items-center justify-center bg-background p-6">
				<div
					role={sessionCleanupError ? 'alert' : 'status'}
					className="w-full max-w-md space-y-4 rounded-sm border border-rule bg-surface p-6 text-center"
				>
					<h1 className="type-section text-foreground">
						{sessionCleanupError
							? t('layout.cleanupFailedTitle')
							: t('layout.cleanupPendingTitle')}
					</h1>
					<p className="text-sm text-ink-2">
						{sessionCleanupError
							? t('layout.cleanupFailedBody')
							: t('layout.cleanupPendingBody')}
					</p>
					{sessionCleanupError && (
						<Button onClick={retrySessionCleanup}>
							{t('layout.tryAgain')}
						</Button>
					)}
				</div>
			</div>
		)
	}

	if (isLoading || !session) {
		return <div className="relative min-h-screen bg-background" />
	}

	// One scroll: only <main> scrolls. `overflow-clip` keeps anything that
	// escapes the column from growing the document, and unlike `hidden` it is
	// not a scroll container that `scrollIntoView` could shift.
	const layoutContent = (
		<div className="relative min-h-screen overflow-clip">
			{/* WCAG 2.4.1 (ui-pass lote 11): the first stop, before the sidebar's
			    links and the topbar's controls. Inert with the rest of the page
			    behind the open mobile drawer (TD-36). */}
			<div inert={isMobile && isMobileMenuOpen}>
				<SkipLink />
			</div>
			<StaleSessionRecoveryDialog session={activeSession} />
			<LocaleSync />
			<RealtimeSync />
			<ObservabilityUser />
			{/* Ground. v1.0 §1.4 retires the gold mesh gradient and the parchment
			    wash: the identity is carried by structure, not by texture behind
			    the content. One flat surface, both themes. */}
			<div className="absolute inset-0 -z-10 bg-background" />
			<div className="flex h-screen">
				{/* Motion spec 2.3: the scrim fades with the drawer (200ms in, 140ms
				    out), so it stays mounted and toggles opacity - unmounting it on
				    close would cut the fade off mid-way. `pointer-events-none` keeps
				    the invisible scrim from swallowing taps. */}
				{isMobile && (
					<div
						aria-hidden
						className={cn(
							'fixed inset-0 z-50 bg-scrim transition-opacity',
							isMobileMenuOpen
								? 'touch-none opacity-100 duration-[var(--motion-base)] ease-standard'
								: 'pointer-events-none opacity-0 duration-[140ms] ease-exit',
						)}
						onClick={() => setIsMobileMenuOpen(false)}
					/>
				)}
				<Sidebar
					isMobile={isMobile}
					isSidebarOpen={isSidebarOpen}
					isMobileMenuOpen={isMobileMenuOpen}
					activeNav={activeNav}
					setActiveNav={setActiveNav}
					setIsMobileMenuOpen={setIsMobileMenuOpen}
					onNavigateStart={() => setIsNavActive(true)}
				/>
				{/* Main Content. Inert behind the open mobile drawer, so Tab cannot
				    leave the drawer for controls the scrim covers (TD-36). */}
				<div
					inert={isMobile && isMobileMenuOpen}
					className={cn(
						// `min-w-0` is load-bearing: the sidebar is `fixed`, so it takes no
						// flow width, yet this column is `flex-1` inside a viewport-wide
						// flex row AND carries `ml-64`. Without it the column keeps its
						// full-viewport basis and the margin pushes the document 122px
						// past the viewport at 768-1023. Pre-existing; measured on a
						// clean tree at 890px against a 768px viewport.
						'flex min-h-0 w-full min-w-0 flex-1 flex-col',
						isMobile ? 'ml-0 w-full' : isSidebarOpen ? 'ml-64' : 'ml-20',
					)}
				>
					{/* Top progress bar for immediate feedback */}
					<TopProgressBar active={isNavActive} />
					<Header
						title={runningHead ? t(`titles.${runningHead}`) : null}
						isMobile={isMobile}
						isSidebarOpen={isSidebarOpen}
						setIsMobileMenuOpen={setIsMobileMenuOpen}
						onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
					/>
					{/* TRUST-03 (§28.8): offline, changes waiting, and back online. */}
					<ConnectionStatus />
					{/* DASH-06: the dashboard's Today's Workouts card already resumes
					    the session, so the banner would be a second filled Resume. */}
					{!isOnLiveWorkout && pathname !== '/dashboard' && liveWorkoutId && (
						// v1.1 §26.6: a status band under the topbar, ruled and opaque
						// like the chrome it hangs from. It was a translucent tinted box
						// with its own radius, inset from both edges.
						<div className="flex items-center justify-between gap-3 border-b border-rule bg-surface px-4 py-2 sm:px-6">
							<p className="type-body-sm flex min-w-0 items-center gap-2 text-foreground">
								<Dumbbell className="size-4 shrink-0 text-ink-2" aria-hidden />
								<span>{t('layout.activeSessionBanner')}</span>
							</p>
							<Button
								asChild
								size="sm"
								variant="default"
								className="h-11 shrink-0 md:h-9"
								aria-label={t('layout.resumeLabel')}
							>
								<Link href={`/workouts/sessions/${liveWorkoutId}`}>
									{t('layout.resume')}
								</Link>
							</Button>
						</div>
					)}

					{/* Content. v1.1 §26.3: `shell-main` pads by --shell-gutter, the
					    topbar's own 16px edge on a phone, so pinned rows inside can
					    cancel it with `shell-pin` / `shell-bleed`. `relative` is
					    load-bearing: without it an absolutely positioned descendant
					    (every `sr-only` heading) took the shell's outer div as its
					    containing block, escaped this scroll box and stretched the
					    document, so the page had a second scroll beside this one. */}
					<main
						id={MAIN_CONTENT_ID}
						className="shell-main relative flex-1 overflow-auto outline-none"
					>
						<Suspense
							fallback={
								<div className="w-full max-w-lg space-y-3 p-6">
									<Skeleton className="h-6 w-40" />
									<Skeleton className="h-10 w-full" />
									<Skeleton className="h-4 w-5/6" />
									<Skeleton className="h-4 w-2/3" />
								</div>
							}
						>
							<div className={cn('h-full')}>{children}</div>
						</Suspense>
					</main>
					{/* UX-22 (§23.8): the phone's main navigation, the column's last row
					    so it never covers the page. The workout screen keeps its rest
					    timer at the bottom instead, so the bar steps aside there. */}
					{isOnSessionPage ? null : (
						<BottomNav
							activeNav={activeNav}
							isMoreOpen={isMobileMenuOpen}
							onOpenMore={() => setIsMobileMenuOpen(true)}
							onNavigateStart={() => setIsNavActive(true)}
						/>
					)}
				</div>
			</div>
		</div>
	)

	return <InitialLoadAnimation>{layoutContent}</InitialLoadAnimation>
}
