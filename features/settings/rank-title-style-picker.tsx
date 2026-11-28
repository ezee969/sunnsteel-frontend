'use client'

import {
	RANK_TITLE_STYLES,
	type RankTitleStyle,
	RENAISSANCE_RANK_DEFINITIONS,
} from '@sunsteel/contracts'
import { useTranslations } from 'next-intl'

import { ToggleOption, ToggleRow } from '@/components/ui/toggle-row'
import { rankText } from '@/i18n/catalog'

/**
 * ACH-13 (design system §37.1): the three title styles as one in-page choice
 * (§28.2), with the whole ladder in the chosen style under it, so a member
 * sees what they are choosing rather than a label. Used by Settings and by
 * the onboarding step.
 */
export function RankTitleStylePicker({
	value,
	onChange,
	disabled = false,
	labelId,
}: {
	value: RankTitleStyle
	onChange: (style: RankTitleStyle) => void
	disabled?: boolean
	/** The id of the element that names the choice. */
	labelId: string
}) {
	const t = useTranslations('settings.rankTitles')
	const tRanks = useTranslations('catalog.ranks')
	const ladder = RENAISSANCE_RANK_DEFINITIONS.map(
		rank => rankText(rank, tRanks, value).title,
	)

	return (
		<div className="space-y-3">
			<ToggleRow aria-labelledby={labelId}>
				{RANK_TITLE_STYLES.map(style => (
					<ToggleOption
						key={style}
						pressed={style === value}
						disabled={disabled}
						onClick={() => {
							if (style !== value) onChange(style)
						}}
					>
						{t(`styles.${style}`)}
					</ToggleOption>
				))}
			</ToggleRow>
			<p className="type-body-sm max-w-[68ch] text-ink-2" aria-live="polite">
				{t('ladder', { ladder: ladder.join(' → ') })}
			</p>
		</div>
	)
}
