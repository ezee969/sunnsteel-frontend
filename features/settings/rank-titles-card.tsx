'use client'

import type { RankTitleStyle, UserProfile } from '@sunsteel/contracts'
import { Medal } from 'lucide-react'
import { useTranslations } from 'next-intl'

import { SaveStatus } from '@/components/layout/save-status'
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from '@/components/ui/card'
import { useToast } from '@/components/ui/toast'
import { useApiErrorMessage } from '@/hooks/use-api-error-message'
import {
	ownRankTitleStyle,
	useUpdateRankTitleStyle,
} from '@/lib/api/hooks/useRankTitleStyle'

import { RankTitleStylePicker } from './rank-title-style-picker'

/**
 * ACH-13: how the member's rank titles read, wherever their rank appears --
 * to them and to anyone who may see it. Saved when chosen (§28.7). Until a
 * choice is made, the note says what other people read.
 */
export function RankTitlesCard({ profile }: { profile: UserProfile }) {
	const t = useTranslations('settings.rankTitles')
	const errorText = useApiErrorMessage()
	const { push } = useToast()
	const update = useUpdateRankTitleStyle()
	const current = ownRankTitleStyle(profile)
	const chosen = !!profile.rankTitleStyle

	const choose = (style: RankTitleStyle) =>
		update.mutate(style, {
			onError: error =>
				push({
					title: t('saveFailed'),
					description: errorText(error),
					variant: 'destructive',
				}),
		})

	return (
		<Card id="rank-titles" className="scroll-mt-24">
			<CardHeader>
				<div className="flex items-center gap-2">
					<Medal className="h-5 w-5 text-primary" aria-hidden />
					<CardTitle id="rank-titles-title">{t('title')}</CardTitle>
				</div>
				<CardDescription>{t('description')}</CardDescription>
			</CardHeader>
			<CardContent className="space-y-3">
				<RankTitleStylePicker
					value={current}
					onChange={choose}
					disabled={update.isPending}
					labelId="rank-titles-title"
				/>
				<SaveStatus pending={update.isPending} saved={update.isSuccess} />
				{chosen ? null : (
					<p className="type-body-sm max-w-[68ch] text-ink-3">
						{t('notChosen')}
					</p>
				)}
			</CardContent>
		</Card>
	)
}
