import { readFileSync } from 'node:fs'
import { join } from 'node:path'

import { RANK_DEFINITIONS, RANK_TITLE_STYLES } from '@sunsteel/contracts'
import { describe, expect, it } from 'vitest'

import {
	isRankId,
	RANK_CREST_COLOR_CLASS,
	RANK_CREST_COLOR_CLASS_BY_STYLE,
	rankCrestColorClass,
	rankCrestTier,
	rankPigmentVar,
	UNREACHED_RANK_CREST_CLASS,
} from './rank-identity'

describe('rank identity', () => {
	it('gives every rank on the contract ladder its own pigment token', () => {
		const ids = RANK_DEFINITIONS.map(rank => rank.id)
		expect(Object.keys(RANK_CREST_COLOR_CLASS).sort()).toEqual([...ids].sort())
		for (const id of ids) {
			expect(RANK_CREST_COLOR_CLASS[id]).toBe(`text-rank-${id.toLowerCase()}`)
		}
		expect(new Set(Object.values(RANK_CREST_COLOR_CLASS)).size).toBe(ids.length)
	})

	it('never borrows a locked semantic role', () => {
		for (const className of Object.values(RANK_CREST_COLOR_CLASS)) {
			expect(className).not.toMatch(/honour|success|warning|destructive/)
		}
	})

	it('escalates the crest in ladder order, keyed by ID rather than title', () => {
		expect(RANK_DEFINITIONS.map(rank => rankCrestTier(rank.id))).toEqual([
			0, 1, 2, 3, 4, 5,
		])
		expect(rankCrestTier('Laureate')).toBe(-1)
		expect(rankCrestTier('EMPEROR')).toBe(-1)
	})

	it('draws a rank the member does not hold in ink-3', () => {
		expect(rankCrestColorClass('MAESTRO')).toBe('text-rank-maestro')
		expect(rankCrestColorClass('MAESTRO', false)).toBe(
			UNREACHED_RANK_CREST_CLASS,
		)
		expect(UNREACHED_RANK_CREST_CLASS).toBe('text-ink-3')
	})

	it('recognises only the ladder IDs', () => {
		expect(isRankId('ARTISAN')).toBe(true)
		expect(isRankId('toString')).toBe(false)
		expect(rankCrestColorClass('toString')).toBe(UNREACHED_RANK_CREST_CLASS)
	})

	it('colours each title style from its own palette (§37.8)', () => {
		const ids = RANK_DEFINITIONS.map(rank => rank.id)
		for (const style of RANK_TITLE_STYLES) {
			const classes = RANK_CREST_COLOR_CLASS_BY_STYLE[style]
			expect(Object.keys(classes).sort()).toEqual([...ids].sort())
			expect(new Set(Object.values(classes)).size).toBe(ids.length)
			for (const className of Object.values(classes))
				expect(className).not.toMatch(/honour|success|warning|destructive/)
		}
		expect(RANK_CREST_COLOR_CLASS_BY_STYLE.NEUTRAL).toBe(RANK_CREST_COLOR_CLASS)
		expect(rankCrestColorClass('MAESTRO', true, 'MASCULINE')).toBe(
			'text-rank-maestro-masculine',
		)
		expect(rankCrestColorClass('LAUREATE', true, 'FEMININE')).toBe(
			'text-rank-laureate-feminine',
		)
		// Unreached stays ink-3 in every style.
		expect(rankCrestColorClass('MAESTRO', false, 'FEMININE')).toBe(
			UNREACHED_RANK_CREST_CLASS,
		)
		expect(rankPigmentVar('ARTISAN')).toBe('var(--rank-artisan)')
		expect(rankPigmentVar('ARTISAN', 'FEMININE')).toBe(
			'var(--rank-artisan-feminine)',
		)
	})

	it('defines every style token the classes name, in light, dark and higher contrast', () => {
		const css = readFileSync(
			join(process.cwd(), 'app', 'styles', 'shared.css'),
			'utf8',
		)
		for (const id of RANK_DEFINITIONS.map(rank => rank.id.toLowerCase()))
			for (const style of ['masculine', 'feminine']) {
				const token = `--rank-${id}-${style}:`
				// :root, .dark and the @theme alias at least.
				expect(css.split(token).length - 1, token).toBeGreaterThanOrEqual(2)
				expect(css).toContain(
					`--color-rank-${id}-${style}: var(--rank-${id}-${style});`,
				)
			}
	})
})
