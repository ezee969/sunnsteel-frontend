import { createHash } from 'node:crypto'
import { readdirSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

import { describe, expect, it } from 'vitest'

import {
	capsFamilies,
	fallbackFamilies,
	FONT_FALLBACKS,
	fontFallbackCss,
} from '@/scripts/font-fallbacks.mjs'

import { BASE_FONTS, DATA_FONTS, FONT_FILES } from './font-preloads'

/**
 * The fonts come from the repository: public/fonts holds the files,
 * app/styles/fonts.css declares them with Google's subsets and names each
 * family in a `--font-*` variable, and RootDocument preloads the latin files.
 * Until a font arrives its text is drawn in faces of our own, one per loaded
 * weight, which scripts/generate-font-fallbacks.mjs writes to
 * app/styles/font-fallbacks.css (ui-pass lote 8, design system §5.1). A font
 * or a weight added without its faces, a file without its preload, or a
 * face edited by hand, fails here.
 */

const ROOT = resolve(__dirname, '../..')
const REGENERATE = 'run node scripts/generate-font-fallbacks.mjs'
const FONT_DIR = join(ROOT, 'public', 'fonts')

const read = (...path: string[]) =>
	readFileSync(join(ROOT, ...path), 'utf8').replace(/\r\n/g, '\n')

/** Every @font-face fonts.css declares, as written. */
function declaredFonts() {
	const css = read('app', 'styles', 'fonts.css')
	return [
		...css.matchAll(
			/@font-face \{\n {2}font-family: '([^']+)';\n {2}font-style: (\w+);\n {2}font-weight: ([\d ]+);\n {2}font-display: (\w+);\n {2}src: url\('([^']+)'\) format\('woff2'\);\n {2}unicode-range: ([^;]+);\n\}/g,
		),
	].map(([, family, style, weight, display, url, range]) => ({
		family,
		style,
		weight,
		display,
		url,
		latin: range.startsWith('U+00??'),
	}))
}

/** Each family, with the weights its faces load (null for a variable range). */
function loadedFonts() {
	const faces = declaredFonts()
	return [...new Set(faces.map(face => face.family))].map(family => {
		const weights = [
			...new Set(faces.filter(f => f.family === family).map(f => f.weight)),
		]
		return {
			family,
			weights: weights.some(w => w.includes(' '))
				? null
				: weights.map(Number).sort((a, b) => a - b),
		}
	})
}

/** The `--font-*` variables fonts.css declares on :root. */
function fontVariables() {
	const css = read('app', 'styles', 'fonts.css')
	return Object.fromEntries(
		[...css.matchAll(/^ {2}(--font-[a-z-]+): ([^;]+);$/gm)].map(
			([, name, value]) => [name, value.split(', ')],
		),
	)
}

/** `family|weight` for every face font-fallbacks.css declares. */
function declaredFallbacks() {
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

	it('both stylesheets load the faces and their fallbacks', () => {
		const shared = read('app', 'styles', 'shared.css')
		expect(shared).toContain("@import './fonts.css';")
		expect(shared).toContain("@import './font-fallbacks.css';")
	})

	it('every family names its own fallback faces, not next/font’s', () => {
		const fonts = loadedFonts()
		expect(fonts.map(font => font.family).sort()).toEqual(
			FONT_FALLBACKS.map(font => font.family).sort(),
		)
		const variables = Object.values(fontVariables())
		for (const font of fonts) {
			const fallbacks = FONT_FALLBACKS.find(f => f.family === font.family)!
			expect(variables, font.family).toContainEqual([
				`'${font.family}'`,
				...fallbackFamilies(fallbacks).map(name => `'${name}'`),
			])
		}
	})

	// ui-pass lote 16 (componente 30): a font that comes late is not used for
	// that visit, rather than moving the page when it lands.
	it('every face is optional', () => {
		const faces = declaredFonts()
		expect(faces.length).toBeGreaterThan(0)
		for (const face of faces) {
			expect(face.display, face.url).toBe('optional')
			expect(face.style, face.url).toBe('normal')
		}
	})

	it('every loaded weight has a face in each fallback, and no other weight', () => {
		const declared = declaredFallbacks()
		for (const font of loadedFonts()) {
			const fallbacks = FONT_FALLBACKS.find(f => f.family === font.family)!
			// A variable range loads them all: its faces are the weights the type
			// ranks set.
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
	// arrives in faces sized to them, which fonts.css names after Oswald.
	it('the caps faces are declared, and the caps variable names them', () => {
		const declared = declaredFallbacks()
		const oswald = FONT_FALLBACKS.find(font => font.family === 'Oswald')!
		expect(capsFamilies(oswald).length).toBeGreaterThan(0)
		expect(fontVariables()['--font-oswald-caps']).toEqual([
			"'Oswald'",
			...capsFamilies(oswald).map(name => `'${name}'`),
		])
		for (const family of capsFamilies(oswald))
			for (const weight of oswald.caps!.weights)
				expect(declared.has(`${family}|${weight}`), family).toBe(true)
		expect(read('app', 'styles', 'shared.css')).toMatch(
			/\.type-button \{[^}]*font-family: var\(--font-oswald-caps, var\(--font-oswald\)\)/,
		)
	})
})

describe('fonts from the repository', () => {
	it('every file is in public/fonts, named by its content, and declared', () => {
		const urls = new Set(declaredFonts().map(face => face.url))
		const files = readdirSync(FONT_DIR)
		expect(files.length).toBeGreaterThan(0)
		for (const file of files) {
			// The name carries the file's hash, which is what lets the server
			// keep it for a year: a changed file is a new name.
			const hash = file.match(/\.([0-9a-f]{8})\.woff2$/)?.[1]
			const content = readFileSync(join(FONT_DIR, file))
			expect(hash, file).toBe(
				createHash('sha256').update(content).digest('hex').slice(0, 8),
			)
			expect(urls.has(`/fonts/${file}`), `${file} is not declared`).toBe(true)
		}
		for (const url of urls)
			expect(files, url).toContain(url.replace('/fonts/', ''))
	})

	it("the preloads are the latin files, each family's, split into the base and the data faces", () => {
		const latin = [
			...new Set(
				declaredFonts()
					.filter(face => face.latin)
					.map(face => face.url),
			),
		]
		expect(Object.values(FONT_FILES).sort()).toEqual(latin.sort())
		// One latin file per family, two for Space Mono (a file per weight).
		expect(new Set(declaredFonts().map(face => face.family)).size).toBe(6)
		expect([...BASE_FONTS, ...DATA_FONTS].sort()).toEqual(
			Object.keys(FONT_FILES).sort(),
		)
		const preloads = read('components', 'layout', 'font-preloads.ts')
		expect(preloads).toMatch(
			/preload\(FONT_FILES\[file\], \{\n\s*as: 'font',\n\s*type: 'font\/woff2',\n\s*crossOrigin: '',/,
		)
	})

	// ui-pass, Para después (las precargas de fuente): every page preloads the
	// base faces; the pages that draw numbers add the data faces, so Login, the
	// password and the legal pages download no face they never draw.
	it('RootDocument preloads the base faces, and the pages of data add theirs', () => {
		const root = read('components', 'layout', 'root-document.tsx')
		expect(root).toContain('preloadFonts(BASE_FONTS)')
		expect(root).not.toMatch(/from 'next\/font/)
		for (const layout of [
			['(protected)', 'layout.tsx'],
			['(public)', 'members', '[identifier]', 'layout.tsx'],
			['(public)', 'shared', 'sessions', '[token]', 'layout.tsx'],
			['(public)', 'shared', 'routines', '[token]', 'layout.tsx'],
		])
			expect(
				read('app', '[locale]', '(app)', ...layout),
				layout.join('/'),
			).toContain('preloadFonts(DATA_FONTS)')
		for (const group of ['(auth)', '(public)'])
			expect(
				read('app', '[locale]', '(app)', group, 'layout.tsx'),
			).not.toContain('preloadFonts(')
		// One set for the whole site: a prefetch brings the preloads of the page
		// it points to, so site pages that differed downloaded each other's.
		expect(read('app', '[locale]', '(site)', 'layout.tsx')).toContain(
			"preloadFonts(['spaceMono', 'bebas'])",
		)
	})

	it('the server keeps the files for a year, and the worker precaches them', () => {
		const config = read('next.config.ts')
		expect(config).toMatch(
			/source: '\/fonts\/:file\*',\n\s*headers: \[\n\s*\{\n\s*key: 'Cache-Control',\n\s*value: 'public, max-age=31536000, immutable',/,
		)
		expect(config).toContain("const FONT_DIR = 'public/fonts'")
		expect(config).toContain('...fontEntries,')
	})
})
