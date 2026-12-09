'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { Suspense, useEffect } from 'react'

import { ClassicalLoader } from '@/components/ui/classical-loader'
import { callbackWithoutSessionRedirect } from '@/lib/auth/password-reset'
import { sanitizeInternalRedirect } from '@/lib/utils/internal-redirect'
import { useSupabaseAuth } from '@/providers/supabase-auth-provider'

// Force this page to be client-side only to avoid prerendering issues
export const dynamic = 'force-dynamic'

/**
 * The wait while the provider settles the session, in the shell's own space
 * and type ranks, as Login's check (ui-pass lote 7): `min-h-screen` inside the
 * shell made the page taller than the screen and left the footer below it.
 */
function CallbackWait({
	label,
	title,
	body,
}: {
	label: string
	title: string
	body: string
}) {
	return (
		<div className="flex min-h-[400px] flex-col items-center justify-center gap-3 text-center">
			<ClassicalLoader size="md" label={label} />
			<div className="space-y-1">
				<p className="type-panel text-foreground">{title}</p>
				<p className="type-body-sm text-ink-3">{body}</p>
			</div>
		</div>
	)
}

function AuthCallbackContent() {
	const t = useTranslations('core.authCallback')
	const router = useRouter()
	const searchParams = useSearchParams()
	const { session, user, error, isLoading } = useSupabaseAuth()

	useEffect(() => {
		if (isLoading) return
		if (error) {
			router.replace('/login?error=verify_failed')
			return
		}
		if (!session) {
			// An expired or already-used reset link carries no session; send it
			// back to the request form with an explanation (FIX-11).
			router.replace(
				callbackWithoutSessionRedirect(searchParams.get('callbackUrl')),
			)
			return
		}
		// The provider publishes this profile only after the marker is settled.
		// Do not start a second verification request from the callback page.
		if (user) {
			router.replace(sanitizeInternalRedirect(searchParams.get('callbackUrl')))
		}
	}, [error, isLoading, router, searchParams, session, user])

	return (
		<CallbackWait
			label={t('completingAuthLabel')}
			title={t('completingAuthTitle')}
			body={t('completingAuthBody')}
		/>
	)
}

export default function AuthCallback() {
	const t = useTranslations('core.authCallback')
	return (
		<Suspense
			fallback={
				<CallbackWait
					label={t('preparingAuthLabel')}
					title={t('loadingFallback')}
					body={t('preparingAuthText')}
				/>
			}
		>
			<AuthCallbackContent />
		</Suspense>
	)
}
