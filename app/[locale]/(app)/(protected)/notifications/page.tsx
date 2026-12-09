'use client'

import { useTranslations } from 'next-intl'
import { useState } from 'react'

import { useTodaysWorkouts } from '@/app/[locale]/(app)/(protected)/dashboard/hooks/useTodaysWorkouts'
import HeroSection from '@/components/layout/HeroSection'
import { useToast } from '@/components/ui/toast'
import { NotificationList } from '@/features/notifications/notification-list'
import { TodayActions } from '@/features/notifications/today-actions'
import { useApiErrorMessage } from '@/hooks/use-api-error-message'
import {
	useMarkNotificationsRead,
	useNotifications,
} from '@/lib/api/hooks/useNotifications'

export default function NotificationsPage() {
	const errorText = useApiErrorMessage()
	const t = useTranslations('social.notifications')
	const [now] = useState(() => new Date())
	const notifications = useNotifications()
	const markRead = useMarkNotificationsRead()
	const { push } = useToast()
	// ui-pass lote 5: Today sits above Updates and changes height when it
	// answers (a planned row, a sentence or its error), so Updates painted
	// first moved on every cold load (CLS 0.066 at 390). Shown once Today has
	// answered, the page only grows downward. The reads are the ones
	// TodayActions makes (the sidebar and the bottom bar read them too), so
	// this adds no request.
	const today = useTodaysWorkouts()

	return (
		<div className="page-column flex flex-col gap-6 [--page-measure:56rem] sm:gap-8">
			<HeroSection
				title={<>{t('pageTitle')}</>}
				subtitle={<>{t('pageSubtitle')}</>}
			/>
			<TodayActions />
			{today.isPending ? null : (
				<NotificationList
					data={notifications.data}
					isPending={notifications.isPending}
					isError={notifications.isError}
					onRetry={() => void notifications.refetch()}
					now={now}
					onOpen={id => markRead.mutate({ ids: [id] })}
					onMarkAll={() =>
						markRead.mutate(
							{},
							{
								onError: error =>
									push({
										title: t('markFailed'),
										description: errorText(error),
										variant: 'destructive',
									}),
							},
						)
					}
					isMarking={markRead.isPending}
					pagination={{
						hasNextPage: notifications.hasNextPage,
						isFetchingNextPage: notifications.isFetchingNextPage,
						isFetchNextPageError: notifications.isFetchNextPageError,
						fetchNextPage: () => void notifications.fetchNextPage(),
					}}
				/>
			)}
		</div>
	)
}
