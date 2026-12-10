// ui-pass lote 8 (design system §5.1): what changes on a page while its fonts
// are drawn in their fallbacks, as a visitor sees it until the files arrive.
// Each page loads with its real fonts and every element is measured; then
// the real faces (the ones with a url() source) are taken out of the page's
// stylesheets, so every stack falls to what follows it, and the same
// elements are measured again. Read-only: it writes nothing to the app.
//
//   node e2e/ui-pass/fonts.mjs <run> [--mode=normal|error] [--only=slug,...]
//     [--widths=390,1440] [--locales=en,es] [--scenarios=<file.json>]
//
// Needs the app (UI_BASE_URL, http://localhost:3000 by default), the backend
// and a saved sign-in (npm run ui:sign-in). Reads the ids the audit found,
// docs/ui-pass/capturas/<run>/_ids.json, and writes
// <run>/_probe/fonts-<mode>.json. Desktop widths run in English only.
// --mode=error fails every read but the session's, as the CLS harness does.
//
// Per page and scenario: "origins", the elements whose height changed while
// none of their children's did (the texts that changed their line count, or
// a row that wraps its items differently), and "moved", the elements of the
// first screen whose top or left changed. "layout" is every element's place
// with the real fonts, to compare two builds.
//
// "fallback" is the page as it ships. A scenarios file adds others, each
// applied on top of it and then undone:
//   {"<name>": {"drop": "<RegExp over font-family names>",
//               "faces": "<@font-face rules to add>"}}
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import path from 'node:path'

const require = createRequire(import.meta.url)
const { chromium } = require('@playwright/test')

const BASE = process.env.UI_BASE_URL ?? 'http://localhost:3000'
const API = process.env.UI_API_URL ?? 'http://localhost:4000/api'
const [run, ...args] = process.argv.slice(2)
if (!run || run.startsWith('--')) {
	console.error('usage: node e2e/ui-pass/fonts.mjs <run> [--mode=...]')
	process.exit(1)
}
const option = (name, fallback) =>
	(args.find(a => a.startsWith(`--${name}=`))?.split('=')[1] ?? fallback)
		.split(',')
		.filter(Boolean)
const MODE = option('mode', 'normal')[0]
const ONLY = option('only', '')
const WIDTHS = option('widths', '390,1440').map(Number)
const LOCALES = option('locales', 'en')
const SCENARIOS = option('scenarios', '')[0]
	? JSON.parse(readFileSync(option('scenarios', '')[0], 'utf8'))
	: {}
const ROOT = path.join('docs', 'ui-pass', 'capturas', run)
const ids = JSON.parse(readFileSync(path.join(ROOT, '_ids.json'), 'utf8'))
const KEEP =
	/\/api\/(auth\/|users\/profile$|users\/me$|billing\/me|users\/preferences\/|realtime\/)/

/** slug, path, signed out. The audit's routes, and the landing. */
const ROUTES = [
	['login', '/login', true],
	['landing', '/?site-preview=1', true],
	['signup', '/signup', true],
	['forgot-password', '/forgot-password', true],
	['reset-password', '/reset-password', true],
	['members', `/members/${ids.username}`, true],
	['reset-password-form', '/reset-password'],
	['welcome', '/welcome'],
	['dashboard', '/dashboard'],
	['workouts', '/workouts'],
	['session', `/workouts/sessions/${ids.history}`],
	['history', '/workouts/history'],
	['history-detail', `/workouts/history/${ids.history}`],
	['routines', '/routines'],
	['routine-detail', `/routines/${ids.routine}`],
	['routines-new', '/routines/new'],
	['routine-edit', `/routines/edit/${ids.routine}`],
	['progress', '/progress'],
	['progress-strength', '/progress/strength'],
	['progress-load', '/progress/load'],
	['progress-workouts', '/progress/workouts'],
	['progress-body', '/progress/body'],
	['exercises', '/exercises'],
	['exercise-detail', `/exercises/${ids.exercise}`],
	['schedule', '/schedule'],
	['profile', '/profile'],
	['activity', '/activity'],
	['activity-yours', '/activity?view=yours'],
	['messages', '/messages'],
	['messages-thread', `/messages/${ids.conversation}`],
	['notifications', '/notifications'],
	['settings', '/settings'],
	['settings-training', '/settings/training'],
	['settings-privacy', '/settings/privacy'],
	['settings-notifications', '/settings/notifications'],
	['settings-account', '/settings/account'],
	['plans', '/plans'],
	['achievements', '/achievements'],
	['search', '/search?q=squat'],
]

/** Every element with a box, its height and place, and its own text. */
function measure(page) {
	return page.evaluate(() => {
		if (!window.__probeEls) {
			const els = []
			const walker = document.createTreeWalker(
				document.body,
				NodeFilter.SHOW_ELEMENT,
			)
			for (let el = walker.currentNode; el; el = walker.nextNode()) {
				if (!(el instanceof HTMLElement)) continue
				if (el.closest('script, style, noscript, svg')) continue
				const r = el.getBoundingClientRect()
				if (r.width || r.height) els.push(el)
			}
			window.__probeEls = els
			window.__probeParent = els.map(el => {
				let p = el.parentElement
				while (p && !els.includes(p)) p = p.parentElement
				return p ? els.indexOf(p) : -1
			})
		}
		const main = document.querySelector('main')
		return {
			doc: document.documentElement.scrollHeight,
			main: main ? main.scrollHeight : null,
			parent: window.__probeParent,
			els: window.__probeEls.map(el => {
				const r = el.getBoundingClientRect()
				const own = [...el.childNodes].some(
					n => n.nodeType === 3 && n.textContent.trim(),
				)
				return {
					h: Math.round(r.height * 10) / 10,
					x: Math.round(r.left),
					y: Math.round(r.top + scrollY),
					f: getComputedStyle(el)
						.fontFamily.split(',')[0]
						.replace(/"/g, '')
						.trim(),
					t:
						own || !el.children.length
							? el.textContent.trim().replace(/\s+/g, ' ').slice(0, 60)
							: '',
				}
			}),
		}
	})
}

/**
 * Takes out of every stylesheet the faces with a url() source (`web`) or a
 * family `pattern` matches, keeping them to put back; returns how many.
 */
function dropFaces(page, { web = false, pattern = null }) {
	return page.evaluate(
		({ web, pattern }) => {
			const re = pattern ? new RegExp(pattern) : null
			const pick = (family, src) =>
				(web && src.includes('url(')) || Boolean(re?.test(family))
			window.__probeDropped ??= []
			let count = 0
			const walk = list => {
				for (let i = list.cssRules.length - 1; i >= 0; i--) {
					const rule = list.cssRules[i]
					if (rule instanceof CSSFontFaceRule) {
						const family = rule.style
							.getPropertyValue('font-family')
							.replace(/["']/g, '')
							.trim()
						const src = rule.style.getPropertyValue('src')
						if (pick(family, src)) {
							window.__probeDropped.push([list, i, rule.cssText])
							list.deleteRule(i)
							count++
						}
					} else if (rule.cssRules) walk(rule)
				}
			}
			for (const sheet of document.styleSheets) {
				try {
					walk(sheet)
				} catch {
					// A stylesheet from another origin: not ours to read.
				}
			}
			return count
		},
		{ web, pattern },
	)
}

/** Puts back what the last scenario took out, and takes out what it added. */
function restoreScenario(page) {
	return page.evaluate(() => {
		const dropped = window.__probeDropped ?? []
		for (const [list, i, text] of dropped.reverse()) list.insertRule(text, i)
		window.__probeDropped = []
		document.getElementById('probe-faces')?.remove()
	})
}

async function settle(page) {
	await page
		.waitForFunction(
			() => {
				const main = document.querySelector('main')
				if (!main) return false
				const h1 = main.querySelector('h1')
				const busy = main.querySelector(
					'[aria-busy="true"], [role="status"][aria-label]',
				)
				return h1 && h1.getBoundingClientRect().height > 0 && !busy
			},
			null,
			{ timeout: 20000 },
		)
		.catch(() => {})
	await page.evaluate(() => document.fonts.ready)
	await page.waitForTimeout(600)
}

async function redrawn(page) {
	await page.evaluate(async () => {
		document.body.getBoundingClientRect()
		await document.fonts.ready
		await new Promise(r => requestAnimationFrame(() => r()))
	})
	await page.waitForTimeout(150)
}

/** What changed from `base` to `now`, `fold` being the first screen's end. */
function compare(base, now, fold) {
	const changed = now.els.map((e, i) => Math.abs(e.h - base.els[i].h) >= 1)
	const hasChangedChild = new Set()
	now.parent.forEach((p, i) => {
		if (p >= 0 && changed[i]) hasChangedChild.add(p)
	})
	const origins = []
	changed.forEach((c, i) => {
		if (!c || hasChangedChild.has(i)) return
		const b = base.els[i]
		origins.push({
			f: b.f,
			t: b.t || '(no text of its own)',
			dh: +(now.els[i].h - b.h).toFixed(1),
			y: b.y,
		})
	})
	const moved = now.els.filter((e, i) => {
		const b = base.els[i]
		return b.y < fold && (e.y !== b.y || e.x !== b.x)
	}).length
	const byFamily = {}
	for (const o of origins) byFamily[o.f] = (byFamily[o.f] ?? 0) + 1
	return {
		origins: origins.length,
		originsInFirstScreen: origins.filter(o => o.y < fold).length,
		movedInFirstScreen: moved,
		byFamily,
		dDoc: now.doc - base.doc,
		dMain: now.main != null && base.main != null ? now.main - base.main : null,
		examples: origins.slice(0, 8),
	}
}

const browser = await chromium.launch()
const results = []
for (const [slug, route, signedOut] of ROUTES) {
	if (ONLY.length && !ONLY.includes(slug)) continue
	for (const width of WIDTHS) {
		for (const locale of LOCALES) {
			if (width >= 1024 && locale !== 'en') continue
			const context = await browser.newContext({
				storageState: signedOut ? undefined : '.auth/state.json',
				viewport: { width, height: width < 768 ? 844 : 900 },
				deviceScaleFactor: 1,
				hasTouch: width < 768,
			})
			await context.addCookies([
				{ name: 'ss-locale', value: locale, url: BASE },
			])
			await context.addInitScript(() =>
				sessionStorage.setItem('ss-splash-played', '1'),
			)
			// A live stream never finishes, so no page would reach networkidle.
			await context.route('**/api/realtime/stream', r =>
				r.fulfill({ status: 200, contentType: 'text/event-stream', body: '' }),
			)
			if (MODE === 'error')
				await context.route(
					url => url.href.startsWith(API),
					r => {
						const url = r.request().url().split('?')[0]
						if (KEEP.test(url) || r.request().method() !== 'GET')
							return r.continue()
						return r.fulfill({
							status: 500,
							contentType: 'application/json',
							body: '{"message":"probe"}',
						})
					},
				)
			const page = await context.newPage()
			const row = { slug, width, locale, mode: MODE }
			try {
				await page.goto(BASE + route, {
					waitUntil: MODE === 'error' ? 'load' : 'networkidle',
					timeout: 45000,
				})
				await settle(page)
				// The reads retry before the page shows that they failed.
				if (MODE === 'error') await page.waitForTimeout(9000)
				row.loaded = await page.evaluate(() =>
					['Source Sans 3', 'Space Mono', 'Oswald', 'Archivo'].every(f =>
						document.fonts.check(`700 16px "${f}"`),
					),
				)
				const base = await measure(page)
				row.elements = base.els.length
				row.text = base.els.filter(e => e.t).length
				row.layout = base.els.map(e => [
					e.x,
					e.y,
					e.h,
					e.f.slice(0, 3),
					e.t.slice(0, 24),
				])
				row.doc = base.doc
				const fold = width < 768 ? 844 : 900
				row.dropped = await dropFaces(page, { web: true })
				await redrawn(page)
				row.scenarios = { fallback: compare(base, await measure(page), fold) }
				// The real faces stay out: a scenario changes only the fallbacks.
				await page.evaluate(() => (window.__probeDropped = []))
				for (const [name, scenario] of Object.entries(SCENARIOS)) {
					if (scenario.drop) await dropFaces(page, { pattern: scenario.drop })
					if (scenario.faces)
						await page.evaluate(text => {
							const style = document.createElement('style')
							style.id = 'probe-faces'
							style.textContent = text
							document.head.append(style)
						}, scenario.faces)
					await redrawn(page)
					row.scenarios[name] = compare(base, await measure(page), fold)
					await restoreScenario(page)
					await redrawn(page)
				}
			} catch (e) {
				row.error = String(e).slice(0, 200)
			}
			results.push(row)
			const s = row.scenarios
			console.log(
				`${slug.padEnd(22)} ${width} ${locale} els=${row.elements ?? '-'} dropped=${row.dropped ?? '-'}`,
				s
					? Object.entries(s)
							.map(
								([k, v]) =>
									`${k}:${v.origins}/${v.originsInFirstScreen} mv${v.movedInFirstScreen}`,
							)
							.join('  ')
					: row.error,
			)
			await context.close()
		}
	}
}
await browser.close()
const out = path.join(ROOT, '_probe', `fonts-${MODE}.json`)
mkdirSync(path.dirname(out), { recursive: true })
writeFileSync(out, JSON.stringify(results, null, 1))
console.log('wrote', out, results.length)
