'use client'

import Link from 'next/link'
import { useTranslations } from 'next-intl'

import { BackLink } from '@/components/layout/back-link'
import { RouteError } from '@/components/layout/RouteError'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { CloneSharedRoutine } from '@/features/routines/components/CloneSharedRoutine'
import { SharedRoutineView } from '@/features/routines/components/SharedRoutineView'
import { useMessageRoutine } from '@/lib/api/hooks/useConversations'
import { useUser } from '@/lib/api/hooks/useUser'
import { HttpError } from '@/lib/api/services/httpClient'
import { describeSharedRoutineOwner } from '@/lib/utils/routine-sharing'

/**
 * MSG-07: the routine a message shared, opened from its card. Sending it was
 * the sender's consent, so the other participant reads it whatever its
 * visibility and may copy it, until the message is deleted; the read answers
 * 404 for anything else, and this page cannot tell which. The sender opening
 * their own sees it as it is now, with a way to their routine instead of a
 * copy of it.
 */
export function MessageRoutineView({
	conversationId,
	messageId,
}: {
	conversationId: string
	messageId: string
}) {
	const t = useTranslations('messaging.routine')
	const tTitles = useTranslations('shell.titles')
	const { data, error, isLoading, refetch } = useMessageRoutine(
		conversationId,
		messageId,
	)
	const { user } = useUser()

	const back = (
		<BackLink href={`/messages/${encodeURIComponent(conversationId)}`}>
			{t('back')}
		</BackLink>
	)

	if (isLoading) {
		return (
			<>
				{/* The page's name while it loads, for screen readers only, as
				    the conversation's (ui-pass lote 15). */}
				<h1 className="sr-only">{tTitles('messages')}</h1>
				<div
					role="status"
					className="space-y-6"
					aria-busy="true"
					aria-label={t('loading')}
				>
					<Skeleton className="h-8 w-2/3" />
					<Skeleton className="h-4 w-1/3" />
					<Skeleton className="h-24 w-full" />
				</div>
			</>
		)
	}

	if (!data) {
		const isGone = error instanceof HttpError && error.status === 404
		return (
			<div className="flex flex-col gap-3">
				{back}
				{/* §27.6: the page failed, so it is RouteError; still announced. */}
				<div role="alert">
					<RouteError
						title={isGone ? t('unavailable') : t('loadError')}
						description={isGone ? t('unavailableHint') : undefined}
					>
						{isGone ? null : (
							<Button type="button" onClick={() => refetch()}>
								{t('tryAgain')}
							</Button>
						)}
					</RouteError>
				</div>
			</div>
		)
	}

	const mine = !!user?.username && user.username === data.owner.username

	return (
		<div className="flex flex-col gap-8">
			{back}
			<p className="type-body-sm max-w-[68ch] text-ink-2">
				{mine
					? t('yours')
					: t('sentToYou', { name: describeSharedRoutineOwner(data) })}
			</p>
			<SharedRoutineView routine={data} />
			{mine ? (
				<Button asChild variant="outline" className="self-start">
					<Link href={`/routines/${encodeURIComponent(data.routineId)}`}>
						{t('openYours')}
					</Link>
				</Button>
			) : (
				<CloneSharedRoutine
					source={{ messageId }}
					routineName={data.setup.name}
				/>
			)}
		</div>
	)
}
