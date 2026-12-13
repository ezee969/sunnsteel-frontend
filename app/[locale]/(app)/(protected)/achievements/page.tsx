'use client'

import { useTranslations } from 'next-intl'

import HeroSection from '@/components/layout/HeroSection'
import { InlineError } from '@/components/layout/inline-error'
import { LoadingRows } from '@/components/layout/loading-rows'
import { AchievementLedger } from '@/features/achievements/achievement-ledger'
import { AchievementsRank } from '@/features/achievements/achievements-rank'
import { ComebackRecognition } from '@/features/achievements/comeback-recognition'
import { MilestoneProgress } from '@/features/achievements/milestone-progress'
import { useAchievements } from '@/lib/api/hooks/useAchievements'

export default function AchievementsPage() {
	const t = useTranslations('achievements.page')
	const tLedger = useTranslations('achievements.ledger')
	const achievements = useAchievements()
	// UX-26: the rank, comebacks, milestones and ledger all come from this one
	// read. When it fails the page says so once; the first three used to
	// render nothing, so the page looked like an account with nothing earned.
	const failed = achievements.isError && !achievements.data

	return (
		<div className="page-column flex flex-col gap-6 sm:gap-8">
			<HeroSection title={<>{t('title')}</>} subtitle={<>{t('subtitle')}</>} />
			{failed ? (
				<InlineError
					title={t('errorTitle')}
					onRetry={() => void achievements.refetch()}
				/>
			) : achievements.isPending ? (
				// ui-pass lote 15: the four sections come from this one read, so the
				// page says it is loading once and they appear together. Each used
				// to show a skeleton of its own, and the rank arrived taller than
				// its own and pushed the rest (CLS 0.16 at 390).
				<LoadingRows label={tLedger('loadingAria')} />
			) : (
				<>
					<AchievementsRank
						rank={achievements.data?.rank}
						isPending={achievements.isPending}
					/>
					<ComebackRecognition
						data={achievements.data?.comeback}
						isPending={achievements.isPending}
					/>
					<MilestoneProgress
						data={achievements.data}
						isPending={achievements.isPending}
					/>
					<AchievementLedger
						data={achievements.data}
						isPending={achievements.isPending}
						isError={achievements.isError}
						onRetry={() => void achievements.refetch()}
					/>
				</>
			)}
		</div>
	)
}
