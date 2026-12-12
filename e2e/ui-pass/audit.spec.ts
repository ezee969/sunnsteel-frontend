import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import path from 'node:path'

import type { BrowserContext, Page, Route } from '@playwright/test'

import { discoverIds, type Ids } from '../discover-ids'
import { test } from '../fixtures'
import { BASE_URL, findActiveSessionId, STATE_PATH } from '../preconditions'
import { seedTheme } from '../theme'

/**
 * ui-pass audit captures (docs/ui-pass/registro.md). Read-only: every state
 * but "full" is made by answering the API in the browser, never by changing
 * data. Writes PNGs and one JSON of measurements per capture under
 * docs/ui-pass/capturas/<run>/.
 *
 *   npx playwright test -c e2e/ui-pass/playwright.config.ts
 *
 * UI_PASS_RUN names the folder (default "audit"); UI_PASS_ONLY narrows to
 * slugs (comma separated); UI_PASS_STATES to states.
 */

const RUN = process.env.UI_PASS_RUN ?? 'audit'
const OUT = path.join('docs', 'ui-pass', 'capturas', RUN)
const API = process.env.UI_API_URL ?? 'http://localhost:4000/api'

const HEIGHT: Record<number, number> = {
	320: 640,
	375: 812,
	390: 844,
	768: 1024,
	1024: 768,
	1280: 800,
	1440: 900,
}

type State = 'full' | 'long' | 'empty' | 'error' | 'loading' | 'stale'
/** Every state but "stale", which only the live workout has. */
const DEFAULT_STATES: readonly State[] = [
	'full',
	'long',
	'empty',
	'error',
	'loading',
]

/** Reads the shell needs to stand: left alone in every state. */
const KEEP =
	/\/api\/(auth\/|users\/profile$|users\/me$|billing\/me|users\/preferences\/|realtime\/)/

type AuditRoute = {
	slug: string
	path: (found: Ids & { live?: string }) => string | undefined
	signedOut?: boolean
	cookies?: Record<string, string>
	/** States worth capturing; default every state. */
	states?: readonly State[]
}

const STATIC: readonly State[] = ['full', 'long']

/** Lote 15: ids the discovery does not find, as JSON (UI_PASS_EXTRA_IDS). */
const EXTRA: Partial<
	Record<
		| 'sessionShare'
		| 'routineShare'
		| 'messageRoutine'
		| 'messageWorkout'
		| 'member',
		string
	>
> = JSON.parse(process.env.UI_PASS_EXTRA_IDS ?? '{}')

const ROUTES: AuditRoute[] = [
	{ slug: 'login', path: () => '/login', signedOut: true, states: STATIC },
	{ slug: 'signup', path: () => '/signup', signedOut: true, states: STATIC },
	{
		slug: 'forgot-password',
		path: () => '/forgot-password',
		signedOut: true,
		states: STATIC,
	},
	// Lote 7: signed out the reset page says the link can't be used (FIX-11);
	// signed in it shows the form a recovery link opens (nothing is sent).
	{
		slug: 'reset-password',
		path: () => '/reset-password',
		signedOut: true,
		states: STATIC,
	},
	{
		slug: 'reset-password-form',
		path: () => '/reset-password',
		states: STATIC,
	},
	{
		slug: 'members',
		path: f => f.username && `/members/${f.username}`,
		signedOut: true,
	},
	{ slug: 'dashboard', path: () => '/dashboard' },
	{ slug: 'workouts', path: () => '/workouts' },
	{
		slug: 'session',
		path: f => f.history && `/workouts/sessions/${f.history}`,
	},
	{
		// The workout in progress: only with UI_PASS_ALLOW_ACTIVE and a session started.
		slug: 'live',
		path: f => f.live && `/workouts/sessions/${f.live}`,
		// "stale" (ui-pass lote 1): the device's copy on screen (LIVE-30) while
		// the server does not answer the re-read.
		states: [...DEFAULT_STATES, 'stale'],
	},
	{ slug: 'history', path: () => '/workouts/history' },
	{
		slug: 'history-detail',
		path: f => f.history && `/workouts/history/${f.history}`,
	},
	{ slug: 'routines', path: () => '/routines' },
	{
		slug: 'routine-detail',
		path: f => f.routine && `/routines/${f.routine}`,
	},
	{ slug: 'routines-new', path: () => '/routines/new' },
	{
		slug: 'routine-edit',
		path: f => f.routine && `/routines/edit/${f.routine}`,
	},
	{ slug: 'routines-discover', path: () => '/routines/discover' },
	{ slug: 'schedule', path: () => '/schedule' },
	{ slug: 'progress', path: () => '/progress' },
	{ slug: 'progress-strength', path: () => '/progress/strength' },
	{ slug: 'progress-load', path: () => '/progress/load' },
	{ slug: 'progress-workouts', path: () => '/progress/workouts' },
	{ slug: 'progress-body', path: () => '/progress/body' },
	{ slug: 'exercises', path: () => '/exercises' },
	{
		slug: 'exercise-detail',
		path: f => f.exercise && `/exercises/${f.exercise}`,
	},
	{ slug: 'achievements', path: () => '/achievements' },
	{ slug: 'profile', path: () => '/profile' },
	{ slug: 'activity', path: () => '/activity' },
	// Lote 5: Activity's own view.
	{ slug: 'activity-yours', path: () => '/activity?view=yours' },
	{ slug: 'notifications', path: () => '/notifications' },
	{ slug: 'messages', path: () => '/messages' },
	{
		slug: 'messages-thread',
		path: f => f.conversation && `/messages/${f.conversation}`,
	},
	{ slug: 'search', path: () => '/search?q=press' },
	{ slug: 'plans', path: () => '/plans' },
	{ slug: 'settings', path: () => '/settings' },
	{ slug: 'settings-training', path: () => '/settings/training' },
	{ slug: 'settings-privacy', path: () => '/settings/privacy' },
	{ slug: 'settings-notifications', path: () => '/settings/notifications' },
	{ slug: 'settings-account', path: () => '/settings/account' },
	{ slug: 'welcome', path: () => '/welcome' },
	{ slug: 'moderation', path: () => '/moderation' },
	// Lote 15 (the whole app): what the audit had not reached. The public
	// pages, the 404, a member's page signed in, a new message, Moderation's
	// other views, and the shares and a message's routine and workout, whose
	// ids come in UI_PASS_EXTRA_IDS (the discovery does not find them).
	{
		slug: 'terminos',
		path: () => '/terminos',
		signedOut: true,
		states: STATIC,
	},
	{
		slug: 'privacidad',
		path: () => '/privacidad',
		signedOut: true,
		states: STATIC,
	},
	{
		slug: 'reembolsos',
		path: () => '/reembolsos',
		signedOut: true,
		states: STATIC,
	},
	{
		slug: 'arrepentimiento',
		path: () => '/arrepentimiento',
		signedOut: true,
		states: STATIC,
	},
	{ slug: 'baja', path: () => '/baja', signedOut: true, states: STATIC },
	{ slug: 'baja-member', path: () => '/baja', states: STATIC },
	{ slug: 'offline', path: () => '/offline', signedOut: true, states: STATIC },
	{ slug: 'not-found', path: () => '/zz-no-such-page', states: STATIC },
	{ slug: 'members-in', path: f => f.username && `/members/${f.username}` },
	{ slug: 'messages-new', path: () => '/messages/new' },
	{ slug: 'moderation-requests', path: () => '/moderation?view=requests' },
	{ slug: 'moderation-charges', path: () => '/moderation?view=charges' },
	{
		slug: 'shared-session',
		path: () => EXTRA.sessionShare && `/shared/sessions/${EXTRA.sessionShare}`,
		signedOut: true,
	},
	{
		slug: 'shared-routine',
		path: () => EXTRA.routineShare && `/shared/routines/${EXTRA.routineShare}`,
		signedOut: true,
	},
	{
		slug: 'message-routine',
		path: f =>
			f.conversation &&
			EXTRA.messageRoutine &&
			`/messages/${f.conversation}/routines/${EXTRA.messageRoutine}`,
	},
	{
		slug: 'message-workout',
		path: f =>
			f.conversation &&
			EXTRA.messageWorkout &&
			`/messages/${f.conversation}/workouts/${EXTRA.messageWorkout}`,
	},
	// Another member's page inside the app (the conversation's counterpart).
	{
		slug: 'profile-member',
		path: () => EXTRA.member && `/profile/${EXTRA.member}`,
	},
]

const ONLY = process.env.UI_PASS_ONLY?.split(',').map(s => s.trim())
const ONLY_STATES = process.env.UI_PASS_STATES?.split(',').map(s => s.trim())
const ONLY_WIDTHS = process.env.UI_PASS_WIDTHS?.split(',').map(Number)
/** The audit shot 390/768/1440; a review passes UI_PASS_WIDTHS for more. */
const WIDTHS = ONLY_WIDTHS ?? [390, 768, 1440]
/** UI_PASS_REDUCED_MOTION=1 captures as a member who reduces motion. */
const REDUCED = process.env.UI_PASS_REDUCED_MOTION === '1'
/** UI_PASS_DARK_ONLY=1 skips the light capture of the full state. */
const DARK_ONLY = process.env.UI_PASS_DARK_ONLY === '1'

const LONG_SUFFIX =
	' con un nombre larguísimo para ver cómo se parte en varias líneas'
const LONG_KEYS = new Set([
	'name',
	'title',
	'displayName',
	'dayName',
	'routineName',
	'exerciseName',
	'description',
	'notes',
	'note',
	'bio',
	'body',
	'content',
	'text',
	'label',
])

function lengthen(value: unknown, depth = 0): unknown {
	if (Array.isArray(value)) {
		const items = value.map(item => lengthen(item, depth + 1))
		// Many rows: only the list a response is, or holds at its top.
		if (depth <= 1 && items.length > 0 && items.length < 12) {
			return [...items, ...items, ...items]
		}
		return items
	}
	if (value && typeof value === 'object') {
		return Object.fromEntries(
			Object.entries(value).map(([key, inner]) => [
				key,
				typeof inner === 'string' &&
				LONG_KEYS.has(key) &&
				inner.length > 0 &&
				inner.length < 200
					? inner + LONG_SUFFIX
					: lengthen(inner, depth + 1),
			]),
		)
	}
	return value
}

function emptied(value: unknown): unknown {
	if (Array.isArray(value)) return []
	if (value && typeof value === 'object') {
		return Object.fromEntries(
			Object.entries(value).map(([key, inner]) => {
				if (Array.isArray(inner)) return [key, []]
				if (/^(total|count|totalCount|unreadCount)$/.test(key)) return [key, 0]
				if (/cursor$/i.test(key)) return [key, null]
				return [key, inner]
			}),
		)
	}
	return value
}

async function answerApi(context: BrowserContext, state: State) {
	if (state === 'full' || state === 'stale') return
	await context.route(`${API}/**`, async (route: Route) => {
		const request = route.request()
		const url = request.url().split('?')[0]
		if (request.method() !== 'GET' || KEEP.test(url)) {
			return route.fallback()
		}
		if (state === 'loading') {
			// Never answered: the page stays in its loading state.
			return new Promise<void>(() => undefined)
		}
		if (state === 'error') {
			return route.fulfill({
				status: 500,
				contentType: 'application/json',
				body: JSON.stringify({
					statusCode: 500,
					message: 'Internal server error',
				}),
			})
		}
		const response = await route.fetch().catch(() => null)
		if (!response) return route.abort()
		const type = response.headers()['content-type'] ?? ''
		if (!type.includes('json') || !response.ok()) {
			return route.fulfill({ response })
		}
		const json = await response.json().catch(() => undefined)
		if (json === undefined) return route.fulfill({ response })
		const next = state === 'empty' ? emptied(json) : lengthen(json)
		return route.fulfill({ response, json: next })
	})
}

type Measure = {
	url: string
	title: string
	h1: string[]
	overflowX: { document: number; main: number }
	offenders: string[]
	smallTargets: { count: number; examples: string[] }
	lowContrast: { count: number; examples: string[] }
	tinyText: { count: number; examples: string[] }
	firstScreen: { height: number; primaryVisible: string[] }
	mainScrollHeight: number
	/** Lote 11: every visible heading, with its rank and case, as shown. */
	headings: { tag: string; rank: string; text: string; transform: string }[]
	/** Lote 11: each loading, empty and failed block, under its heading. */
	blocks: {
		kind: 'loading' | 'empty' | 'error'
		heading: string
		text: string
		top: number
		height: number
		rows: number
	}[]
}

async function measure(page: Page): Promise<Measure> {
	return page.evaluate(() => {
		const doc = document.documentElement
		const main = document.querySelector('main')
		const shown = (el: Element) => {
			const r = el.getBoundingClientRect()
			const s = getComputedStyle(el)
			return (
				r.width > 0 &&
				r.height > 0 &&
				s.visibility !== 'hidden' &&
				s.display !== 'none' &&
				Number(s.opacity) > 0.05
			)
		}
		const name = (el: Element) => {
			const label =
				el.getAttribute('aria-label') ||
				(el as HTMLElement).innerText?.trim().split('\n')[0] ||
				el.getAttribute('placeholder') ||
				el.getAttribute('title') ||
				''
			return `${el.tagName.toLowerCase()}「${label.slice(0, 40)}」`
		}
		const offenders = [...document.querySelectorAll('body *')]
			.filter(el => {
				const r = el.getBoundingClientRect()
				return r.width > 0 && r.right > doc.clientWidth + 1
			})
			.slice(0, 6)
			.map(
				el =>
					`${name(el)} right=${Math.round(el.getBoundingClientRect().right)}`,
			)

		// Touch targets: the product asks 44px (PRODUCT.md, §26.0).
		const interactive = [
			...document.querySelectorAll(
				'a[href], button, input:not([type=hidden]), select, textarea, [role=button], [role=tab], [role=switch], [role=checkbox], [role=radio], [role=link], [role=menuitem], summary',
			),
		].filter(shown)
		// What a finger can actually hit, not the drawn box: a control may reach
		// past its box (a pseudo-element hit area, a wrapping label), and a
		// neighbour may cover part of it. Probes outward from the centre with
		// elementFromPoint, one pixel at a time, up to 44px each way.
		const scroller = main ?? doc
		const startTop = scroller.scrollTop
		// A signed-out page scrolls the document, not <main>: put both back, or
		// the first screen is shot wherever the last probe left it (lote 6:
		// /members was shot at its footer).
		const docTop = doc.scrollTop
		const hits = (el: Element, x: number, y: number) => {
			const hit = document.elementFromPoint(x, y)
			if (!hit) return false
			if (hit === el || el.contains(hit)) return true
			const labels = (el as HTMLInputElement).labels
			if (labels) for (const l of labels) if (l.contains(hit)) return true
			const byFor = el.id
				? document.querySelector(`label[for="${CSS.escape(el.id)}"]`)
				: null
			return !!byFor && byFor.contains(hit)
		}
		const reach = (el: Element) => {
			el.scrollIntoView({ block: 'center', inline: 'nearest' })
			const r = el.getBoundingClientRect()
			const cx = r.left + r.width / 2
			const cy = r.top + r.height / 2
			if (!hits(el, cx, cy)) {
				const by = document.elementFromPoint(cx, cy)
				return {
					w: r.width,
					h: r.height,
					covered: true,
					by: by
						? `${by.tagName.toLowerCase()}.${(by.getAttribute('class') ?? '').split(/s+/).slice(0, 4).join('.')} @${Math.round(cx)},${Math.round(cy)} pe=${getComputedStyle(document.body).pointerEvents}`
						: `nothing @${Math.round(cx)},${Math.round(cy)}`,
				}
			}
			// Each probe sits half a pixel inside the step it tests, so an area
			// that reaches exactly k px past the edge counts as k.
			const out = (dx: number, dy: number, edge: number) => {
				let n = 0
				while (
					n < 44 &&
					hits(el, cx + dx * (edge + n + 0.5), cy + dy * (edge + n + 0.5))
				)
					n++
				return n
			}
			const w = r.width + out(-1, 0, r.width / 2) + out(1, 0, r.width / 2)
			const h = r.height + out(0, -1, r.height / 2) + out(0, 1, r.height / 2)
			return { w: Math.min(w, r.width + 88), h, covered: false }
		}
		const reached = new Map<
			Element,
			{ w: number; h: number; covered: boolean; by?: string }
		>()
		const small = interactive.filter(el => {
			const r = el.getBoundingClientRect()
			// A link inside a sentence is exempt (WCAG 2.5.8 inline exception).
			if (el.tagName === 'A' && getComputedStyle(el).display === 'inline') {
				return false
			}
			// A visually hidden native control behind a custom one is not a target.
			if (r.width <= 2 && r.height <= 2) return false
			if (r.width >= 44 && r.height >= 44) return false
			// A disabled control takes no tap (its pointer events are off), so
			// every probe around it reads "covered" by its parent (lote 2: the
			// routine's Start and the builder's Previous/Next on step 1).
			if ((el as HTMLButtonElement).disabled) return false
			const got = reach(el)
			reached.set(el, got)
			return got.w < 44 || got.h < 44
		})
		scroller.scrollTop = startTop
		doc.scrollTop = docTop

		// Contrast: each visible text node's colour against the first opaque
		// background above it, resolved through a canvas so any colour space
		// (oklch included) comes back as sRGB.
		const canvas = document.createElement('canvas')
		canvas.width = canvas.height = 1
		const ctx = canvas.getContext('2d', { willReadFrequently: true })!
		const rgba = (css: string) => {
			ctx.clearRect(0, 0, 1, 1)
			ctx.fillStyle = '#000'
			ctx.fillStyle = css
			ctx.fillRect(0, 0, 1, 1)
			const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data
			return [r, g, b, a / 255] as const
		}
		const alphaOf = (css: string) => {
			const m = css.match(/\/\s*([\d.]+%?)\s*\)$|,\s*([\d.]+)\s*\)$/)
			if (!m) return css === 'transparent' ? 0 : 1
			const v = m[1] ?? m[2]
			return v.endsWith('%') ? parseFloat(v) / 100 : parseFloat(v)
		}
		const lum = ([r, g, b]: readonly number[]) => {
			const c = [r, g, b].map(v => {
				const s = v / 255
				return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
			})
			return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]
		}
		const backgroundOf = (el: Element | null): readonly number[] => {
			let node: Element | null = el
			const layers: string[] = []
			while (node) {
				const bg = getComputedStyle(node).backgroundColor
				if (alphaOf(bg) > 0) {
					layers.push(bg)
					if (alphaOf(bg) >= 0.99) break
				}
				node = node.parentElement
			}
			let base: number[] = [
				...rgba(getComputedStyle(doc).backgroundColor),
			].slice(0, 3)
			for (const layer of layers.reverse()) {
				const [r, g, b] = rgba(layer)
				const a = alphaOf(layer)
				base = [
					r * a + base[0] * (1 - a),
					g * a + base[1] * (1 - a),
					b * a + base[2] * (1 - a),
				]
			}
			return base
		}
		const lowContrast: string[] = []
		const tinyText: string[] = []
		const walker = document.createTreeWalker(
			document.body,
			NodeFilter.SHOW_TEXT,
		)
		const seen = new Set<Element>()
		while (walker.nextNode()) {
			const text = walker.currentNode.textContent?.trim()
			const el = walker.currentNode.parentElement
			if (!text || !el || seen.has(el) || !shown(el)) continue
			if (el.closest('[aria-hidden="true"], .sr-only, svg, video')) continue
			seen.add(el)
			const style = getComputedStyle(el)
			const size = parseFloat(style.fontSize)
			if (size < 12) tinyText.push(`${size}px「${text.slice(0, 30)}」`)
			const [fr, fg, fb] = rgba(style.color)
			const fa = alphaOf(style.color)
			const bg = backgroundOf(el)
			const fgMixed = [
				fr * fa + bg[0] * (1 - fa),
				fg * fa + bg[1] * (1 - fa),
				fb * fa + bg[2] * (1 - fa),
			]
			const l1 = lum(fgMixed)
			const l2 = lum(bg)
			const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)
			const large =
				size >= 24 || (size >= 18.66 && Number(style.fontWeight) >= 700)
			const needed = large ? 3 : 4.5
			const disabled = el.closest('[disabled], [aria-disabled="true"]')
			if (ratio < needed && !disabled) {
				lowContrast.push(`${ratio.toFixed(2)}:1「${text.slice(0, 30)}」`)
			}
		}

		const primary = [...document.querySelectorAll('main button, main a')]
			.filter(shown)
			.filter(el => {
				const r = el.getBoundingClientRect()
				return r.top < innerHeight && r.bottom > 0
			})
			.slice(0, 8)
			.map(name)

		// Lote 11: the headings a member reads (sentence case, §5.2), and the
		// blocks that stand in for content (a loading block should measure
		// what replaces it), each under the last heading before it.
		const visibleText = (el: Element) =>
			shown(el) && !el.closest('.sr-only, [aria-hidden="true"]')
		const headingEls = [
			...document.querySelectorAll(
				'h1, h2, h3, h4, .type-page, .type-section, .type-panel',
			),
		].filter(visibleText)
		const headings = headingEls.map(el => ({
			tag: el.tagName.toLowerCase(),
			rank:
				(el.getAttribute('class') ?? '').match(
					/type-(page|section|panel)/,
				)?.[0] ?? '',
			text: (el.textContent ?? '').trim().replace(/\s+/g, ' ').slice(0, 80),
			transform: getComputedStyle(el).textTransform,
		}))
		const mainTop = main ? main.getBoundingClientRect().top : 0
		const mainScroll = main ? main.scrollTop : doc.scrollTop
		const headingBefore = (block: Element) => {
			let found = ''
			for (const h of headingEls) {
				if (block.contains(h)) break
				if (
					h.compareDocumentPosition(block) & Node.DOCUMENT_POSITION_FOLLOWING
				) {
					found = (h.textContent ?? '').trim().replace(/\s+/g, ' ')
				}
			}
			return found.slice(0, 60)
		}
		const blockOf = (kind: 'loading' | 'empty' | 'error', el: Element) => {
			const r = el.getBoundingClientRect()
			return {
				kind,
				heading: headingBefore(el),
				text: (el.textContent ?? '').trim().replace(/\s+/g, ' ').slice(0, 60),
				top: Math.round((r.top - mainTop + mainScroll) * 10) / 10,
				height: Math.round(r.height * 10) / 10,
				rows: el.querySelectorAll(':scope > .rule-row').length,
			}
		}
		const blocks = [
			...[
				...document.querySelectorAll('main [role="status"][aria-busy="true"]'),
			]
				.filter(shown)
				.map(el => blockOf('loading', el)),
			...[...document.querySelectorAll('main .max-w-\\[68ch\\].py-3')]
				.filter(shown)
				.map(el => blockOf('empty', el)),
			...[...document.querySelectorAll('main [role="alert"]')]
				.filter(shown)
				.map(el => blockOf('error', el)),
		].sort((a, b) => a.top - b.top)

		return {
			url: location.pathname + location.search,
			title: document.title,
			h1: [...document.querySelectorAll('h1')]
				.filter(shown)
				.map(h => h.textContent?.trim() ?? ''),
			overflowX: {
				document: doc.scrollWidth - doc.clientWidth,
				main: main ? main.scrollWidth - main.clientWidth : 0,
			},
			offenders,
			smallTargets: {
				count: small.length,
				examples: small.slice(0, 60).map(el => {
					const r = el.getBoundingClientRect()
					const got = reached.get(el)
					const hit = got
						? ` hit ${Math.round(got.w)}×${Math.round(got.h)}${got.covered ? ` covered by ${got.by ?? '?'}` : ''}`
						: ''
					return `${name(el)} ${Math.round(r.width)}×${Math.round(r.height)}${hit}`
				}),
			},
			lowContrast: {
				count: lowContrast.length,
				examples: lowContrast.slice(0, 12),
			},
			tinyText: { count: tinyText.length, examples: tinyText.slice(0, 8) },
			firstScreen: { height: innerHeight, primaryVisible: primary },
			mainScrollHeight: main?.scrollHeight ?? doc.scrollHeight,
			headings,
			blocks,
		}
	})
}

/** Waits for the mobile splash to leave (it covers the app for ~1.7s). */
async function settleSplash(page: Page) {
	await page
		.waitForFunction(
			() =>
				!/preparing|preparando/i.test(document.body.innerText.slice(0, 400)),
			undefined,
			{ timeout: 15_000, polling: 200 },
		)
		.catch(() => undefined)
	// The text goes before the overlay's fade does: wait for the overlay itself,
	// or a capture shows it half faded and every probe reads "covered".
	await page
		.waitForFunction(
			() =>
				!document.querySelector(
					'.fixed.inset-0.z-50.overflow-hidden.bg-background',
				),
			undefined,
			{ timeout: 15_000, polling: 100 },
		)
		.catch(() => undefined)
	await page.waitForTimeout(400)
}

async function waitForState(page: Page, state: State) {
	if (state === 'loading') {
		await page.waitForTimeout(2500)
		return
	}
	if (state === 'error') {
		// Three retries at 1s, 2s and 4s before a query reports failure.
		await page.waitForTimeout(9500)
		return
	}
	await page
		.waitForLoadState('networkidle', { timeout: 30_000 })
		.catch(() => undefined)
	await page
		.waitForFunction(
			() => {
				const root = document.querySelector('main') ?? document.body
				const busy = root.querySelectorAll(
					'[aria-busy="true"], [role="status"][aria-label]',
				)
				return ![...busy].some(el => el.getBoundingClientRect().height > 0)
			},
			undefined,
			{ timeout: 20_000, polling: 200 },
		)
		.catch(() => undefined)
	await page.waitForTimeout(600)
}

/** Shoots the first screen, then the whole of <main> by growing the viewport. */
async function shoot(page: Page, file: string, width: number) {
	await page.screenshot({ path: `${file}-fold.png` })
	const extra = await page.evaluate(() => {
		const main = document.querySelector('main')
		const doc = document.documentElement
		const inner = main ? main.scrollHeight - main.clientHeight : 0
		const outer = doc.scrollHeight - doc.clientHeight
		return Math.max(inner, outer, 0)
	})
	if (extra > 8) {
		const height = Math.min(HEIGHT[width] + extra, 9000)
		await page.setViewportSize({ width, height })
		await page.waitForTimeout(500)
		await page.screenshot({ path: `${file}-page.png` })
		await page.setViewportSize({ width, height: HEIGHT[width] })
	}
}

const ids: Ids & { live?: string } = {}

test.describe.configure({ mode: 'parallel' })

test.beforeAll(async ({ browser }) => {
	const active = await findActiveSessionId(browser)
	if (active && !process.env.UI_PASS_ALLOW_ACTIVE) {
		throw new Error(`A workout session (${active}) is active.`)
	}
	Object.assign(ids, await discoverIds(browser))
	if (active) ids.live = active
	mkdirSync(OUT, { recursive: true })
	writeFileSync(path.join(OUT, '_ids.json'), JSON.stringify(ids, null, 2))
})

type Case = {
	route: AuditRoute
	state: State
	width: number
	theme: 'dark' | 'light'
}

const CASES: Case[] = []
for (const route of ROUTES) {
	if (ONLY && !ONLY.includes(route.slug)) continue
	for (const state of route.states ?? DEFAULT_STATES) {
		if (ONLY_STATES && !ONLY_STATES.includes(state)) continue
		for (const width of WIDTHS) {
			CASES.push({ route, state, width, theme: 'dark' })
			if (state === 'full' && !DARK_ONLY)
				CASES.push({ route, state, width, theme: 'light' })
		}
	}
}

for (const { route, state, width, theme } of CASES) {
	test(`${route.slug} ${state} @ ${width} ${theme}`, async ({ browser }) => {
		const target = route.path(ids)
		test.skip(!target, `no id for ${route.slug}`)
		const context = await browser.newContext({
			baseURL: BASE_URL,
			storageState:
				!route.signedOut && existsSync(STATE_PATH) ? STATE_PATH : undefined,
			viewport: { width, height: HEIGHT[width] },
			deviceScaleFactor: 1,
			hasTouch: width < 768,
			isMobile: false,
			reducedMotion: REDUCED ? 'reduce' : 'no-preference',
		})
		await context.route('**/api/realtime/stream', r =>
			r.fulfill({ status: 200, contentType: 'text/event-stream', body: '' }),
		)
		// The splash is not the page under review, and it can mount after a
		// check that it left: mark it played, as the app does after it plays.
		await context.addInitScript(() =>
			sessionStorage.setItem('ss-splash-played', '1'),
		)
		// "long" also runs in Spanish, the longer language; UI_LOCALE=es runs
		// every state in it.
		const cookies = { ...(route.cookies ?? {}) }
		if (state === 'long' || process.env.UI_LOCALE === 'es') {
			cookies['ss-locale'] = 'es'
		}
		await context.addCookies(
			Object.entries(cookies).map(([name, value]) => ({
				name,
				value,
				url: BASE_URL,
			})),
		)
		await answerApi(context, state)
		const page = await context.newPage()
		const consoleErrors: string[] = []
		page.on('console', m => {
			if (m.type() === 'error') consoleErrors.push(m.text().slice(0, 200))
		})
		page.on('pageerror', e => consoleErrors.push(`uncaught ${e.message}`))
		await seedTheme(page, theme)
		await page.goto(target!, { waitUntil: 'domcontentloaded', timeout: 90_000 })
		await settleSplash(page)
		if (state === 'stale') {
			// Loaded once, so the device keeps its copy; then the session read
			// stops answering and the page opens again from that copy.
			await waitForState(page, 'full')
			await context.route(`${API}/workouts/sessions/*`, r =>
				r.request().method() === 'GET'
					? r.fulfill({ status: 503, body: '' })
					: r.fallback(),
			)
			await page.reload({ waitUntil: 'domcontentloaded' })
			await settleSplash(page)
			await waitForState(page, 'error')
		} else {
			await waitForState(page, state)
		}

		const dir = path.join(OUT, route.slug)
		mkdirSync(dir, { recursive: true })
		const base = path.join(dir, `${state}-${width}-${theme}`)
		const measured = await measure(page)
		await shoot(page, base, width)
		writeFileSync(
			`${base}.json`,
			JSON.stringify({ ...measured, consoleErrors }, null, 2),
		)
		await context.close()
	})
}
