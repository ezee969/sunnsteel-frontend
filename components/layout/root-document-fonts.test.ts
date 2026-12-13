import { readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

import { describe, expect, it } from 'vitest'

import {
	capsFamilies,
	fallbackFamilies,
	FONT_FALLBACKS,
	fontFallbackCss,
} from '@/scripts/font-fallbacks.mjs'

/**
 * ui-pass lote 8 (design system §5.1): every font RootDocument loads is drawn
 * in faces of our own until it arrives, one per loaded weight, which
 * scripts/generate-font-fallbacks.mjs writes to app/styles/font-fallbacks.css.
 * A font or a weight added without its faces, or a face edited by hand,
 * fails here.
 */

const ROOT = resolve(__dirname, '../..')
const REGENERATE = 'run node scripts/generate-font-fallbacks.mjs'

const read = (...path: string[]) =>
	readFileSync(join(ROOT, ...path), 'utf8').replace(/\r\n/g, '\n')

/** Each next/font call in RootDocument as written: next/font needs literals. */
function loadedFonts() {
	const source = read('components', 'layout', 'root-document.tsx')
	return [...source.matchAll(/^const \w+ = (\w+)\(\{\n([\s\S]*?)\n\}\)/gm)].map(
		([, loader, options]) => ({
			family: loader.replace(/_/g, ' '),
			weights:
				options
					.match(/\bweight: \[([^\]]*)\]/)?.[1]
					.match(/\d+/g)
					?.map(Number) ?? null,
			adjustFontFallback: options.match(/adjustFontFallback: (\w+)/)?.[1],
			display: options.match(/\bdisplay: '(\w+)'/)?.[1],
			fallback: [
				...(options.match(/\bfallback: \[([^\]]*)\]/)?.[1] ?? '').matchAll(
					/"([^"]+)"/g,
				),
			].map(([, name]) => name),
		}),
	)
}

/** `family|weight` for every face the stylesheet declares. */
function declaredFaces() {
	const css = read('app', 'styles', 'font-fallbacks.css')
	return new Set(
		[
			...css.matchAll(
				/@font-face \{\n {2}font-family: '([^']+)';\n[^}]*?font-weight: (\d+);/g,
			),
		].map(([, family, weight]) => `${family}|${weight}`),
	)
}

describe('font fallbacks', () => {
	it('the stylesheet is what the script writes', () => {
		expect(read('app', 'styles', 'font-fallbacks.css'), REGENERATE).toBe(
			fontFallbackCss(),
		)
	})

	it('both stylesheets load it', () => {
		expect(read('app', 'styles', 'shared.css')).toContain(
			"@import './font-fallbacks.css';",
		)
	})

	it('every font RootDocument loads names its own faces, not next/font’s', () => {
		const fonts = loadedFonts()
		expect(fonts.map(font => font.family).sort()).toEqual(
			FONT_FALLBACKS.map(font => font.family).sort(),
		)
		for (const font of fonts) {
			const fallbacks = FONT_FALLBACKS.find(f => f.family === font.family)!
			expect(font.adjustFontFallback, font.family).toBe('false')
			expect(font.fallback, font.family).toEqual(
				fallbackFamilies(fallbacks).map(name => `'${name}'`),
			)
		}
	})

	// ui-pass lote 16 (componente 30): a font that comes late is not used for
	// that visit, rather than moving the page when it lands.
	it('every font RootDocument loads is optional', () => {
		const fonts = loadedFonts()
		expect(fonts.length).toBeGreaterThan(0)
		for (const font of fonts) expect(font.display, font.family).toBe('optional')
	})

	it('every loaded weight has a face in each fallback, and no other weight', () => {
		const declared = declaredFaces()
		for (const font of loadedFonts()) {
			const fallbacks = FONT_FALLBACKS.find(f => f.family === font.family)!
			// A variable file (no `weight`) loads them all: its faces are the
			// weights the type ranks set.
			if (font.weights)
				expect(fallbacks.weights, font.family).toEqual(font.weights)
			for (const family of fallbackFamilies(fallbacks))
				for (const weight of font.weights ?? fallbacks.weights)
					expect(
						declared.has(`${family}|${weight}`),
						`${family} ${weight}`,
					).toBe(true)
		}
		expect(declared.size).toBe(
			FONT_FALLBACKS.reduce(
				(sum, font) =>
					sum +
					font.weights.length * fallbackFamilies(font).length +
					(font.caps?.weights.length ?? 0) * capsFamilies(font).length,
				0,
			),
		)
	})

	// ui-pass lote 11: `type-button` sets Oswald in capitals, drawn until it
	// arrives in faces sized to them, which RootDocument names after Oswald.
	it('the caps faces are declared, and RootDocument names them', () => {
		const declared = declaredFaces()
		const source = read('components', 'layout', 'root-document.tsx')
		const named = [
			...(
				source.match(/^const OSWALD_CAPS_FALLBACK = \[([^\]]*)\]/m)?.[1] ?? ''
			).matchAll(/"([^"]+)"/g),
		].map(([, name]) => name)
		const oswald = FONT_FALLBACKS.find(font => font.family === 'Oswald')!
		expect(capsFamilies(oswald).length).toBeGreaterThan(0)
		expect(named).toEqual(capsFamilies(oswald).map(name => `'${name}'`))
		for (const family of capsFamilies(oswald))
			for (const weight of oswald.caps!.weights)
				expect(declared.has(`${family}|${weight}`), family).toBe(true)
		expect(read('app', 'styles', 'shared.css')).toMatch(
			/\.type-button \{[^}]*font-family: var\(--font-oswald-caps, var\(--font-oswald\)\)/,
		)
	})
})
