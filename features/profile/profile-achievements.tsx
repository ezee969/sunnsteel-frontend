import type {
	ComebackRecognition,
	EarnedAchievement,
	PublicProfileAchievements,
	RankTitleStyle,
} from '@sunsteel/contracts'
import { Award, Check, Medal, RotateCcw } from 'lucide-react'
import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'

import { InlineError } from '@/components/layout/inline-error'
import { touchTarget } from '@/components/ui/touch-target'
import { RankCrest } from '@/features/achievements/rank-crest'
import { achievementText, rankText } from '@/i18n/catalog'
import type { Locale } from '@/i18n/config'
import {
	achievementCategoryLabel,
	formatAchievementDate,
	formatComebackEvidence,
	groupAchievements,
	hasVisibleProfileAchievements,
} from '@/lib/utils/achievements'

interface ProfileAchievementsProps {
	data?: PublicProfileAchievements
	canView: boolean
	isOwnProfile: boolean
	/** ACH-13: the holder's rank title style. */
	rankStyle?: RankTitleStyle
	/** The read of the achievements failed: say so (§28.6), never "none yet". */
	failed?: { onRetry: () => void; retrying: boolean }
}

function MilestoneRow({
	achievement,
	isOwnProfile,
}: {
	achievement: EarnedAchievement
	isOwnProfile: boolean
}) {
	const locale = useLocale() as Locale
	const t = useTranslations('social.profileAchievements')
	const text = achievementText(
		achievement,
		useTranslations('catalog.achievements'),
	)
	return (
		<li className="rule-row grid gap-3 py-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
			<div className="flex min-w-0 gap-3">
				<span className="mt-0.5 flex size-8 shrink-0 items-center justify-center border border-rule bg-surface">
					<Check className="size-4 text-foreground" aria-hidden />
				</span>
				<div className="min-w-0">
					<h4 className="type-panel text-foreground">{text.title}</h4>
					<p className="type-body-sm mt-1 text-ink-3">{text.description}</p>
				</div>
			</div>
			<div className="pl-11 sm:pl-0 sm:text-right">
				<p className="type-body-sm text-ink-3">
					{achievement.backfilled
						? t('recognizedFromHistory')
						: t('earned', {
								date: formatAchievementDate(achievement.unlockedAt, locale),
							})}
				</p>
				{isOwnProfile && achievement.sourceSessionId ? (
					<Link
						href={`/workouts/history/${achievement.sourceSessionId}`}
						className={`type-body-sm mt-1 inline-block text-primary underline-offset-4 hover:underline ${touchTarget}`}
					>
						{t('viewSession')}
					</Link>
				) : null}
			</div>
		</li>
	)
}

function ComebackRow({
	comeback,
	isOwnProfile,
}: {
	comeback: ComebackRecognition
	isOwnProfile: boolean
}) {
	const locale = useLocale() as Locale
	const tComeback = useTranslations('achievements.comeback')
	const t = useTranslations('social.profileAchievements')
	return (
		<li className="rule-row grid gap-3 py-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
			<div className="flex min-w-0 gap-3">
				<span className="mt-0.5 flex size-8 shrink-0 items-center justify-center border border-rule bg-surface">
					<RotateCcw className="size-4 text-ink-3" aria-hidden />
				</span>
				<div className="min-w-0">
					<h4 className="type-panel text-foreground">
						{t('comebackRecorded')}
					</h4>
					<p className="type-data mt-1 text-foreground">
						{formatComebackEvidence(comeback, tComeback)}
					</p>
				</div>
			</div>
			<div className="pl-11 sm:pl-0 sm:text-right">
				<p className="type-body-sm text-ink-3">
					{t('recognized', {
						date: formatAchievementDate(comeback.recognizedAt, locale),
					})}
				</p>
				{isOwnProfile ? (
					<Link
						href={`/workouts/history/${comeback.sourceSessionId}`}
						className={`type-body-sm mt-1 inline-block text-primary underline-offset-4 hover:underline ${touchTarget}`}
					>
						{t('viewSession')}
					</Link>
				) : null}
			</div>
		</li>
	)
}

export function ProfileAchievements({
	data,
	canView,
	isOwnProfile,
	rankStyle = 'NEUTRAL',
	failed,
}: ProfileAchievementsProps) {
	const tCategories = useTranslations('achievements.categories')
	const tLedger = useTranslations('achievements.ledger')
	const tRanks = useTranslations('catalog.ranks')
	const t = useTranslations('social.profileAchievements')
	const groups = groupAchievements(data?.achievements ?? [])
	const comebacks = data?.comeback?.recognitions ?? []

	return (
		<section
			id="achievements"
			aria-labelledby="profile-achievements"
			className="scroll-mt-24 space-y-5"
		>
			<h2
				id="profile-achievements"
				className="type-section rule-heading flex items-center gap-2 pb-2 text-foreground"
			>
				<Award className="size-4 text-ink-3" aria-hidden /> {t('title')}
			</h2>

			{!canView ? (
				<p className="type-body-sm text-ink-3">{t('private')}</p>
			) : failed ? (
				<InlineError
					title={tLedger('errorTitle')}
					onRetry={failed.onRetry}
					retrying={failed.retrying}
				/>
			) : !hasVisibleProfileAchievements(data) ? (
				<p className="type-body-sm text-ink-3">
					{isOwnProfile ? t('emptyOwn') : t('empty')}
				</p>
			) : (
				<>
					{data?.rank ? (
						<div className="rule-row flex gap-3 py-4">
							<RankCrest
								rankId={data.rank.id}
								titleStyle={rankStyle}
								className="mt-0.5 size-8"
							/>
							<div>
								<p className="type-body-sm text-ink-3">{t('currentRank')}</p>
								<h3 className="type-panel text-foreground">
									{rankText(data.rank, tRanks, rankStyle).title}
								</h3>
								<p className="type-body-sm mt-1 text-ink-2">
									{rankText(data.rank, tRanks, rankStyle).description}
								</p>
							</div>
						</div>
					) : null}

					{groups.length ? (
						<div className="space-y-6">
							{groups.map(group => (
								<section
									key={group.category}
									aria-labelledby={`profile-achievement-${group.category}`}
								>
									<div className="flex items-center gap-2 border-b border-rule pb-2">
										<Medal className="size-4 text-ink-3" aria-hidden />
										<h3
											id={`profile-achievement-${group.category}`}
											className="type-panel text-foreground"
										>
											{achievementCategoryLabel(group.category, tCategories)}
										</h3>
									</div>
									<ul>
										{group.items.map(achievement => (
											<MilestoneRow
												key={achievement.eventId}
												achievement={achievement}
												isOwnProfile={isOwnProfile}
											/>
										))}
									</ul>
								</section>
							))}
						</div>
					) : null}

					{comebacks.length ? (
						<section aria-labelledby="profile-comebacks">
							<div className="flex items-center gap-2 border-b border-rule pb-2">
								<RotateCcw className="size-4 text-ink-3" aria-hidden />
								<h3
									id="profile-comebacks"
									className="type-panel text-foreground"
								>
									{t('comebacks')}
								</h3>
							</div>
							<ul>
								{comebacks.map(comeback => (
									<ComebackRow
										key={comeback.id}
										comeback={comeback}
										isOwnProfile={isOwnProfile}
									/>
								))}
							</ul>
							{data?.comeback?.historyTruncated ? (
								<p className="type-body-sm pt-3 text-ink-3">{t('truncated')}</p>
							) : null}
						</section>
					) : null}
				</>
			)}
		</section>
	)
}
