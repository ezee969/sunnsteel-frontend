import { existsSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join, relative, resolve } from 'node:path'

import { describe, expect, it } from 'vitest'

/**
 * SITE-01: the site and the app are separate root layouts, but Next merges
 * the client manifests of every entry at the same level once route groups
 * are stripped: `(site)/layout`, `(app)/layout`, `(app)/(public)/layout` and
 * the rest all read as `[locale]/layout`. A client boundary that a site entry
 * and an app entry at that level both render directly can therefore be
 * mapped to the app's chunk, and the landing downloads it -- on 2026-11-24
 * that was the app's root, Supabase and all. Each root renders a boundary of
 * its own (`SiteRootProviders`, `AppRootProviders`); this holds them apart.
 *
 * ui-pass lote 16 (lógica 16): packages count too. `next/link` is a client
 * module, and the site's entries and three of the app's (the public layout,
 * `LegalLinks` and the 404) all rendered it, so one root's pages were
 * mapped to the other's chunks, the way round depending on the build; the
 * app's files render `AppLink` instead. The landing's page and the app's
 * catch-all are entries at that level as well.
 */

const ROOT = resolve(__dirname, '../..')
const LOCALE = join(ROOT, 'app', '[locale]')

const SITE_ENTRIES = [
	'layout.tsx',
	'page.tsx',
	'error.tsx',
	'not-found.tsx',
].map(file => join(LOCALE, '(site)', file))
const APP_ENTRIES = [
	'layout.tsx',
	'error.tsx',
	'not-found.tsx',
	'(auth)/layout.tsx',
	'(public)/layout.tsx',
	'(protected)/layout.tsx',
	'(protected)/loading.tsx',
	'[...rest]/page.tsx',
].map(file => join(LOCALE, '(app)', file))

function resolveImport(from: string, specifier: string): string | null {
	const base = specifier.startsWith('@/')
		? join(ROOT, specifier.slice(2))
		: specifier.startsWith('.')
			? resolve(dirname(from), specifier)
			: null
	if (!base) return null
	for (const extension of ['', '.tsx', '.ts', '/index.tsx', '/index.ts']) {
		const path = base + extension
		if (/\.tsx?$/.test(path) && existsSync(path)) return path
	}
	return null
}

const isClientSource = (source: string) => /^\s*['"]use client['"]/.test(source)
const isClient = (file: string) => isClientSource(readFileSync(file, 'utf8'))

const requireFromRoot = createRequire(join(ROOT, 'package.json'))
const clientPackages = new Map<string, boolean>()

/**
 * Whether a package is a client module: the file it resolves to, or the one a
 * one-line re-export such as `next/link`'s points at, says 'use client'.
 */
function isClientPackage(specifier: string): boolean {
	const known = clientPackages.get(specifier)
	if (known !== undefined) return known
	let client = false
	try {
		let file = requireFromRoot.resolve(specifier)
		for (let hop = 0; hop < 2 && !client; hop += 1) {
			const source = readFileSync(file, 'utf8')
			client = isClientSource(source)
			const reexport = source.match(
				/^module\.exports = require\('([^']+)'\)\s*$/,
			)
			if (!reexport) break
			file = requireFromRoot.resolve(resolve(dirname(file), reexport[1]))
		}
	} catch {
		client = false
	}
	clientPackages.set(specifier, client)
	return client
}

/**
 * The client boundaries an entry renders, files and packages: through server
 * modules, not past a boundary.
 */
function boundaries(entries: string[]): Set<string> {
	const found = new Set<string>()
	const seen = new Set<string>()
	const queue: string[] = []
	for (const entry of entries.filter(existsSync)) {
		// An error boundary is a client module itself: what it imports is
		// bundled into it, not referenced on its own.
		if (isClient(entry)) found.add(relative(ROOT, entry).replaceAll('\\', '/'))
		else queue.push(entry)
	}
	while (queue.length > 0) {
		const file = queue.pop() as string
		if (seen.has(file)) continue
		seen.add(file)
		const source = readFileSync(file, 'utf8')
		for (const [, specifier] of source.matchAll(
			/(?:from|import)\s*\(?\s*'([^']+)'/g,
		)) {
			const next = resolveImport(file, specifier)
			if (next) {
				if (isClient(next))
					found.add(relative(ROOT, next).replaceAll('\\', '/'))
				else queue.push(next)
			} else if (
				!specifier.startsWith('.') &&
				!specifier.startsWith('@/') &&
				isClientPackage(specifier)
			) {
				found.add(specifier)
			}
		}
	}
	return found
}

describe('the two root layouts (SITE-01)', () => {
	it('share no client boundary at the [locale] level', () => {
		const site = boundaries(SITE_ENTRIES)
		const app = boundaries(APP_ENTRIES)
		expect(site.size).toBeGreaterThan(0)
		expect(app.size).toBeGreaterThan(0)
		expect([...site].filter(file => app.has(file))).toEqual([])
	})

	it("render Next's link from the site only; the app renders its own", () => {
		expect(boundaries(SITE_ENTRIES)).toContain('next/link')
		expect(boundaries(APP_ENTRIES)).not.toContain('next/link')
		expect(boundaries(APP_ENTRIES)).toContain('components/layout/app-link.tsx')
	})

	it("keeps the app's providers out of the site's root", () => {
		expect(boundaries(SITE_ENTRIES)).toContain(
			'providers/site-root-providers.tsx',
		)
		expect(boundaries(SITE_ENTRIES)).not.toContain(
			'providers/app-root-providers.tsx',
		)
		const siteRoot = readFileSync(
			join(ROOT, 'providers', 'site-root-providers.tsx'),
			'utf8',
		)
		expect(siteRoot).not.toMatch(/app-provider/)
	})
})
