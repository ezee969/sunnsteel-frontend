import type { RankProgress } from '@sunsteel/contracts'
import { useTranslations } from 'next-intl'

import { Explanation } from '@/components/layout/explanation'
import { Skeleton } from '@/components/ui/skeleton'
import { RankCrest } from '@/features/achievements/rank-crest'
import { rankText } from '@/i18n/catalog'
import { useOwnRankTitleStyle } from '@/lib/api/hooks/useRankTitleStyle'
import {
	formatNextRankRequirements,
	formatRankEvidence,
} from '@/lib/utils/achievements'

interface AchievementsRankProps {
	rank?: RankProgress | null
	isPending: boolean
}

export function AchievementsRank({ rank, isPending }: AchievementsRankProps) {
	const t = useTranslations('achievements.rank')
	const tRanks = useTranslations('catalog.ranks')
	const style = useOwnRankTitleStyle()
	if (isPending) {
		return (
			<section aria-label={t('loadingAria')} className="space-y-4">
				<Skeleton className="h-16" />
				<Skeleton className="h-36" />
			</section>
		)
	}

	if (!rank) return null

	const nextRequirements = formatNextRankRequirements(rank, t)

	return (
		<section aria-labelledby="achievements-rank" className="space-y-4">
			<div className="rule-heading pb-4">
				<h2 id="achievements-rank" className="type-panel text-foreground">
					{t('title')}
				</h2>
				{/* UX-07: the rule in one line, the definition one tap away. */}
				<Explanation className="mt-1" summary={t('summary')}>
					<p>{t('definition')}</p>
				</Explanation>
			</div>

			<div className="grid border-y border-rule lg:grid-cols-2">
				<div className="border-b border-rule py-4 lg:border-r lg:border-b-0 lg:pr-6">
					<p className="type-label text-ink-3">{t('current')}</p>
					<div className="mt-2 flex items-center gap-3">
						<RankCrest
							rankId={rank.currentRank.id}
							titleStyle={style}
							className="size-10"
						/>
						<h3 className="type-panel text-foreground">
							{rankText(rank.currentRank, tRanks, style).title}
						</h3>
					</div>
					<p className="type-body-sm mt-2 text-ink-2">
						{rankText(rank.currentRank, tRanks, style).description}
					</p>
					<p className="type-data mt-3 text-foreground">
						{formatRankEvidence(rank, t)}
					</p>
				</div>

				<div className="py-4 lg:pl-6">
					{rank.nextRank && nextRequirements ? (
						<>
							<p className="type-label text-ink-3">{t('next')}</p>
							<div className="mt-2 flex items-center gap-3">
								<RankCrest
									rankId={rank.nextRank.id}
									reached={false}
									titleStyle={style}
									className="size-10"
								/>
								<h3 className="type-panel text-foreground">
									{rankText(rank.nextRank, tRanks, style).title}
								</h3>
							</div>
							<p className="type-body-sm mt-2 text-ink-2">
								{rankText(rank.nextRank, tRanks, style).description}
							</p>
							<p className="type-data mt-3 text-foreground">
								{nextRequirements}
							</p>
						</>
					) : (
						<>
							<p className="type-label text-ink-3">{t('ladder')}</p>
							<h3 className="type-panel mt-2 text-foreground">
								{t('highest')}
							</h3>
							<p className="type-body-sm mt-2 text-ink-2">{t('highestBody')}</p>
						</>
					)}
				</div>
			</div>
		</section>
	)
}
