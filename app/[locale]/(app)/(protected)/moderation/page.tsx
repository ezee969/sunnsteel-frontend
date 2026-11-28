'use client'

import { useSearchParams } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { Suspense, useState } from 'react'

import HeroSection from '@/components/layout/HeroSection'
import { Skeleton } from '@/components/ui/skeleton'
import { ToggleOption, ToggleRow } from '@/components/ui/toggle-row'
import { ChargesDownload } from '@/features/moderation/charges-download'
import { ConsumerRequestsList } from '@/features/moderation/consumer-requests-list'
import { EnforcementRecord } from '@/features/moderation/enforcement-record'
import { ReportQueue } from '@/features/moderation/report-queue'
import { useUser } from '@/lib/api/hooks/useUser'

const VIEWS = ['queue', 'record', 'requests', 'charges'] as const
type ModerationView = (typeof VIEWS)[number]

/** `?view=requests` opens a view directly: BILL-07's notice links there. */
function viewFrom(value: string | null): ModerationView {
	return (VIEWS as readonly string[]).includes(value ?? '')
		? (value as ModerationView)
		: 'queue'
}

/**
 * TRUST-04. The page renders nothing for an account without the flag, and the
 * sidebar does not offer it either; the server answers 404 on every route
 * regardless, so this is presentation rather than the control.
 */
function ModerationViews() {
	const t = useTranslations('social.moderationPage')
	const tModeration = useTranslations('social.moderation')
	const { user, isLoading } = useUser()
	const params = useSearchParams()
	const [view, setView] = useState<ModerationView>(() =>
		viewFrom(params.get('view')),
	)

	if (isLoading) return <Skeleton className="h-40" />
	if (!user?.isModerator) {
		return (
			<div className="page-column [--page-measure:56rem]">
				<p className="type-body-sm text-ink-3">{t('notFound')}</p>
			</div>
		)
	}

	return (
		<div className="page-column flex flex-col gap-6 [--page-measure:56rem] sm:gap-8">
			<HeroSection
				title={<>{t('title')}</>}
				subtitle={<>{tModeration('queueScope')}</>}
				subtitleOnPhone
			/>
			<ToggleRow aria-label={t('viewGroup')}>
				{VIEWS.map(option => (
					<ToggleOption
						key={option}
						pressed={view === option}
						onClick={() => setView(option)}
					>
						{t(option === 'queue' ? 'reports' : option)}
					</ToggleOption>
				))}
			</ToggleRow>
			{view === 'queue' ? (
				<ReportQueue />
			) : view === 'record' ? (
				<EnforcementRecord />
			) : view === 'requests' ? (
				<ConsumerRequestsList />
			) : (
				<ChargesDownload />
			)}
		</div>
	)
}

export default function ModerationPage() {
	return (
		<Suspense fallback={<Skeleton className="h-40" />}>
			<ModerationViews />
		</Suspense>
	)
}
