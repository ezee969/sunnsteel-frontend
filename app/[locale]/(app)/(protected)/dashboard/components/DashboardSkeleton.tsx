import { useTranslations } from 'next-intl'

import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'

import { DashboardRankShape } from './DashboardRank'

const line = (rank: string, bar: string) => (
	<div className={`${rank} flex h-[1lh] items-center`}>
		<Skeleton className={bar} />
	</div>
)

/**
 * ui-pass lote 1 (the owner chose it over the centred mark, 2026-12-08;
 * §28.6): the dashboard's loading state, here and on the route. The top of
 * the dashboard
 * as it will arrive -- the greeting and Customize, the rank, and Today's
 * Workouts, the one boxed card -- so nothing above the fold moves when the
 * data lands. The sections below own their own loading states once the page
 * is revealed, so they are not sketched here.
 */
export default function DashboardSkeleton() {
	const t = useTranslations('planning.dashboardPage')
	return (
		<div
			role="status"
			aria-busy="true"
			aria-label={t('loadingStatus')}
			className="flex flex-col gap-8 sm:gap-12"
		>
			<div aria-hidden className="flex flex-col gap-3 sm:gap-6">
				<div className="flex items-start justify-between gap-x-4 sm:gap-x-6">
					<div className="min-w-0 flex-1">
						{line('type-panel', 'h-3.5 w-64 max-w-full')}
					</div>
					<Skeleton className="h-9 w-28 shrink-0" />
				</div>
				<DashboardRankShape />
			</div>
			<div aria-hidden className="max-w-3xl">
				<Card>
					<CardHeader>
						{line('type-section', 'h-4 w-56 max-w-full')}
						{line('type-body-sm', 'h-3 w-full')}
						{line('type-body-sm', 'h-3 w-2/3')}
					</CardHeader>
					<CardContent>
						<Skeleton className="h-10 w-44" />
					</CardContent>
				</Card>
			</div>
		</div>
	)
}
