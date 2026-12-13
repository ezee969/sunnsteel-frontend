'use client'

import type { SharedSessionRecap } from '@sunsteel/contracts'
import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { touchTarget } from '@/components/ui/touch-target'
import { SessionRecapContent } from '@/features/workout/session-recap'
import { dateFormatter } from '@/i18n/date-locale'
import { cn } from '@/lib/utils'
import { getSharedProfilePath } from '@/lib/utils/profile-sharing'
import { sharedRecapToRecapView } from '@/lib/utils/session-share'

/**
 * The signed-out view of a shared session (SOC-07). It renders only what the
 * owner selected, in the owner's weight unit, and links to their public
 * profile, where profile privacy decides what else is visible.
 */
export function SharedSessionView({ shared }: { shared: SharedSessionRecap }) {
	const t = useTranslations('workout.sharedSessionView')
	const locale = useLocale()
	const { recap, sections } = sharedRecapToRecapView(shared)
	const { owner } = shared
	const ownerName = [owner.name, owner.lastName].filter(Boolean).join(' ')
	const profilePath = getSharedProfilePath(owner.username)
	const finishedOn = dateFormatter(locale, { dateStyle: 'long' }).format(
		new Date(shared.endedAt),
	)

	return (
		// ui-pass lote 15: the public layout's gutter and padding only, as the
		// shared routine, so both titles sit in the same place.
		<div className="mx-auto w-full max-w-3xl space-y-8">
			<header className="rule-heading space-y-3 pb-6">
				{/* v1.1: the attribution is a quiet sentence-case line, as on a
				    shared routine, rather than a tracked-capital eyebrow. */}
				<p className="type-body-sm text-ink-3">{t('sharedWorkout')}</p>
				<h1 className="type-page corner-brackets inline-block text-foreground">
					{shared.routineName}
				</h1>
				<p className="type-body-sm text-ink-3">
					{shared.dayName ? `${shared.dayName} · ` : ''}
					{t('finishedOn', { date: finishedOn })}
				</p>
				<Link
					href={profilePath}
					data-clickable="true"
					className={cn(
						'group flex w-fit items-center gap-3 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
						touchTarget,
					)}
				>
					<Avatar className="h-10 w-10 shrink-0 border border-rule">
						<AvatarImage
							src={owner.avatarUrl || ''}
							alt=""
							className="object-cover"
						/>
						<AvatarFallback className="type-data bg-surface-sunk text-ink-2">
							{owner.name.charAt(0)}
							{owner.lastName?.charAt(0)}
						</AvatarFallback>
					</Avatar>
					<span className="min-w-0">
						<span className="type-panel block text-foreground underline-offset-4 group-hover:underline">
							{ownerName}
						</span>
						<span className="type-body-sm block text-ink-3">
							@{owner.username}
						</span>
					</span>
				</Link>
			</header>

			<section aria-labelledby="shared-recap-heading">
				<h2 id="shared-recap-heading" className="sr-only">
					{t('sessionRecap')}
				</h2>
				<SessionRecapContent
					recap={recap}
					sections={sections}
					weightUnit={shared.weightUnit}
				/>
			</section>

			<div>
				{/* A long name wraps rather than widening the page (ui-pass lote 15;
				    the Progress review's choices are the precedent). */}
				<Button
					asChild
					variant="outline"
					className="h-auto min-h-10 max-w-full whitespace-normal py-2 text-left large-controls:h-auto large-controls:min-h-12"
				>
					<Link href={profilePath}>
						{t('viewProfile', { name: owner.name })}
					</Link>
				</Button>
			</div>
		</div>
	)
}
