'use client'

import Link from 'next/link'
import { useTranslations } from 'next-intl'

import { Button } from '@/components/ui/button'
import { useSupabaseAuth } from '@/providers/supabase-auth-provider'

/**
 * The public bar's way in. ui-pass lote 13 (logic 7): a signed-in member has
 * nothing to sign in to or join, and the brand already opens the app, so the
 * two go once the app knows the session, read as `/baja` reads it. Until then,
 * and for everyone signed out, they show from the first frame.
 */
export function PublicAccountLinks() {
	const t = useTranslations('core.publicLayout')
	const { session, isLoading } = useSupabaseAuth()
	if (!isLoading && session) return null
	return (
		<>
			<Button asChild variant="ghost" size="sm" className="px-2.5 sm:px-3">
				<Link href="/login">{t('signIn')}</Link>
			</Button>
			<Button asChild size="sm" className="px-2.5 sm:px-3">
				<Link href="/signup">{t('join')}</Link>
			</Button>
		</>
	)
}
