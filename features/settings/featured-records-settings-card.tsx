'use client'
import {
	type EarnedAchievement,
	FEATURED_PROFILE_ITEMS_MAX,
	type FeaturedProfileSelection,
	type PersonalRecordEntry,
	type ProfileVisibility,
	type RankDefinition,
	type RankTitleStyle,
	type Routine,
	type WeightUnit,
} from '@sunsteel/contracts'
import {
	ArrowDown,
	ArrowUp,
	Award,
	Bookmark,
	Dumbbell,
	Loader2,
	Medal,
	Plus,
	Trash2,
} from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'
import { useEffect, useMemo, useState } from 'react'

import { Explanation } from '@/components/layout/explanation'
import { ShowMoreButton, useShowMore } from '@/components/layout/show-more'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useToast } from '@/components/ui/toast'
import { RankCrest } from '@/features/achievements/rank-crest'
import { PrivacyCapNote } from '@/features/settings/privacy-cap-note'
import { useApiErrorMessage } from '@/hooks/use-api-error-message'
import { achievementText, exerciseLabel, rankText } from '@/i18n/catalog'
import type { Locale } from '@/i18n/config'
import type { Translator } from '@/i18n/translator'
import { useAchievements } from '@/lib/api/hooks/useAchievements'
import {
	useFeaturedProfileItems,
	useReplaceFeaturedProfileItems,
} from '@/lib/api/hooks/useFeaturedProfileItems'
import { usePublicUser } from '@/lib/api/hooks/usePublicUser'
import { useOwnRankTitleStyle } from '@/lib/api/hooks/useRankTitleStyle'
import { useRoutines } from '@/lib/api/hooks/useRoutines'
import { formatAchievementDate } from '@/lib/utils/achievements'
import {
	addFeaturedProfileItem,
	buildFeaturedProfileRequest,
	featuredProfileSelectionKey,
	moveFeaturedProfileItem,
	ranksReached,
	removeFeaturedProfileItem,
} from '@/lib/utils/featured-profile-items'
import {
	describeNoFeaturableRoutines,
	describeVisibilityCap,
	effectiveRoutineVisibility,
} from '@/lib/utils/routine-sharing'
import { formatWeight } from '@/lib/utils/weight-unit'

interface FeaturedRecordsSettingsCardProps {
	username: string
	weightUnit: WeightUnit
	/** PROF-06's routines rule, which caps every routine offered below. */
	accountRoutinesRule: ProfileVisibility
}

const EMPTY_RECORDS: PersonalRecordEntry[] = []
const EMPTY_ACHIEVEMENTS: EarnedAchievement[] = []
const EMPTY_ROUTINES: Routine[] = []

type FeaturedT = Translator<'settings.featuredItems'>

/** One routine's days and exercises, for a row nobody has opened yet. */
function routineSummary(routine: Routine, t: FeaturedT) {
	const days = routine.days?.length ?? 0
	const exercises = (routine.days ?? []).reduce(
		(total, day) => total + (day.exercises?.length ?? 0),
		0,
	)
	return t('summary', { days, exercises, mode: routine.scheduleMode })
}

function recordSummary(
	record: PersonalRecordEntry,
	weightUnit: WeightUnit,
	locale: Locale,
	t: FeaturedT,
) {
	return t('recordSummary', {
		weight: formatWeight(record.weight, weightUnit, locale),
		reps: record.reps,
		estimated: formatWeight(record.estimated1rm, weightUnit, locale),
	})
}

function achievementSummary(
	achievement: EarnedAchievement,
	locale: Locale,
	t: FeaturedT,
) {
	return achievement.backfilled
		? t('recognized')
		: t('earned', {
				date: formatAchievementDate(achievement.unlockedAt, locale),
			})
}

type CatalogT = {
	exercises: Translator<'catalog.exercises'>
	achievements: Translator<'catalog.achievements'>
	ranks: Translator<'catalog.ranks'>
	/** ACH-13: the member's own rank title style. */
	rankStyle: RankTitleStyle
}

function selectedItemPresentation(
	item: FeaturedProfileSelection,
	recordsById: Map<string, PersonalRecordEntry>,
	achievementsById: Map<string, EarnedAchievement>,
	ranksById: Map<string, RankDefinition>,
	routinesById: Map<string, Routine>,
	weightUnit: WeightUnit,
	locale: Locale,
	t: FeaturedT,
	catalog: CatalogT,
) {
	if (item.kind === 'RECORD') {
		const record = recordsById.get(item.referenceId)
		return {
			kindLabel: t('kind.record'),
			title: record
				? exerciseLabel(record.exerciseName, catalog.exercises)
				: t('missing.record'),
			detail: record
				? recordSummary(record, weightUnit, locale, t)
				: t('stale'),
		}
	}
	if (item.kind === 'ACHIEVEMENT') {
		const achievement = achievementsById.get(item.referenceId)
		return {
			kindLabel: t('kind.achievement'),
			title: achievement
				? achievementText(achievement, catalog.achievements).title
				: t('missing.achievement'),
			detail: achievement
				? achievementSummary(achievement, locale, t)
				: t('stale'),
		}
	}
	if (item.kind === 'ROUTINE') {
		const routine = routinesById.get(item.referenceId)
		return {
			kindLabel: t('kind.routine'),
			title: routine?.name ?? t('missing.routine'),
			detail: routine ? routineSummary(routine, t) : t('stale'),
		}
	}
	const rank = ranksById.get(item.referenceId)
	return {
		rankId: rank?.id,
		kindLabel: t('kind.rank'),
		title: rank
			? rankText(rank, catalog.ranks, catalog.rankStyle).title
			: t('missing.rank'),
		detail: rank
			? rankText(rank, catalog.ranks, catalog.rankStyle).description
			: t('stale'),
	}
}

/** Rows of each list of choices shown before "Show N more" (UX-12). */
const CHOICES_SHOWN = 5

export function FeaturedRecordsSettingsCard({
	username,
	weightUnit,
	accountRoutinesRule,
}: FeaturedRecordsSettingsCardProps) {
	const errorText = useApiErrorMessage()
	const locale = useLocale() as Locale
	const t = useTranslations('settings.featuredItems')
	const selectionsQuery = useFeaturedProfileItems()
	const profileQuery = usePublicUser(username)
	const achievementsQuery = useAchievements()
	const routinesQuery = useRoutines()
	const replaceItems = useReplaceFeaturedProfileItems()
	const { push } = useToast()
	const tSharing = useTranslations('routines.sharing')
	const catalog: CatalogT = {
		exercises: useTranslations('catalog.exercises'),
		achievements: useTranslations('catalog.achievements'),
		ranks: useTranslations('catalog.ranks'),
		rankStyle: useOwnRankTitleStyle(),
	}
	const [drafts, setDrafts] = useState<FeaturedProfileSelection[]>([])

	useEffect(() => {
		if (selectionsQuery.data) setDrafts(selectionsQuery.data.items)
	}, [selectionsQuery.data])

	const records = profileQuery.data?.personalRecords ?? EMPTY_RECORDS
	const achievements =
		achievementsQuery.data?.achievements ?? EMPTY_ACHIEVEMENTS
	const routines = routinesQuery.data ?? EMPTY_ROUTINES
	/**
	 * PROF-08/ROUT-04: only routines somebody else could actually reach are
	 * offered. Featuring one nobody can open would show the owner a slot that
	 * never renders, and the account rule caps every routine's own setting.
	 */
	const shareableRoutines = useMemo(
		() =>
			routines.filter(
				routine =>
					effectiveRoutineVisibility(
						accountRoutinesRule,
						routine.visibility,
					) !== 'PRIVATE',
			),
		[routines, accountRoutinesRule],
	)
	const reachedRanks = useMemo(
		() => ranksReached(achievementsQuery.data?.rank?.currentRank.id),
		[achievementsQuery.data?.rank?.currentRank.id],
	)
	const recordsById = useMemo(
		() => new Map(records.map(record => [record.exerciseId, record])),
		[records],
	)
	const achievementsById = useMemo(
		() =>
			new Map(achievements.map(achievement => [achievement.id, achievement])),
		[achievements],
	)
	const ranksById = useMemo(
		() => new Map(reachedRanks.map(rank => [rank.id, rank])),
		[reachedRanks],
	)
	const routinesById = useMemo(
		() => new Map(shareableRoutines.map(routine => [routine.id, routine])),
		[shareableRoutines],
	)
	const selectedKeys = useMemo(
		() => new Set(drafts.map(featuredProfileSelectionKey)),
		[drafts],
	)
	const availableRecords = records.filter(
		record => !selectedKeys.has(`RECORD:${record.exerciseId}`),
	)
	const availableAchievements = achievements.filter(
		achievement => !selectedKeys.has(`ACHIEVEMENT:${achievement.id}`),
	)
	const availableRanks = reachedRanks.filter(
		rank => !selectedKeys.has(`RANK:${rank.id}`),
	)
	const availableRoutines = shareableRoutines.filter(
		routine => !selectedKeys.has(`ROUTINE:${routine.id}`),
	)
	// Design system §20.2: each list of choices shows its first rows and names
	// how many more there are, so the card never runs the page long.
	const shownRecords = useShowMore(availableRecords, CHOICES_SHOWN)
	const shownAchievements = useShowMore(availableAchievements, CHOICES_SHOWN)
	const shownRoutines = useShowMore(availableRoutines, CHOICES_SHOWN)
	const shownRanks = useShowMore(availableRanks, CHOICES_SHOWN)
	const hasSelectedRank = drafts.some(item => item.kind === 'RANK')
	const slotsFull = drafts.length >= FEATURED_PROFILE_ITEMS_MAX
	const savedKeys =
		selectionsQuery.data?.items.map(featuredProfileSelectionKey).join('|') ?? ''
	const draftKeys = drafts.map(featuredProfileSelectionKey).join('|')
	const hasChanges = savedKeys !== draftKeys
	const isLoading =
		selectionsQuery.isLoading ||
		profileQuery.isLoading ||
		achievementsQuery.isLoading ||
		routinesQuery.isLoading
	const error =
		selectionsQuery.error ??
		profileQuery.error ??
		achievementsQuery.error ??
		routinesQuery.error

	const save = () => {
		replaceItems.mutate(buildFeaturedProfileRequest(drafts), {
			onSuccess: () => {
				push({
					title: t('savedTitle'),
					description: t('savedDescription'),
					variant: 'success',
				})
			},
			onError: mutationError => {
				push({
					title: t('failedTitle'),
					description: errorText(mutationError),
					variant: 'destructive',
				})
			},
		})
	}

	return (
		<Card>
			<CardHeader>
				<div className="flex items-center gap-2">
					<Bookmark className="size-5 text-ink-3" aria-hidden />
					<CardTitle>{t('title')}</CardTitle>
				</div>
				<Explanation
					summary={t('descriptionSummary', { max: FEATURED_PROFILE_ITEMS_MAX })}
				>
					<p>{t('description', { max: FEATURED_PROFILE_ITEMS_MAX })}</p>
				</Explanation>
			</CardHeader>
			<CardContent className="space-y-5">
				{isLoading ? (
					<div className="type-body-sm flex items-center justify-center gap-2 py-8 text-ink-3">
						<Loader2 className="size-4 animate-spin" aria-hidden />
						{t('loading')}
					</div>
				) : error ? (
					<div
						role="alert"
						className="border border-destructive bg-surface p-4"
					>
						<p className="type-body-sm text-destructive">{errorText(error)}</p>
						<Button
							type="button"
							variant="outline"
							size="sm"
							className="mt-3"
							onClick={() => {
								void selectionsQuery.refetch()
								void profileQuery.refetch()
								void achievementsQuery.refetch()
								void routinesQuery.refetch()
							}}
						>
							{t('tryAgain')}
						</Button>
					</div>
				) : (
					<>
						<div>
							<p className="type-label border-b border-rule pb-2 text-ink-3">
								{t('profileOrder')}
							</p>
							{drafts.length ? (
								<div>
									{drafts.map((item, index) => {
										const presentation = selectedItemPresentation(
											item,
											recordsById,
											achievementsById,
											ranksById,
											routinesById,
											weightUnit,
											locale,
											t,
											catalog,
										)
										return (
											<div
												key={featuredProfileSelectionKey(item)}
												className="rule-row grid gap-3 py-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center"
											>
												<div className="flex min-w-0 gap-3">
													{'rankId' in presentation && presentation.rankId ? (
														<RankCrest
															rankId={presentation.rankId}
															titleStyle={catalog.rankStyle}
															className="mt-0.5 size-5"
														/>
													) : null}
													<div className="min-w-0">
														<p className="type-body-sm text-ink-3">
															{presentation.kindLabel}
														</p>
														<p className="type-panel text-foreground">
															{presentation.title}
														</p>
														<p className="type-body-sm text-ink-3">
															{presentation.detail}
														</p>
													</div>
												</div>
												<div className="flex items-center gap-1">
													<Button
														type="button"
														variant="ghost"
														size="icon"
														aria-label={t('moveUp', {
															title: presentation.title,
														})}
														disabled={index === 0}
														onClick={() =>
															setDrafts(current =>
																moveFeaturedProfileItem(
																	current,
																	index,
																	index - 1,
																),
															)
														}
													>
														<ArrowUp className="size-4" aria-hidden />
													</Button>
													<Button
														type="button"
														variant="ghost"
														size="icon"
														aria-label={t('moveDown', {
															title: presentation.title,
														})}
														disabled={index === drafts.length - 1}
														onClick={() =>
															setDrafts(current =>
																moveFeaturedProfileItem(
																	current,
																	index,
																	index + 1,
																),
															)
														}
													>
														<ArrowDown className="size-4" aria-hidden />
													</Button>
													<Button
														type="button"
														variant="ghost"
														size="icon"
														aria-label={t('remove', {
															title: presentation.title,
														})}
														onClick={() =>
															setDrafts(current =>
																removeFeaturedProfileItem(
																	current,
																	featuredProfileSelectionKey(item),
																),
															)
														}
													>
														<Trash2
															className="size-4 text-destructive"
															aria-hidden
														/>
													</Button>
												</div>
											</div>
										)
									})}
								</div>
							) : (
								<p className="type-body-sm py-4 text-ink-3">{t('none')}</p>
							)}
						</div>

						{availableRecords.length ? (
							<div>
								<p className="type-label border-b border-rule pb-2 text-ink-3">
									{t('availableRecords')}
								</p>
								<div id="featured-choices-records">
									{shownRecords.visible.map(record => (
										<div
											key={record.exerciseId}
											className="rule-row flex flex-col gap-3 py-3 sm:flex-row sm:items-center sm:justify-between"
										>
											<div>
												<p className="type-panel text-foreground">
													{exerciseLabel(
														record.exerciseName,
														catalog.exercises,
													)}
												</p>
												<p className="type-body-sm text-ink-3">
													{recordSummary(record, weightUnit, locale, t)}
												</p>
											</div>
											<Button
												type="button"
												variant="outline"
												size="sm"
												aria-label={t('featureItem', {
													name: exerciseLabel(
														record.exerciseName,
														catalog.exercises,
													),
												})}
												disabled={slotsFull}
												onClick={() =>
													setDrafts(current =>
														addFeaturedProfileItem(
															current,
															'RECORD',
															record.exerciseId,
														),
													)
												}
											>
												<Plus className="size-4" aria-hidden />{' '}
												{t('feature')}{' '}
											</Button>{' '}
										</div>
									))}
								</div>
								<ShowMoreButton
									label={shownRecords.label}
									expanded={shownRecords.expanded}
									onToggle={shownRecords.toggle}
									controls="featured-choices-records"
								/>
							</div>
						) : records.length === 0 ? (
							<p className="type-body-sm text-ink-3">{t('noRecords')}</p>
						) : null}

						<div>
							<div className="flex items-center gap-2 border-b border-rule pb-2">
								<Medal className="size-4 text-ink-3" aria-hidden />
								<p className="type-label text-ink-3">{t('earnedMedals')}</p>
							</div>
							{availableAchievements.length ? (
								<>
									<div id="featured-choices-medals">
										{shownAchievements.visible.map(achievement => (
											<div
												key={achievement.id}
												className="rule-row flex flex-col gap-3 py-3 sm:flex-row sm:items-center sm:justify-between"
											>
												<div className="min-w-0">
													<p className="type-panel text-foreground">
														{
															achievementText(achievement, catalog.achievements)
																.title
														}
													</p>
													<p className="type-body-sm text-ink-2">
														{
															achievementText(achievement, catalog.achievements)
																.description
														}
													</p>
													<p className="type-body-sm text-ink-3">
														{achievementSummary(achievement, locale, t)}
													</p>
												</div>
												<Button
													type="button"
													variant="outline"
													size="sm"
													aria-label={t('featureItem', {
														name: achievementText(
															achievement,
															catalog.achievements,
														).title,
													})}
													disabled={slotsFull}
													onClick={() =>
														setDrafts(current =>
															addFeaturedProfileItem(
																current,
																'ACHIEVEMENT',
																achievement.id,
															),
														)
													}
												>
													<Plus className="size-4" aria-hidden />{' '}
													{t('feature')}{' '}
												</Button>{' '}
											</div>
										))}
									</div>
									<ShowMoreButton
										label={shownAchievements.label}
										expanded={shownAchievements.expanded}
										onToggle={shownAchievements.toggle}
										controls="featured-choices-medals"
									/>
								</>
							) : achievementsQuery.data?.analyticsReady ? (
								<p className="type-body-sm py-4 text-ink-3">
									{achievements.length ? t('allMedalsFeatured') : t('noMedals')}
								</p>
							) : (
								<p className="type-body-sm py-4 text-ink-3">
									{t('medalsPreparing')}
								</p>
							)}
						</div>

						<div>
							<div className="flex items-center gap-2 border-b border-rule pb-2">
								<Dumbbell className="size-4 text-ink-3" aria-hidden />
								<p className="type-label text-ink-3">{t('sharedRoutines')}</p>
							</div>
							{availableRoutines.length ? (
								<>
									<div id="featured-choices-routines">
										{shownRoutines.visible.map(routine => {
											const cap = describeVisibilityCap(
												accountRoutinesRule,
												routine.visibility,
												tSharing,
											)
											return (
												<div
													key={routine.id}
													className="rule-row flex flex-col gap-3 py-3 sm:flex-row sm:items-center sm:justify-between"
												>
													<div className="min-w-0">
														<p className="type-panel text-foreground">
															{routine.name}
														</p>
														<p className="type-body-sm text-ink-3">
															{routineSummary(routine, t)}
														</p>
														{cap ? (
															<PrivacyCapNote
																text={cap}
																section="routines"
																className="type-body-sm text-ink-3"
															/>
														) : null}
													</div>
													<Button
														type="button"
														variant="outline"
														size="sm"
														aria-label={t('featureItem', {
															name: routine.name,
														})}
														disabled={slotsFull}
														onClick={() =>
															setDrafts(current =>
																addFeaturedProfileItem(
																	current,
																	'ROUTINE',
																	routine.id,
																),
															)
														}
													>
														<Plus className="size-4" aria-hidden />{' '}
														{t('feature')}
													</Button>{' '}
												</div>
											)
										})}
									</div>
									<ShowMoreButton
										label={shownRoutines.label}
										expanded={shownRoutines.expanded}
										onToggle={shownRoutines.toggle}
										controls="featured-choices-routines"
									/>
								</>
							) : (
								<p className="type-body-sm py-4 text-ink-3">
									{describeNoFeaturableRoutines(
										accountRoutinesRule,
										{
											routines: routines.length,
											shareable: shareableRoutines.length,
										},
										tSharing,
									)}
								</p>
							)}
						</div>

						<div>
							<div className="flex items-center gap-2 border-b border-rule pb-2">
								<Award className="size-4 text-ink-3" aria-hidden />
								<p className="type-label text-ink-3">{t('reachedRanks')}</p>
							</div>
							{availableRanks.length ? (
								<>
									<div id="featured-choices-ranks">
										{shownRanks.visible.map(rank => (
											<div
												key={rank.id}
												className="rule-row flex flex-col gap-3 py-3 sm:flex-row sm:items-center sm:justify-between"
											>
												<div className="flex min-w-0 gap-3">
													<RankCrest
														rankId={rank.id}
														titleStyle={catalog.rankStyle}
														className="mt-0.5 size-5"
													/>
													<div className="min-w-0">
														<p className="type-panel text-foreground">
															{
																rankText(rank, catalog.ranks, catalog.rankStyle)
																	.title
															}
														</p>
														<p className="type-body-sm text-ink-2">
															{
																rankText(rank, catalog.ranks, catalog.rankStyle)
																	.description
															}
														</p>
													</div>
												</div>
												<Button
													type="button"
													variant="outline"
													size="sm"
													aria-label={t('featureRankLabel', {
														title: rankText(
															rank,
															catalog.ranks,
															catalog.rankStyle,
														).title,
													})}
													disabled={slotsFull || hasSelectedRank}
													onClick={() =>
														setDrafts(current =>
															addFeaturedProfileItem(current, 'RANK', rank.id),
														)
													}
												>
													<Plus className="size-4" aria-hidden />{' '}
													{t('featureRank')}{' '}
												</Button>{' '}
											</div>
										))}
									</div>
									<ShowMoreButton
										label={shownRanks.label}
										expanded={shownRanks.expanded}
										onToggle={shownRanks.toggle}
										controls="featured-choices-ranks"
									/>
								</>
							) : (
								<p className="type-body-sm py-4 text-ink-3">
									{hasSelectedRank
										? t('rankAlreadyFeatured')
										: t('ranksPreparing')}
								</p>
							)}
							{hasSelectedRank && availableRanks.length ? (
								<p className="type-body-sm pt-2 text-ink-3">
									{t('removeRankFirst')}
								</p>
							) : null}
						</div>

						<div className="flex flex-wrap items-center justify-between gap-3 pt-2">
							<p className="type-body-sm text-ink-3">
								{t('slotsUsed', {
									used: drafts.length,
									max: FEATURED_PROFILE_ITEMS_MAX,
								})}
							</p>
							<Button
								type="button"
								onClick={save}
								disabled={!hasChanges || replaceItems.isPending}
							>
								{replaceItems.isPending ? (
									<Loader2 className="size-4 animate-spin" aria-hidden />
								) : null}
								{t('save')}
							</Button>
						</div>
					</>
				)}
			</CardContent>
		</Card>
	)
}
