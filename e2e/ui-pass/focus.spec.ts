import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'

import type { Ids } from '../discover-ids'
import { test } from '../fixtures'
import { BASE_URL, STATE_PATH } from '../preconditions'
import { seedTheme } from '../theme'

/**
 * ui-pass keyboard pass: from the top of each page, Tab through the first
 * stops and record what takes focus, whether it shows a ring, and whether a
 * pinned bar hides it (WCAG 2.4.7, 2.4.11). Reads the ids the audit run
 * discovered (docs/ui-pass/capturas/<run>/_ids.json).
 */

const RUN = process.env.UI_PASS_RUN ?? 'audit'
const OUT = path.join('docs', 'ui-pass', 'capturas', RUN, '_focus')
const STOPS = 28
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
	// Lote 3: the session's history page and every Progress tab.
	{
		slug: 'history-detail',
		path: f => f.history && `/workouts/history/${f.history}`,
	},
	{ slug: 'routines', path: () => '/routines' },
	{ slug: 'routine-detail', path: f => f.routine && `/routines/${f.routine}` },
	{ slug: 'routines-new', path: () => '/routines/new' },
	{
		slug: 'routine-edit',
		path: f => f.routine && `/routines/edit/${f.routine}`,
	},
	{ slug: 'schedule', path: () => '/schedule' },
	{ slug: 'progress', path: () => '/progress' },
	{ slug: 'progress-strength', path: () => '/progress/strength' },
	{ slug: 'progress-load', path: () => '/progress/load' },
	{ slug: 'progress-workouts', path: () => '/progress/workouts' },
	{ slug: 'progress-body', path: () => '/progress/body' },
	{ slug: 'exercises', path: () => '/exercises' },
	// Lote 4: the exercise page.
	{
		slug: 'exercise-detail',
		path: f => f.exercise && `/exercises/${f.exercise}`,
	},
	{ slug: 'profile', path: () => '/profile' },
	{ slug: 'messages', path: () => '/messages' },
	// Lote 5: Activity, notifications and a conversation.
	{ slug: 'activity', path: () => '/activity' },
	{ slug: 'activity-yours', path: () => '/activity?view=yours' },
	{ slug: 'notifications', path: () => '/notifications' },
	{
		slug: 'messages-thread',
		path: f => f.conversation && `/messages/${f.conversation}`,
	},
	{ slug: 'settings', path: () => '/settings' },
	{ slug: 'plans', path: () => '/plans' },
	// Lote 6: the public profile and the other Settings tabs.
	{
		slug: 'members',
		path: f => f.username && `/members/${f.username}`,
		signedOut: true,
	},
	{ slug: 'settings-training', path: () => '/settings/training' },
	{ slug: 'settings-privacy', path: () => '/settings/privacy' },
	{ slug: 'settings-notifications', path: () => '/settings/notifications' },
	{ slug: 'settings-account', path: () => '/settings/account' },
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

/** UI_PASS_ONLY narrows to slugs (comma separated). */
const ONLY = process.env.UI_PASS_ONLY?.split(',').map(s => s.trim())

for (const route of ROUTES) {
	if (ONLY && !ONLY.includes(route.slug)) continue
	for (const width of [390, 1440]) {
		test(`focus ${route.slug} @ ${width}`, async ({ browser }) => {
			const target = route.path(ids)
			test.skip(!target, 'no id')
			const context = await browser.newContext({
				baseURL: BASE_URL,
				storageState:
					!route.signedOut && existsSync(STATE_PATH) ? STATE_PATH : undefined,
				viewport: { width, height: width < 768 ? 844 : 900 },
			})
			await context.route('**/api/realtime/stream', r =>
				r.fulfill({ status: 200, contentType: 'text/event-stream', body: '' }),
			)
			// The splash is not the page under review: mark it played.
			await context.addInitScript(() =>
				sessionStorage.setItem('ss-splash-played', '1'),
			)
			const page = await context.newPage()
			await seedTheme(page, 'dark')
			await page.goto(target!, { waitUntil: 'networkidle', timeout: 90_000 })
			await page.waitForTimeout(2500)
			await page
				.locator('body')
				.click({ position: { x: 1, y: 1 } })
				.catch(() => undefined)
			await page.evaluate(() =>
				(document.activeElement as HTMLElement | null)?.blur(),
			)
			const stops: unknown[] = []
			for (let i = 0; i < STOPS; i++) {
				await page.keyboard.press('Tab')
				await page.waitForTimeout(60)
				stops.push(
					await page.evaluate(() => {
						const el = document.activeElement as HTMLElement | null
						if (!el || el === document.body) return { name: '(body)' }
						const r = el.getBoundingClientRect()
						const s = getComputedStyle(el)
						const ring =
							(s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0) ||
							(s.boxShadow && s.boxShadow !== 'none')
						const cx = Math.min(
							Math.max(r.left + r.width / 2, 0),
							innerWidth - 1,
						)
						const cy = Math.min(
							Math.max(r.top + r.height / 2, 0),
							innerHeight - 1,
						)
						const top = document.elementFromPoint(cx, cy)
						const covered =
							!!top && top !== el && !el.contains(top) && !top.contains(el)
						const label =
							el.getAttribute('aria-label') ||
							el.innerText?.trim().split('\n')[0] ||
							el.getAttribute('placeholder') ||
							''
						return {
							name: `${el.tagName.toLowerCase()}「${label.slice(0, 40)}」`,
							focusVisible: el.matches(':focus-visible'),
							ring: !!ring,
							inView: r.bottom > 0 && r.top < innerHeight,
							covered,
							coveredBy:
								covered && top
									? `${top.tagName.toLowerCase()}.${String(top.className).split(' ')[0]}`
									: undefined,
							size: `${Math.round(r.width)}×${Math.round(r.height)}`,
						}
					}),
				)
			}
			mkdirSync(OUT, { recursive: true })
			writeFileSync(
				path.join(OUT, `${route.slug}-${width}.json`),
				JSON.stringify(stops, null, 2),
			)
			await page.screenshot({
				path: path.join(OUT, `${route.slug}-${width}.png`),
			})
			await context.close()
		})
	}
}
