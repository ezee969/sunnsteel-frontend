import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'

import type { Ids } from '../discover-ids'
import { test } from '../fixtures'
import { BASE_URL, STATE_PATH } from '../preconditions'
import { seedTheme } from '../theme'

/**
 * ui-pass layout stability: the cumulative layout shift of a page as it
 * loads, with its fonts on time, with every font held back 3s, and with every
 * read failing (and the fonts late). Reads the ids the audit run discovered
 * (docs/ui-pass/capturas/<run>/_ids.json) and writes one JSON per case under
 * <run>/_cls. Read-only, like the audit.
 */

const RUN = process.env.UI_PASS_RUN ?? 'audit'
const OUT = path.join('docs', 'ui-pass', 'capturas', RUN, '_cls')
const API = process.env.UI_API_URL ?? 'http://localhost:4000/api'
const KEEP =
	/\/api\/(auth\/|users\/profile$|users\/me$|billing\/me|users\/preferences\/|realtime\/)/
const FONT_DELAY_MS = 3000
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

/** "scroll": once loaded, scroll <main> to the end and count only the
 * shifts that happen on the way -- text that moves while it is read. */
type Mode = 'normal' | 'late-font' | 'error' | 'scroll'
const MODES = (process.env.UI_PASS_CLS_MODES?.split(',') ?? [
	'normal',
	'late-font',
	'error',
	'scroll',
]) as Mode[]

/** Lote 15: other widths for the pages that jumped (UI_PASS_CLS_WIDTHS). */
const WIDTHS = process.env.UI_PASS_CLS_WIDTHS?.split(',').map(Number) ?? [
	390, 1440,
]

const ROUTES: Array<{
	slug: string
	path: (f: Ids) => string | undefined
	signedOut?: boolean
}> = [
	{ slug: 'login', path: () => '/login', signedOut: true },
	// Lote 7: the rest of the way in.
	{ slug: 'signup', path: () => '/signup', signedOut: true },
	{ slug: 'forgot-password', path: () => '/forgot-password', signedOut: true },
	{ slug: 'reset-password', path: () => '/reset-password', signedOut: true },
	{ slug: 'reset-password-form', path: () => '/reset-password' },
	{ slug: 'welcome', path: () => '/welcome' },
	{
		slug: 'members',
		path: f => f.username && `/members/${f.username}`,
		signedOut: true,
	},
	{ slug: 'dashboard', path: () => '/dashboard' },
	{ slug: 'workouts', path: () => '/workouts' },
	// The workout in progress, when the run found one (UI_PASS_ALLOW_ACTIVE).
	{
		slug: 'live',
		path: f =>
			(f as Ids & { live?: string }).live &&
			`/workouts/sessions/${(f as Ids & { live?: string }).live}`,
	},
	{
		slug: 'session',
		path: f => f.history && `/workouts/sessions/${f.history}`,
	},
	{ slug: 'history', path: () => '/workouts/history' },
	{
		slug: 'history-detail',
		path: f => f.history && `/workouts/history/${f.history}`,
	},
	{ slug: 'routines', path: () => '/routines' },
	{ slug: 'routine-detail', path: f => f.routine && `/routines/${f.routine}` },
	// Lote 2: the builder.
	{ slug: 'routines-new', path: () => '/routines/new' },
	{
		slug: 'routine-edit',
		path: f => f.routine && `/routines/edit/${f.routine}`,
	},
	{ slug: 'progress', path: () => '/progress' },
	// Lote 3: every Progress tab.
	{ slug: 'progress-strength', path: () => '/progress/strength' },
	{ slug: 'progress-load', path: () => '/progress/load' },
	{ slug: 'progress-workouts', path: () => '/progress/workouts' },
	{ slug: 'progress-body', path: () => '/progress/body' },
	{ slug: 'exercises', path: () => '/exercises' },
	// Lote 4: the exercise page and the schedule.
	{
		slug: 'exercise-detail',
		path: f => f.exercise && `/exercises/${f.exercise}`,
	},
	{ slug: 'schedule', path: () => '/schedule' },
	{ slug: 'profile', path: () => '/profile' },
	{ slug: 'activity', path: () => '/activity' },
	{ slug: 'messages', path: () => '/messages' },
	// Lote 5: Activity's own view, notifications and a conversation.
	{ slug: 'activity-yours', path: () => '/activity?view=yours' },
	{ slug: 'notifications', path: () => '/notifications' },
	{
		slug: 'messages-thread',
		path: f => f.conversation && `/messages/${f.conversation}`,
	},
	{ slug: 'settings-privacy', path: () => '/settings/privacy' },
	// Lote 6: every Settings tab and Plans.
	{ slug: 'settings', path: () => '/settings' },
	{ slug: 'settings-training', path: () => '/settings/training' },
	{ slug: 'settings-notifications', path: () => '/settings/notifications' },
	{ slug: 'settings-account', path: () => '/settings/account' },
	{ slug: 'plans', path: () => '/plans' },
	// Lote 15 (the whole app): every page the audit reaches.
	{ slug: 'routines-discover', path: () => '/routines/discover' },
	{ slug: 'achievements', path: () => '/achievements' },
	{ slug: 'search', path: () => '/search?q=press' },
	{ slug: 'moderation', path: () => '/moderation' },
	{ slug: 'moderation-requests', path: () => '/moderation?view=requests' },
	{ slug: 'moderation-charges', path: () => '/moderation?view=charges' },
	{ slug: 'members-in', path: f => f.username && `/members/${f.username}` },
	{ slug: 'messages-new', path: () => '/messages/new' },
	{ slug: 'terminos', path: () => '/terminos', signedOut: true },
	{ slug: 'privacidad', path: () => '/privacidad', signedOut: true },
	{ slug: 'reembolsos', path: () => '/reembolsos', signedOut: true },
	{ slug: 'arrepentimiento', path: () => '/arrepentimiento', signedOut: true },
	{ slug: 'baja', path: () => '/baja', signedOut: true },
	{ slug: 'baja-member', path: () => '/baja' },
	{ slug: 'offline', path: () => '/offline', signedOut: true },
	{ slug: 'not-found', path: () => '/zz-no-such-page' },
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

const idsFile = path.join('docs', 'ui-pass', 'capturas', RUN, '_ids.json')
const ids: Ids = existsSync(idsFile)
	? JSON.parse(readFileSync(idsFile, 'utf8'))
	: {}

test.describe.configure({ mode: 'parallel' })

for (const route of ROUTES) {
	for (const width of WIDTHS) {
		for (const mode of MODES) {
			test(`cls ${route.slug} ${mode} @ ${width}`, async ({ browser }) => {
				const target = route.path(ids)
				test.skip(!target, 'no id')
				const context = await browser.newContext({
					baseURL: BASE_URL,
					storageState:
						!route.signedOut && existsSync(STATE_PATH) ? STATE_PATH : undefined,
					viewport: { width, height: width < 768 ? 844 : 900 },
					deviceScaleFactor: 1,
					hasTouch: width < 768,
				})
				await context.route('**/api/realtime/stream', r =>
					r.fulfill({
						status: 200,
						contentType: 'text/event-stream',
						body: '',
					}),
				)
				if (mode === 'late-font' || mode === 'error') {
					await context.route(/\.(woff2?|ttf|otf)(\?|$)/, async r => {
						await new Promise(done => setTimeout(done, FONT_DELAY_MS))
						await r.fallback()
					})
				}
				if (mode === 'error') {
					await context.route(`${API}/**`, async r => {
						const request = r.request()
						const url = request.url().split('?')[0]
						if (request.method() !== 'GET' || KEEP.test(url)) {
							return r.fallback()
						}
						return r.fulfill({
							status: 500,
							contentType: 'application/json',
							body: JSON.stringify({ statusCode: 500, message: 'x' }),
						})
					})
				}
				await context.addInitScript(() => {
					const w = window as unknown as {
						__cls: { value: number; shifts: unknown[] }
					}
					w.__cls = { value: 0, shifts: [] }
					new PerformanceObserver(list => {
						for (const entry of list.getEntries() as Array<
							PerformanceEntry & {
								value: number
								hadRecentInput: boolean
								sources?: Array<{ node?: Node }>
							}
						>) {
							if (entry.hadRecentInput) continue
							w.__cls.value += entry.value
							w.__cls.shifts.push({
								at: Math.round(entry.startTime),
								value: Number(entry.value.toFixed(4)),
								nodes: (entry.sources ?? []).slice(0, 3).map(s => {
									const el = s.node as Element | undefined
									if (!el || !('tagName' in el)) return '#text'
									const cls = (el.getAttribute('class') ?? '')
										.split(/\s+/)
										.slice(0, 3)
										.join('.')
									return `${el.tagName.toLowerCase()}${cls ? `.${cls}` : ''} "${(el.textContent ?? '').trim().slice(0, 40)}"`
								}),
							})
						}
					}).observe({ type: 'layout-shift', buffered: true })
				})
				// The splash is not the page under review: mark it played.
				await context.addInitScript(() =>
					sessionStorage.setItem('ss-splash-played', '1'),
				)
				const page = await context.newPage()
				await seedTheme(page, 'dark')
				await page.goto(target!, {
					waitUntil: 'domcontentloaded',
					timeout: 90_000,
				})
				// Long enough for the splash, the late fonts and three retries.
				await page.waitForTimeout(mode === 'error' ? 12_000 : 7_000)
				await page.evaluate(() => document.fonts.ready)
				await page.waitForTimeout(1000)
				if (mode === 'scroll') {
					await page.evaluate(async () => {
						const w = window as unknown as {
							__cls: { value: number; shifts: unknown[] }
						}
						w.__cls.value = 0
						w.__cls.shifts = []
						const main = document.querySelector('main')
						const scroller =
							main && main.scrollHeight > main.clientHeight
								? main
								: document.scrollingElement!
						const step = Math.round(scroller.clientHeight * 0.8)
						while (
							scroller.scrollTop + scroller.clientHeight <
							scroller.scrollHeight - 2
						) {
							scroller.scrollTop += step
							await new Promise(done => setTimeout(done, 300))
						}
						await new Promise(done => setTimeout(done, 800))
					})
				}
				const result = await page.evaluate(
					() =>
						(window as unknown as { __cls: { value: number } }).__cls ?? {
							value: -1,
						},
				)
				mkdirSync(OUT, { recursive: true })
				writeFileSync(
					path.join(OUT, `${route.slug}-${mode}-${width}.json`),
					JSON.stringify(result, null, 2),
				)
				test.info().annotations.push({
					type: 'cls',
					description: result.value.toFixed(4),
				})
				await context.close()
			})
		}
	}
}
