import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'

import { describe, expect, it } from 'vitest'

import { APP_AREAS, type AppArea, AUTH_AREAS, MESSAGES, PUBLIC_AREAS } from '.'

/**
 * Each app route group hands the browser only the message areas its pages
 * read (AppMessages). This walks a group's files and everything they import,
 * transitively, collecting every namespace given to `useTranslations` or
 * `getTranslations`, and fails when one falls outside the group's list: a
 * missing area shows its keys on the page, and production logs nothing.
 */

const ROOT = resolve(__dirname, '..')
const GROUPS = join(ROOT, 'app', '[locale]', '(app)')

function sourcesIn(dir: string): string[] {
	return readdirSync(dir).flatMap(name => {
		const path = join(dir, name)
		if (statSync(path).isDirectory()) return sourcesIn(path)
		return /\.(tsx?|mjs)$/.test(name) && !name.includes('.test.') ? [path] : []
	})
}

function resolveImport(from: string, specifier: string): string | null {
	const base = specifier.startsWith('@/')
		? join(ROOT, specifier.slice(2))
		: specifier.startsWith('.')
			? resolve(dirname(from), specifier)
			: null
	if (!base) return null
	for (const candidate of [
		base,
		`${base}.ts`,
		`${base}.tsx`,
		`${base}.mjs`,
		join(base, 'index.ts'),
		join(base, 'index.tsx'),
	])
		if (
			/\.(tsx?|mjs)$/.test(candidate) &&
			existsSync(candidate) &&
			statSync(candidate).isFile()
		)
			return candidate
	return null
}

/** The areas a group's code reads, and any translator whose namespace is not a literal. */
function areasRead(group: string) {
	const areas = new Set<string>()
	const unreadable: string[] = []
	const seen = new Set<string>()
	const queue = sourcesIn(join(GROUPS, group))
	while (queue.length) {
		const file = queue.pop()!
		if (seen.has(file)) continue
		seen.add(file)
		const source = readFileSync(file, 'utf8')
		const specifiers = [
			// Runtime imports and re-exports; `import type` brings no code.
			...source.matchAll(
				/(?:^|\n)\s*(?:import\s+(?!type\s)(?:[^'"]*?\sfrom\s+)?|export\s+(?:\*|\{[^}]*\})\s+from\s+)['"]([^'"]+)['"]/g,
			),
			...source.matchAll(/import\(\s*['"]([^'"]+)['"]\s*\)/g),
		].map(match => match[1])
		for (const specifier of specifiers) {
			const target = resolveImport(file, specifier)
			if (target) queue.push(target)
		}
		for (const match of source.matchAll(
			/\b(?:useTranslations|getTranslations)\(\s*(?:\{[^}]*?namespace:\s*)?(['"`])([^'"`]*)\1/g,
		))
			areas.add(match[2].split('.')[0])
		if (
			/\b(?:useTranslations|getTranslations)\(\s*(?:\)|[^'"`{\s])/.test(source)
		)
			unreadable.push(relative(ROOT, file))
	}
	return { areas, unreadable, files: seen.size }
}

describe('the messages each app route group hands the browser', () => {
	it('APP_AREAS is every area but the site’s', () => {
		expect([...APP_AREAS].sort()).toEqual(
			Object.keys(MESSAGES.en)
				.filter(area => area !== 'site' && area !== 'sitePages')
				.sort(),
		)
	})

	const groups: [string, readonly AppArea[], string][] = [
		['(auth)', AUTH_AREAS, 'AUTH_AREAS'],
		['(public)', PUBLIC_AREAS, 'PUBLIC_AREAS'],
		['(protected)', APP_AREAS, 'APP_AREAS'],
	]

	for (const [group, list, name] of groups) {
		it(`${group} reads only the areas its layout hands it`, () => {
			const read = areasRead(group)
			expect(read.files).toBeGreaterThan(10)
			expect(
				read.unreadable,
				'a translator without a literal namespace',
			).toEqual([])
			expect(
				[...read.areas].filter(area => !list.includes(area as AppArea)),
				`add these to ${name} in messages/index.ts`,
			).toEqual([])
			expect(list).toContain('core')
			const layout = readFileSync(join(GROUPS, group, 'layout.tsx'), 'utf8')
			expect(layout).toContain(`areas={${name}}`)
		})
	}
})
