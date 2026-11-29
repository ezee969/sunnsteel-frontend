import {
	RANK_DEFINITIONS,
	type RankDefinition,
	type RankTitleStyle,
} from '@sunsteel/contracts'

/**
 * ACH-09. Each rank has an identity - a crest and a pigment -
 * keyed by the stable rank ID the contract returns, never by its title or by
 * a position a caller computed. Design system §19 owns the values and rules.
 */
export type RankId = RankDefinition['id']

/**
 * Literal class names, so Tailwind emits each one. The tokens are mark-grade
 * (3:1) and colour only the crest; the rank name beside it stays ink (§19.2).
 */
export const RANK_CREST_COLOR_CLASS: Record<RankId, string> = {
	INITIATE: 'text-rank-initiate',
	APPRENTICE: 'text-rank-apprentice',
	ARTISAN: 'text-rank-artisan',
	MAESTRO: 'text-rank-maestro',
	VIRTUOSO: 'text-rank-virtuoso',
	LAUREATE: 'text-rank-laureate',
}

/**
 * §37.8 (ACH-15): the Masculine and Feminine styles have palettes of their
 * own; Neutral keeps the classes above. Literal, so Tailwind emits each one.
 */
export const RANK_CREST_COLOR_CLASS_BY_STYLE: Record<
	RankTitleStyle,
	Record<RankId, string>
> = {
	NEUTRAL: RANK_CREST_COLOR_CLASS,
	MASCULINE: {
		INITIATE: 'text-rank-initiate-masculine',
		APPRENTICE: 'text-rank-apprentice-masculine',
		ARTISAN: 'text-rank-artisan-masculine',
		MAESTRO: 'text-rank-maestro-masculine',
		VIRTUOSO: 'text-rank-virtuoso-masculine',
		LAUREATE: 'text-rank-laureate-masculine',
	},
	FEMININE: {
		INITIATE: 'text-rank-initiate-feminine',
		APPRENTICE: 'text-rank-apprentice-feminine',
		ARTISAN: 'text-rank-artisan-feminine',
		MAESTRO: 'text-rank-maestro-feminine',
		VIRTUOSO: 'text-rank-virtuoso-feminine',
		LAUREATE: 'text-rank-laureate-feminine',
	},
}

/** The CSS custom property holding a rank's pigment in a title style. */
export function rankPigmentVar(id: RankId, style: RankTitleStyle = 'NEUTRAL') {
	const slug = id.toLowerCase()
	return style === 'NEUTRAL'
		? `var(--rank-${slug})`
		: `var(--rank-${slug}-${style.toLowerCase()})`
}

/** A rank the member does not hold yet is drawn in ink-3, never its pigment. */
export const UNREACHED_RANK_CREST_CLASS = 'text-ink-3'

export function isRankId(id: string): id is RankId {
	return Object.prototype.hasOwnProperty.call(RANK_CREST_COLOR_CLASS, id)
}

/**
 * The crest's tier: 0 for Initiate up to 5 for Laureate, following the
 * contract's ladder order. -1 for an ID the ladder does not know, which the
 * crest renders as nothing rather than guessing.
 */
export function rankCrestTier(id: string): number {
	return RANK_DEFINITIONS.findIndex(rank => rank.id === id)
}

export function rankCrestColorClass(
	id: string,
	reached = true,
	style: RankTitleStyle = 'NEUTRAL',
): string {
	if (!reached || !isRankId(id)) return UNREACHED_RANK_CREST_CLASS
	return RANK_CREST_COLOR_CLASS_BY_STYLE[style][id]
}
