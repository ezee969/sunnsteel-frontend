'use client'

import { ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { useTranslations } from 'next-intl'

import { InlineError } from '@/components/layout/inline-error'
import { Skeleton } from '@/components/ui/skeleton'
import { RankCrest } from '@/features/achievements/rank-crest'
import { useAchievements } from '@/lib/api/hooks/useAchievements'
import { useOwnRankTitleStyle } from '@/lib/api/hooks/useRankTitleStyle'
import { buildDashboardRank } from '@/lib/utils/dashboard-rank'

const skeletonLine = (rank: string, bar: string) => (
	<div className={`${rank} flex h-[1lh] items-center`}>
		<Skeleton className={bar} />
	</div>
)

/**
 * ui-pass lote 1 (§28.6, anatomy skeleton): the rank link's own shape -- the
 * crest and its three lines, the next crest and its two -- so the rank
 * arriving does not push Today's Workouts down. A single 96px block against a
 * 180px rank was most of the dashboard's shift at 390. Hidden from assistive
 * technology: the status around it says what is loading.
 */
export function DashboardRankShape() {
	return (
		<div
			aria-hidden
			className="flex flex-col gap-4 border-y border-rule px-1 py-4 sm:flex-row sm:items-center sm:gap-6"
		>
			<div className="flex min-w-0 flex-1 items-center gap-4">
				<Skeleton className="size-12 shrink-0" />
				<div className="min-w-0 flex-1 space-y-0.5">
					{skeletonLine('type-body-sm', 'h-3 w-24')}
					{skeletonLine('type-panel', 'h-3.5 w-40 max-w-full')}
					{skeletonLine('type-body-sm', 'h-3 w-56 max-w-full')}
				</div>
			</div>
			<div className="flex min-w-0 items-center gap-3 sm:w-1/2">
				<Skeleton className="size-6 shrink-0" />
				<div className="min-w-0 flex-1 space-y-0.5">
					{skeletonLine('type-body-sm', 'h-3 w-40 max-w-full')}
					{skeletonLine('type-body-sm', 'h-3 w-full')}
					{skeletonLine('type-body-sm', 'h-3 w-2/3')}
				</div>
			</div>
		</div>
	)
}

/**
 * DASH-11. The member's rank leads the dashboard, the way a competitive rank
 * leads a player's profile: the crest, the rank and the attendance still
 * needed for the next one. It belongs to the masthead, not to the DASH-05
 * layout, so it cannot be hidden or moved. It reads the `/achievements` key
 * Upcoming Milestones already uses, so it adds no request while that section
 * is shown, and it is a link rather than a control: the one filled action
 * stays in Today's Workouts.
 */
export default function DashboardRank() {
	const t = useTranslations('planning.dashboardRank')
	const tRank = useTranslations('achievements.rank')
	const tCatalogRanks = useTranslations('catalog.ranks')
	const style = useOwnRankTitleStyle()
	const { data, isPending, isError, refetch, isFetching } = useAchievements()

	if (isPending) {
		return (
			<div role="status" aria-busy="true" aria-label={t('loadingAria')}>
				<DashboardRankShape />
			</div>
		)
	}

	if (isError) {
		return (
			<InlineError
				title={t('loadError')}
				onRetry={() => void refetch()}
				retrying={isFetching}
			/>
		)
	}

	const rank = buildDashboardRank(
		{ rank: tRank, catalogRanks: tCatalogRanks },
		data,
		style,
	)
	if (!rank) return null

	return (
		<section aria-labelledby="dashboard-rank-heading">
			<h2 id="dashboard-rank-heading" className="sr-only">
				{t('heading')}
			</h2>
			<Link
				href="/achievements"
				data-clickable="true"
				className="group flex flex-col gap-4 border-y border-rule px-1 py-4 transition-colors duration-[var(--motion-fast)] ease-standard hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:flex-row sm:items-center sm:gap-6"
			>
				<div className="flex min-w-0 flex-1 items-center gap-4">
					<RankCrest
						rankId={rank.rankId}
						titleStyle={style}
						className="size-12"
					/>
					<div className="min-w-0">
						<p className="type-body-sm text-ink-3">{tRank('current')}</p>
						<p className="type-panel mt-0.5 text-foreground">{rank.title}</p>
						{/* v1.1 / §23.3: the evidence is a sentence, so it takes the
						    sentence's face with tabular figures, not Space Mono. */}
						<p className="type-body-sm mt-0.5 tabular-nums text-ink-2">
							{rank.evidence}
						</p>
					</div>
				</div>

				<div className="flex min-w-0 items-center gap-3 sm:max-w-[50%]">
					{rank.next ? (
						<>
							<RankCrest
								rankId={rank.next.rankId}
								reached={false}
								titleStyle={style}
							/>
							<div className="min-w-0">
								<p className="type-body-sm text-ink-3">
									{t('next', { title: rank.next.title })}
								</p>
								<p className="type-body-sm mt-0.5 tabular-nums text-foreground">
									{rank.next.requirements}
								</p>
							</div>
						</>
					) : (
						<p className="type-body-sm text-ink-2">{tRank('highest')}</p>
					)}
					<ChevronRight
						className="ml-auto size-4 shrink-0 text-ink-3 transition-colors group-hover:text-foreground"
						aria-hidden
					/>
					<span className="sr-only">{t('open')}</span>
				</div>
			</Link>
		</section>
	)
}
