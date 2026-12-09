'use client'

import { useTranslations } from 'next-intl'
import { useRef } from 'react'

import { LoadingRows } from '@/components/layout/loading-rows'
import { useScrollToHash } from '@/hooks/use-scroll-to-hash'
import { useUser } from '@/lib/api/hooks/useUser'

/**
 * One Settings tab's content (UX-12). Its cards mount only once the profile
 * has loaded, as the single page did, so a card that reads the account's unit
 * or settings on mount never starts from a placeholder. It then lands a
 * `#card` link on its target (TD-55), which each tab does itself because the
 * layout stays mounted (design system §21.4).
 */
export function SettingsTab({ children }: { children: React.ReactNode }) {
	const t = useTranslations('settings.page')
	const { user, isLoading } = useUser()
	const contentRef = useRef<HTMLDivElement>(null)
	useScrollToHash(contentRef, !isLoading && Boolean(user))

	if (isLoading) {
		return <LoadingRows label={t('title')} />
	}

	return (
		<div ref={contentRef} className="space-y-8">
			{children}
		</div>
	)
}
