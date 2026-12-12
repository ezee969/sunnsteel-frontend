import { existsSync } from 'node:fs'

import {
	errors,
	type Locator,
	type Page,
	type Request,
	type TestInfo,
} from '@playwright/test'
import {
	TRAINING_PARTNERS_MAX,
	type TrainingPartnershipsResponse,
} from '@sunsteel/contracts'

import { REGRESSION_WIDTHS, THEMES } from './capture-targets'
import { discoverIds, type Ids } from './discover-ids'
import { expect, showAsInProgress, test as base } from './fixtures'
import { msg, msgPrefix, seedLocale } from './locale'
import { BASE_URL, findActiveSessionId, STATE_PATH } from './preconditions'
import { seedTheme } from './theme'

/**
 * Phase 14 — the automated regression sweep (docs/ui-restyle-plan.md).
 *
 * Asserts, at every width in REGRESSION_WIDTHS: no horizontal overflow, no
 * console errors or uncaught exceptions, navigation, dialogs, dropdown
 * placement, hover and keyboard-focus states, and the mobile drawer.
 *
 * This is a regression net for a UI-only restyle, so it checks what the app
 * already does. A failure here is a finding to report, not a test to relax:
 * do not loosen an assertion to make a run pass.
 *
 *   npm run ui:regression      (dev server and backend running, signed in)
 */

type Theme = (typeof THEMES)[number]

type ConsoleLog = { errors: string[]; warnings: string[] }

/** `hooks/use-sidebar.ts` swaps the sidebar for a drawer below 768. */
const MOBILE_MAX = 767

const VIEWPORT_HEIGHT = 900

/** §11.9: dialogs are inset from the viewport by 16px at every width. */
const DIALOG_INSET = 16

const ids: Ids = {}

function pathOf(page: Page) {
	try {
		return new URL(page.url()).pathname
	} catch {
		return page.url()
	}
}

function watchConsole(page: Page): ConsoleLog {
	const log: ConsoleLog = { errors: [], warnings: [] }
	page.on('console', message => {
		if (message.type() === 'error') {
			log.errors.push(`${pathOf(page)} console.error: ${message.text()}`)
		} else if (message.type() === 'warning') {
			log.warnings.push(`${pathOf(page)} ${message.text()}`)
		}
	})
	page.on('pageerror', error => {
		log.errors.push(`${pathOf(page)} uncaught: ${error.message}`)
	})
	return log
}

/**
 * Errors fail the test. Warnings are recorded as annotations, because the
 * plan's bar is "no new console errors" and React's dev warnings are warnings.
 */
function reportConsole(log: ConsoleLog, testInfo: TestInfo) {
	for (const warning of new Set(log.warnings)) {
		testInfo.annotations.push({
			type: 'console warning',
			description: warning.slice(0, 400),
		})
	}
	expect(log.errors, 'console errors or uncaught exceptions').toEqual([])
}

/** Every test's own page is watched automatically, interactions included. */
const test = base.extend<{ consoleLog: ConsoleLog }>({
	consoleLog: [
		async ({ page }, use, testInfo) => {
			const log = watchConsole(page)
			await use(log)
			reportConsole(log, testInfo)
		},
		{ auto: true },
	],
})

test.use({ storageState: existsSync(STATE_PATH) ? STATE_PATH : undefined })

test.beforeAll(async ({ browser }) => {
	const active = await findActiveSessionId(browser)
	if (active) {
		throw new Error(
			`A workout session (${active}) is active. It redirects /workouts, adds ` +
				'a banner to every protected page and changes what the navigation ' +
				'checks mean. Finish or discard it, then re-run.',
		)
	}
	Object.assign(ids, await discoverIds(browser))
})

async function prepare(page: Page, width: number, theme: Theme) {
	await seedLocale(page)
	await seedTheme(page, theme)
	await page.setViewportSize({ width, height: VIEWPORT_HEIGHT })
}

/**
 * Below 1024 every full load starts with `InitialLoadAnimation`'s splash, a
 * fixed overlay above the whole app for ~1.7s. Nothing underneath is clickable
 * until it has gone, so every check waits for it.
 */
async function settle(page: Page) {
	await expect(
		page.getByText(msg('core.splash.preparingJourney')),
		'the mobile splash never cleared',
	).toHaveCount(0, { timeout: 15_000 })
	// The content layer fades in over 500ms as the splash leaves.
	await page.waitForTimeout(250)
}

/**
 * How long a page may take, after `networkidle`, to replace its loading state
 * with content. On a loaded machine under Turbopack (~13s to `networkidle`) a
 * page still showed "Loading session data" when the checks ran, and failed
 * them for a measurement taken too early (2026-10-09).
 */
const CONTENT_TIMEOUT = 30_000

/**
 * Waits until the page's content area (`<main>`, or the body on a page without
 * one) shows a visible `h1` and no loading state: nothing `aria-busy="true"`
 * and no labelled `role="status"`. The app labels every loading status (the
 * skeletons, `ClassicalLoader`) and leaves the ones that report something --
 * an empty list, a notice -- unlabelled, so those never hold the wait.
 *
 * The wait is bounded and never fails by itself: a page still loading after
 * it is annotated and measured as it stands, and the checks that follow
 * report what they find, exactly as before the wait existed.
 */
async function waitForContent(page: Page) {
	try {
		await page.waitForFunction(
			() => {
				const root = document.querySelector('main') ?? document.body
				const shown = (element: Element) => {
					const rect = element.getBoundingClientRect()
					return (
						rect.width > 0 &&
						rect.height > 0 &&
						getComputedStyle(element).visibility !== 'hidden'
					)
				}
				const loading = root.querySelectorAll(
					'[aria-busy="true"], [role="status"][aria-label]',
				)
				return (
					![...loading].some(shown) &&
					[...root.querySelectorAll('h1')].some(shown)
				)
			},
			undefined,
			{ timeout: CONTENT_TIMEOUT, polling: 100 },
		)
	} catch (error) {
		if (!(error instanceof errors.TimeoutError)) throw error
		test.info().annotations.push({
			type: 'still loading',
			description: `${pathOf(page)} had no h1 or was still loading after ${CONTENT_TIMEOUT / 1000}s`,
		})
	}
}

async function load(page: Page, path: string) {
	await page.goto(path, { waitUntil: 'networkidle' })
	await settle(page)
	await waitForContent(page)
}

/** Resolves once CSS and Web Animations on the element have finished. */
async function animationsDone(locator: Locator) {
	await locator.evaluate(element =>
		Promise.all(
			element
				.getAnimations({ subtree: true })
				.filter(a => a.effect?.getComputedTiming().iterations !== Infinity)
				.map(a => a.finished.catch(() => undefined)),
		),
	)
}

async function box(locator: Locator, label: string) {
	const rect = await locator.boundingBox()
	expect(rect, `${label} has no layout box`).not.toBeNull()
	return rect!
}

async function expectWithinViewport(
	page: Page,
	locator: Locator,
	label: string,
	inset = 0,
) {
	await animationsDone(locator)
	const rect = await box(locator, label)
	const viewport = page.viewportSize()!
	expect.soft(rect.x, `${label}: left edge`).toBeGreaterThanOrEqual(inset - 0.5)
	expect
		.soft(rect.x + rect.width, `${label}: right edge`)
		.toBeLessThanOrEqual(viewport.width - inset + 0.5)
	expect.soft(rect.y, `${label}: top edge`).toBeGreaterThanOrEqual(-0.5)
	expect
		.soft(rect.y + rect.height, `${label}: bottom edge`)
		.toBeLessThanOrEqual(viewport.height + 0.5)
}

/** True when a computed `box-shadow` paints something visible. */
function paintsShadow(value: string) {
	if (!value || value === 'none') return false
	return value.split(/,(?![^(]*\))/).some(part => {
		const color = part.match(/(rgba?|oklch|oklab|lab|lch|hsla?|color)\([^)]*\)/)
		const transparent =
			!!color &&
			(/rgba\([^)]*,\s*0\)$/.test(color[0]) || /\/\s*0\)$/.test(color[0]))
		const lengths = part.replace(color?.[0] ?? '', '').match(/-?[\d.]+px/g)
		const blur = parseFloat(lengths?.[2] ?? '0')
		const spread = parseFloat(lengths?.[3] ?? '0')
		return !transparent && (blur > 0 || spread > 0)
	})
}

type FocusStyle = { visible: boolean; shadow: string; outline: string }

async function focusStyle(locator: Locator): Promise<FocusStyle> {
	return locator.evaluate(element => {
		const style = getComputedStyle(element)
		return {
			visible: element.matches(':focus-visible'),
			shadow: style.boxShadow,
			outline:
				style.outlineStyle === 'none'
					? 'none'
					: `${style.outlineStyle} ${style.outlineWidth} ${style.outlineColor}`,
		}
	})
}

/** A keyboard-focused control must match :focus-visible and paint a ring. */
async function expectFocusIndicator(locator: Locator, label: string) {
	const focused = await focusStyle(locator)
	expect.soft(focused.visible, `${label}: not :focus-visible`).toBe(true)
	expect
		.soft(
			paintsShadow(focused.shadow) || focused.outline !== 'none',
			`${label}: no visible focus indicator (box-shadow ${focused.shadow}, ` +
				`outline ${focused.outline})`,
		)
		.toBe(true)
	return focused
}

/**
 * Presses Tab until the focused element matches `selector`. Returns the
 * elements focused on the way that sat outside the viewport — a focus ring
 * nobody can see.
 */
async function tabTo(
	page: Page,
	selector: string,
	{ backwards = false, max = 80 } = {},
) {
	const offscreen: string[] = []
	for (let i = 0; i < max; i++) {
		await page.keyboard.press(backwards ? 'Shift+Tab' : 'Tab')
		const state = await page.evaluate(target => {
			const active = document.activeElement
			if (!active || active === document.body) return null
			const rect = active.getBoundingClientRect()
			const inView =
				rect.right > 0 &&
				rect.bottom > 0 &&
				rect.left < window.innerWidth &&
				rect.top < window.innerHeight
			const name =
				active.getAttribute('aria-label') ??
				(active.textContent ?? '').trim().slice(0, 30)
			return {
				done: active.matches(target),
				inView,
				name: `${active.tagName.toLowerCase()} "${name}"`,
			}
		}, selector)
		// `nextjs-portal` is Next's development indicator, injected by `next dev`
		// and absent from a production build; it is tooling, not the app.
		if (state && !state.inView && !state.name.startsWith('nextjs-portal')) {
			offscreen.push(state.name)
		}
		if (state?.done) return { reached: true, offscreen }
	}
	return { reached: false, offscreen }
}

function sidebarNav(page: Page) {
	// The bottom bar names Inicio the same way since ui-pass lote 1
	// («Dashboard/Inicio»), so the sidebar is the nav that is not it.
	return page.locator(
		`nav:not([aria-label="${msg('shell.bottomNav.label')}"])`,
		{
			has: page.getByRole('link', {
				name: msg('shell.nav.dashboard'),
				exact: true,
			}),
		},
	)
}

function sidebarLink(page: Page, name: string) {
	return sidebarNav(page).getByRole('link', { name, exact: true })
}

function sidebarPanel(page: Page) {
	return page.locator('div.fixed.inset-y-0', { has: sidebarNav(page) })
}

async function openDrawer(page: Page) {
	await page
		.getByRole('button', { name: msg('shell.header.toggleMenu') })
		.click()
	await expect
		.poll(
			async () =>
				(await sidebarLink(page, msg('shell.nav.dashboard')).boundingBox())?.x,
			{
				message: 'the drawer did not slide into view',
			},
		)
		.toBeGreaterThanOrEqual(0)
}

async function expectDrawerClosed(page: Page) {
	await expect
		.poll(
			async () => {
				const rect = await sidebarLink(
					page,
					msg('shell.nav.dashboard'),
				).boundingBox()
				return rect ? rect.x + rect.width : 0
			},
			{ message: 'the drawer is still on screen' },
		)
		.toBeLessThanOrEqual(0)
	// The scrim is NOT unmounted when the drawer closes, and asserting that it
	// is could never pass: motion spec §2.3 fades it out, and an element cannot
	// animate its own opacity after being removed, so `app/[locale]/(app)/(protected)/layout.tsx`
	// renders it for the whole time `isMobile` holds and hides it with
	// `opacity-0 pointer-events-none`. Measured on a fresh /dashboard at 320 with
	// the drawer never opened: one `.bg-scrim`, opacity 0, pointer-events none.
	// So assert it is gone as an *interaction surface*, which is what "closed"
	// means here — Playwright's own visibility check ignores opacity, so it would
	// call this element visible.
	const scrim = page.locator('.bg-scrim')
	if ((await scrim.count()) > 0) {
		await expect(scrim).toHaveCSS('opacity', '0')
		await expect(scrim).toHaveCSS('pointer-events', 'none')
	}
}

/**
 * A dropdown opens attached to its trigger, end-aligned (every menu here uses
 * `align="end"`), inside the viewport; Escape closes it and returns focus.
 */
async function checkMenu(page: Page, trigger: Locator, label: string) {
	// Measured before opening: an open Radix menu marks everything outside it
	// `aria-hidden`, so a role-based locator for the trigger finds nothing until
	// the menu closes. Opening a menu does not move its trigger.
	const t = await box(trigger, `${label} trigger`)
	await trigger.click()
	const menu = page.getByRole('menu')
	await expect(menu, `${label} did not open`).toBeVisible()
	await expectWithinViewport(page, menu, label)

	const m = await box(menu, label)
	const below = m.y - (t.y + t.height)
	const above = t.y - (m.y + m.height)
	expect
		.soft(
			(below >= 0 && below <= 12) || (above >= 0 && above <= 12),
			`${label} is detached from its trigger (gap below ${below}px, above ${above}px)`,
		)
		.toBe(true)
	expect
		.soft(
			Math.abs(m.x + m.width - (t.x + t.width)),
			`${label} is not end-aligned with its trigger`,
		)
		.toBeLessThanOrEqual(2)

	await page.keyboard.press('Escape')
	await expect(menu, `${label} did not close on Escape`).toHaveCount(0)
	await expect(trigger, `${label} did not return focus`).toBeFocused()
}

async function expectHoverState(
	page: Page,
	target: Locator,
	property: string,
	label: string,
) {
	await page.mouse.move(1, VIEWPORT_HEIGHT - 1)
	const read = () =>
		target.evaluate(
			(element, name) => getComputedStyle(element).getPropertyValue(name),
			property,
		)
	const resting = await read()
	await target.hover()
	await expect
		.poll(read, { message: `${label} shows no hover state (${property})` })
		.not.toBe(resting)
}

// ---------------------------------------------------------------------------
// Layout: overflow, console, rendered content — every route, width and theme.
// ---------------------------------------------------------------------------

type SweepRoute = {
	slug: string
	path: (found: Ids) => string | undefined
	signedOut?: boolean
	/** Why `path` can come back empty. */
	needs?: string
	/**
	 * A11Y-02: device preferences seeded before the app runs, so the same page
	 * is swept again under higher contrast and larger controls.
	 */
	storage?: Record<string, string>
	/** Cookies a signed-out visitor carries (the landing's preview switch). */
	cookies?: Record<string, string>
	/** The finished session, shown on the workout screen as in progress. */
	inProgress?: boolean
}

const DISPLAY_PREFERENCES = { 'ss-contrast': 'more', 'ss-controls': 'large' }

const ROUTES: SweepRoute[] = [
	// SITE-01: the public landing, reached by its preview cookie until launch
	// (`SITE_LANDING=on`); every section, at every width and in both themes.
	{
		slug: 'site',
		path: () => '/',
		signedOut: true,
		cookies: { 'ss-site-preview': '1' },
	},
	{ slug: 'login', path: () => '/login', signedOut: true },
	{ slug: 'signup', path: () => '/signup', signedOut: true },
	{ slug: 'forgot-password', path: () => '/forgot-password', signedOut: true },
	// Signed out, the reset page shows its "link can't be used" state (FIX-11).
	{ slug: 'reset-password', path: () => '/reset-password', signedOut: true },
	// TD-44: the page the service worker serves offline; static, so it must
	// render with no session at all.
	{ slug: 'offline', path: () => '/offline', signedOut: true },
	{
		slug: 'members',
		path: found => found.username && `/members/${found.username}`,
		signedOut: true,
		needs: 'a username, read from /profile',
	},
	{ slug: 'dashboard', path: () => '/dashboard' },
	{ slug: 'routines', path: () => '/routines' },
	{ slug: 'routines-new', path: () => '/routines/new' },
	{
		slug: 'routine-detail',
		path: found => found.routine && `/routines/${found.routine}`,
		needs: 'at least one routine',
	},
	{
		slug: 'routine-edit',
		path: found => found.routine && `/routines/edit/${found.routine}`,
		needs: 'at least one routine',
	},
	{ slug: 'workouts', path: () => '/workouts' },
	{ slug: 'history', path: () => '/workouts/history' },
	{
		slug: 'history-detail',
		path: found => found.history && `/workouts/history/${found.history}`,
		needs: 'at least one finished session',
	},
	{
		// The workout screen with real data and without starting anything: a
		// finished session, answered as in progress, because the screen passes
		// an ended one to History (ui-pass lote 13).
		slug: 'session',
		path: found => found.history && `/workouts/sessions/${found.history}`,
		needs: 'at least one finished session',
		inProgress: true,
	},
	// A11Y-02 / LIVE-18: the workout screen and the dashboard again with higher
	// contrast and larger controls on, the densest and the most visited pages.
	{
		slug: 'session-display',
		path: found => found.history && `/workouts/sessions/${found.history}`,
		needs: 'at least one finished session',
		storage: DISPLAY_PREFERENCES,
		inProgress: true,
	},
	{
		slug: 'dashboard-display',
		path: () => '/dashboard',
		storage: DISPLAY_PREFERENCES,
	},
	{ slug: 'progress', path: () => '/progress' },
	{ slug: 'progress-strength', path: () => '/progress/strength' },
	{ slug: 'progress-load', path: () => '/progress/load' },
	{ slug: 'progress-workouts', path: () => '/progress/workouts' },
	{ slug: 'progress-body', path: () => '/progress/body' },
	{ slug: 'schedule', path: () => '/schedule' },
	{ slug: 'exercises', path: () => '/exercises' },
	// A filtered URL: the no-results state and the active-filter controls.
	{
		slug: 'exercises-filtered',
		path: () => '/exercises?q=zzz&muscle=PECTORAL&trained=1',
	},
	// Starred only: the owner's stars, or the "no starred exercises" state.
	{ slug: 'exercises-starred', path: () => '/exercises?starred=1' },
	{
		slug: 'exercise-detail',
		path: found => found.exercise && `/exercises/${found.exercise}`,
		needs: 'at least one trained exercise',
	},
	// An id outside the catalog: the page's not-found state.
	{
		slug: 'exercise-missing',
		path: () => '/exercises/00000000-0000-4000-8000-000000000000',
	},
	{ slug: 'achievements', path: () => '/achievements' },
	{ slug: 'notifications', path: () => '/notifications' },
	// BILL-02: Free and Pro compared.
	{ slug: 'plans', path: () => '/plans' },
	{ slug: 'activity', path: () => '/activity' },
	{ slug: 'activity-yours', path: () => '/activity?view=yours' },
	// MSG-01: the list, a conversation and the first-message page. The new
	// page is opened to the owner's own handle, which no one may message, so
	// it shows its unavailable state.
	{ slug: 'messages', path: () => '/messages' },
	{
		slug: 'messages-thread',
		path: found => found.conversation && `/messages/${found.conversation}`,
		needs: 'a conversation',
	},
	{
		slug: 'messages-new',
		path: found => found.username && `/messages/new?to=${found.username}`,
		needs: 'a username, read from /profile',
	},
	{ slug: 'profile', path: () => '/profile' },
	{ slug: 'search', path: () => '/search?q=press' },
	{ slug: 'settings', path: () => '/settings' },
	// UX-12: Settings' other four tabs.
	{ slug: 'settings-training', path: () => '/settings/training' },
	{ slug: 'settings-privacy', path: () => '/settings/privacy' },
	{ slug: 'settings-notifications', path: () => '/settings/notifications' },
	{ slug: 'settings-account', path: () => '/settings/account' },
	// ONBOARD-01. The sweep's account finished onboarding before it shipped,
	// so the page shows its done state; the flow's steps are checked by hand.
	{ slug: 'welcome', path: () => '/welcome' },
	// TRUST-04. The sweep signs in as the owner, who holds the moderator flag,
	// so the page renders its own content rather than its not-found branch.
	{ slug: 'moderation', path: () => '/moderation' },
]

async function expectSoundLayout(page: Page) {
	const m = await page.evaluate(() => {
		const doc = document.documentElement
		const main = document.querySelector('main')
		const width = doc.clientWidth
		const label = (element: Element) => {
			const rect = element.getBoundingClientRect()
			const classes =
				typeof element.className === 'string'
					? element.className.split(/\s+/).slice(0, 4).join('.')
					: ''
			return `${element.tagName.toLowerCase()}.${classes} (right ${Math.round(rect.right)})`
		}
		const offenders = [...document.querySelectorAll('body *')]
			.filter(element => {
				const rect = element.getBoundingClientRect()
				return rect.width > 0 && rect.height > 0 && rect.right > width + 1
			})
			.slice(0, 5)
			.map(label)
		const headings = [...document.querySelectorAll('h1')]
			.filter(h => {
				const rect = h.getBoundingClientRect()
				const style = getComputedStyle(h)
				return (
					rect.width > 0 && rect.height > 0 && style.visibility !== 'hidden'
				)
			})
			.map(h => (h.textContent ?? '').trim())
		// UX-27 (§34): controls do not select and content does. The public
		// site keeps its own rule (§33.13), so it is not held to this one.
		const site = document.querySelector('.site') !== null
		const shown = (element: Element) => {
			const rect = element.getBoundingClientRect()
			return rect.width > 0 && rect.height > 0
		}
		// The used value: `auto` takes its parent's `none` and a field's `text`.
		const selectable = (element: Element) => {
			for (
				let node: Element | null = element;
				node;
				node = node.parentElement
			) {
				const value = getComputedStyle(node).userSelect
				if (value === 'none') return false
				if (value === 'text' || value === 'all' || value === 'contain')
					return true
			}
			return true
		}
		const selectableControls = site
			? []
			: [
					...document.querySelectorAll(
						"button, [role='tab'], [data-clickable='true']",
					),
				]
					.filter(shown)
					.filter(element => !element.classList.contains('select-text'))
					.filter(selectable)
					.slice(0, 5)
					.map(label)
		const lockedHeadings = site
			? []
			: [...document.querySelectorAll('h1')]
					.filter(shown)
					.filter(h => !selectable(h))
					.map(h => (h.textContent ?? '').trim())
		return {
			width,
			document: doc.scrollWidth,
			main: main && { scroll: main.scrollWidth, client: main.clientWidth },
			offenders,
			headings,
			selectableControls,
			lockedHeadings,
			text: (main ?? document.body).innerText.trim().length,
		}
	})

	const offenders = m.offenders.join(' | ') || 'none found'
	expect
		.soft(m.document, `the document scrolls sideways; widest: ${offenders}`)
		.toBeLessThanOrEqual(m.width + 1)
	if (m.main) {
		expect
			.soft(m.main.scroll, `<main> scrolls sideways; widest: ${offenders}`)
			.toBeLessThanOrEqual(m.main.client + 1)
	}
	expect.soft(m.text, 'the page rendered no content').toBeGreaterThan(0)
	expect
		.soft(m.headings, 'exactly one visible h1 (Phase 13 outline rule)')
		.toHaveLength(1)
	expect
		.soft(m.selectableControls, 'controls whose label selects (UX-27, §34)')
		.toEqual([])
	expect
		.soft(m.lockedHeadings, 'a page heading that cannot be selected (UX-27)')
		.toEqual([])
}

/** UX-27 (§34): the text a double-click on `target` left selected. */
async function selectedByDoubleClick(page: Page, target: Locator) {
	await page.evaluate(() => window.getSelection()?.removeAllRanges())
	await target.dblclick()
	return page.evaluate(() => window.getSelection()?.toString() ?? '')
}

for (const route of ROUTES) {
	for (const width of REGRESSION_WIDTHS) {
		for (const theme of THEMES) {
			test(`layout ${route.slug} @ ${width} ${theme}`, async ({
				browser,
				page,
			}, testInfo) => {
				const path = route.path(ids)
				expect(path, `${route.slug} needs ${route.needs}`).toBeTruthy()

				if (!route.signedOut) {
					if (route.storage) {
						await page.addInitScript(entries => {
							try {
								for (const [key, value] of Object.entries(entries))
									window.localStorage.setItem(key, value)
							} catch {
								// Blocked storage: the page is swept with its defaults.
							}
						}, route.storage)
					}
					if (route.inProgress) await showAsInProgress(page, ids.history!)
					await prepare(page, width, theme)
					await load(page, path!)
					expect(
						pathOf(page),
						'redirected to /login — re-run "npm run ui:sign-in" (or "npm run ui:login" without .env.e2e.local)',
					).not.toMatch(/^\/login/)
					await expectSoundLayout(page)
					return
				}

				// A visitor with no session at all: middleware bounces a signed-in
				// visitor away from /login and /signup.
				const context = await browser.newContext({
					baseURL: BASE_URL,
					storageState: undefined,
				})
				context.setDefaultNavigationTimeout(90_000)
				if (route.cookies) {
					await context.addCookies(
						Object.entries(route.cookies).map(([name, value]) => ({
							name,
							value,
							url: BASE_URL,
						})),
					)
				}
				try {
					const visitor = await context.newPage()
					const log = watchConsole(visitor)
					await prepare(visitor, width, theme)
					await load(visitor, path!)
					expect(pathOf(visitor), `${route.slug} redirected`).toBe(
						path!.split('?')[0],
					)
					await expectSoundLayout(visitor)
					reportConsole(log, testInfo)
				} finally {
					await context.close()
				}
			})
		}
	}
}

// ---------------------------------------------------------------------------
// Interactions, once per width.
// ---------------------------------------------------------------------------

/** Each sidebar link, the path it must reach and that page's own `h1`. */
const NAV_TARGETS: Array<{ link: string; path: RegExp; heading: string }> = [
	{
		link: msg('shell.nav.routines'),
		path: /\/routines$/,
		heading: msg('routines.listing.pageTitle'),
	},
	{
		link: msg('shell.nav.history'),
		path: /\/workouts\/history$/,
		heading: msg('workout.historyPage.title'),
	},
	{
		link: msg('shell.nav.progress'),
		path: /\/progress$/,
		heading: msg('progress.page.title'),
	},
	{
		link: msg('shell.nav.exercises'),
		path: /\/exercises$/,
		heading: msg('catalog.exercisesPage.title'),
	},
	{
		link: msg('shell.nav.discover'),
		path: /\/routines\/discover$/,
		heading: msg('routines.discovery.title'),
	},
	{
		link: msg('shell.nav.activity'),
		path: /\/activity$/,
		heading: msg('social.activityPage.title'),
	},
	{
		link: msg('shell.nav.settings'),
		path: /\/settings$/,
		heading: msg('settings.page.title'),
	},
	{
		link: msg('shell.nav.dashboard'),
		path: /\/dashboard$/,
		heading: msg('planning.dashboardPage.heroTitle'),
	},
]

/**
 * Clicks a sidebar link and waits for the page it names (TD-59).
 *
 * The App Router changes the address only when the destination's RSC payload
 * has arrived, and in development that payload waits for Turbopack to compile
 * the route on its first request: 4-8s per route measured cold, longer with
 * three workers compiling at once. The 5s assertion timeout on the address
 * failed exactly then, so the wait is split in two. First the click must
 * start the navigation -- the router requests the route, or answers from its
 * cache and changes the address at once -- within the assertion timeout, so
 * a click that did nothing still fails fast. Then the page gets the project's
 * navigation budget, the same one `page.goto` has for a cold route, and
 * counts as reached when its own `h1` shows, not merely the address.
 */
/** `regression`'s navigationTimeout: a cold route compiles on first request. */
function navigationBudget() {
	return test.info().project.use.navigationTimeout ?? 90_000
}

async function followSidebarLink(
	page: Page,
	target: (typeof NAV_TARGETS)[number],
) {
	const { link, path, heading } = target
	let requested = false
	const onRequest = (request: Request) => {
		const rsc = request.headers().rsc === '1'
		if (rsc && path.test(new URL(request.url()).pathname)) {
			requested = true
		}
	}
	page.on('request', onRequest)
	try {
		await sidebarLink(page, link).click()
		await expect
			.poll(() => requested || path.test(pathOf(page)), {
				message: `${link} did not navigate: the click started no navigation`,
			})
			.toBe(true)
	} finally {
		page.off('request', onRequest)
	}

	const budget = navigationBudget()
	await expect(page, `${link} did not navigate`).toHaveURL(path, {
		timeout: budget,
	})
	await expect(
		page.getByRole('heading', { level: 1, name: heading, exact: true }),
		`${link} reached ${pathOf(page)} but its page never rendered`,
	).toBeVisible({ timeout: budget })
}

for (const width of REGRESSION_WIDTHS) {
	const mobile = width <= MOBILE_MAX

	test(`navigation @ ${width}`, async ({ page }) => {
		await prepare(page, width, 'light')
		await load(page, '/dashboard')

		for (const target of NAV_TARGETS) {
			const name = target.link
			if (mobile) await openDrawer(page)
			await followSidebarLink(page, target)
			if (mobile) {
				await expectDrawerClosed(page)
			} else {
				await expect(sidebarLink(page, name)).toHaveAttribute(
					'aria-current',
					'page',
				)
			}
		}

		// A destination reached through a dropdown rather than the sidebar.
		await page
			.getByRole('button', { name: msg('shell.header.accountMenu') })
			.click()
		await page
			.getByRole('menuitem', { name: msg('shell.header.profile') })
			.click()
		await expect(page).toHaveURL(/\/profile$/, { timeout: navigationBudget() })
	})

	if (mobile) {
		test(`mobile drawer @ ${width}`, async ({ page }) => {
			await prepare(page, width, 'light')
			await load(page, '/dashboard')

			const toggle = page.getByRole('button', {
				name: msg('shell.header.toggleMenu'),
			})
			await expect(toggle).toBeVisible()
			const t = await box(toggle, 'menu button')
			expect.soft(t.width, 'menu button width').toBeGreaterThanOrEqual(44)
			expect.soft(t.height, 'menu button height').toBeGreaterThanOrEqual(44)

			await openDrawer(page)
			const panel = await box(sidebarPanel(page), 'drawer')
			expect.soft(panel.x, 'drawer left edge').toBe(0)
			expect
				.soft(panel.width, 'drawer width (85%, max 300px)')
				.toBeLessThanOrEqual(Math.min(300, width * 0.85) + 1)
			await expect(page.locator('.bg-scrim')).toBeVisible()
			await expectWithinViewport(
				page,
				sidebarLink(page, msg('shell.nav.settings')),
				'Settings',
			)

			// Tapping the scrim beside the drawer dismisses it.
			await page.mouse.click(width - 8, VIEWPORT_HEIGHT / 2)
			await expectDrawerClosed(page)
		})

		test(`mobile drawer close control @ ${width}`, async ({ page }) => {
			await prepare(page, width, 'light')
			await load(page, '/dashboard')
			await openDrawer(page)
			const close = page.getByRole('button', {
				name: msg('shell.nav.closeNavigation'),
			})
			await expect(
				close,
				'the open drawer has no visible "Close navigation" control (TD-36)',
			).toBeVisible()
			await close.click()
			await expectDrawerClosed(page)
		})
	} else {
		test(`desktop sidebar @ ${width}`, async ({ page }) => {
			await prepare(page, width, 'light')
			await load(page, '/dashboard')

			await expect(
				page.getByRole('button', { name: msg('shell.header.toggleMenu') }),
			).toHaveCount(0)
			await expectWithinViewport(page, sidebarPanel(page), 'sidebar')

			const main = page.locator('main')
			// The rail keeps its 256px box and slides off the left edge when
			// collapsed (motion spec 2.3), so its visible width is its right edge.
			const expectColumns = async (sidebarWidth: number) => {
				await expect
					.poll(async () => {
						const rail = await box(sidebarPanel(page), 'sidebar')
						return rail.x + rail.width
					})
					.toBe(sidebarWidth)
				await expect
					.poll(async () => (await box(main, 'main')).x, {
						message: 'the content column does not start at the sidebar edge',
					})
					.toBe(sidebarWidth)
			}

			await expectColumns(256)
			await page
				.getByRole('button', { name: msg('shell.header.collapseSidebar') })
				.click()
			await expectColumns(80)
			await page
				.getByRole('button', { name: msg('shell.header.expandSidebar') })
				.click()
			await expectColumns(256)
		})
	}

	test(`alert dialog @ ${width}`, async ({ page }) => {
		await prepare(page, width, 'light')
		await load(page, '/routines')

		const actions = page.getByRole('button', {
			name: msg('routines.card.routineActions'),
		})
		// Counted once the list has rendered, not while it is still loading.
		await expect(actions.first(), 'needs at least one routine').toBeVisible({
			timeout: CONTENT_TIMEOUT,
		})
		const routines = await actions.count()
		expect(routines, 'needs at least one routine').toBeGreaterThan(0)

		// Opens the delete confirmation and closes it without confirming, twice.
		// Nothing here ever presses Delete.
		for (const dismiss of ['Escape', 'Cancel'] as const) {
			await actions.first().click()
			await page
				.getByRole('menuitem', { name: msg('routines.card.delete') })
				.click()
			const dialog = page.getByRole('alertdialog')
			await expect(dialog).toBeVisible()
			await expect(
				page.locator('[data-slot="alert-dialog-overlay"]'),
			).toBeVisible()
			await expectWithinViewport(page, dialog, 'alert dialog', DIALOG_INSET)
			await expect
				.poll(() => dialog.evaluate(d => d.contains(document.activeElement)), {
					message: 'focus did not move into the dialog',
				})
				.toBe(true)

			if (dismiss === 'Escape') await page.keyboard.press('Escape')
			else
				await dialog
					.getByRole('button', { name: msg('routines.listing.cancel') })
					.click()
			await expect(dialog, `did not close on ${dismiss}`).toHaveCount(0)
		}

		await expect(actions).toHaveCount(routines)
	})

	test(`dialog @ ${width}`, async ({ page }) => {
		expect(ids.history, 'needs at least one finished session').toBeTruthy()
		await showAsInProgress(page, ids.history!)
		await prepare(page, width, 'light')
		await load(page, `/workouts/sessions/${ids.history}`)

		// UX-21: below `sm` the calculator sits in the exercise's own menu, as
		// in gym mode, so the dialog is opened from there.
		const grouped = width < 640
		const trigger = grouped
			? page
					.getByRole('button', {
						name: msgPrefix('workout.exerciseGroup.moreForAria'),
					})
					.first()
			: page
					.getByRole('button', {
						name: msgPrefix('workout.plateCalculator.triggerAria'),
					})
					.first()
		await expect(
			trigger,
			'the discovered session has no weighted exercise to open the plate calculator on',
		).toBeVisible()

		for (const dismiss of ['Escape', 'outside click'] as const) {
			await trigger.click()
			if (grouped) {
				await page
					.getByRole('menuitem', {
						name: msg('workout.exerciseGroup.calculatePlates'),
					})
					.click()
			}
			const dialog = page.getByRole('dialog')
			await expect(dialog).toBeVisible()
			await expect(page.locator('[data-slot="dialog-overlay"]')).toBeVisible()
			await expectWithinViewport(page, dialog, 'dialog', DIALOG_INSET)
			await expect
				.poll(() => dialog.evaluate(d => d.contains(document.activeElement)), {
					message: 'focus did not move into the dialog',
				})
				.toBe(true)

			if (dismiss === 'Escape') await page.keyboard.press('Escape')
			else await page.mouse.click(4, 4)
			await expect(dialog, `did not close on ${dismiss}`).toHaveCount(0)
		}
	})

	test(`dropdowns @ ${width}`, async ({ page }) => {
		await prepare(page, width, 'light')
		await load(page, '/routines')

		await checkMenu(
			page,
			page.getByRole('button', { name: msg('shell.header.accountMenu') }),
			'account menu',
		)
		// NOTIF-10: from 768 the bell opens the latest updates; below it, the
		// bell stays a link to the page.
		const bell = { name: msgPrefix('shell.indicators.bell') }
		if (width > MOBILE_MAX) {
			await checkMenu(
				page,
				page.locator('header').getByRole('button', bell),
				'notification menu',
			)
		} else {
			await expect(
				page.locator('header').getByRole('link', bell),
			).toHaveAttribute('href', '/notifications')
		}
		await checkMenu(
			page,
			page
				.getByRole('button', { name: msg('routines.card.routineActions') })
				.first(),
			'routine actions menu',
		)

		// The header search suggestions are a custom panel, not a Radix menu.
		const search = page
			.locator('header')
			.getByRole('combobox', { name: msg('shell.search.label') })
		await search.fill('ez')
		// NAV-02: every suggestion list ends in "See all results", whatever
		// it found.
		const panel = page.locator('div.top-full').filter({
			hasText: msgPrefix('shell.search.viewAll').source.slice(1),
		})
		await expect(panel, 'search suggestions did not open').toBeVisible({
			timeout: 10_000,
		})
		await expect(async () => {
			const field = await box(search, 'search field')
			const suggestions = await box(panel, 'search suggestions')
			const gap = suggestions.y - (field.y + field.height)
			expect(
				gap,
				'suggestions are detached from the field',
			).toBeGreaterThanOrEqual(0)
			expect(gap).toBeLessThanOrEqual(12)
			expect(suggestions.x).toBeGreaterThanOrEqual(-0.5)
			expect(suggestions.x + suggestions.width).toBeLessThanOrEqual(width + 0.5)
		}).toPass({ timeout: 3000 })

		await page.mouse.click(width - 8, VIEWPORT_HEIGHT - 8)
		await expect(
			panel,
			'suggestions did not close on an outside click',
		).toHaveCount(0)
	})

	test(`hover @ ${width}`, async ({ page }) => {
		await prepare(page, width, 'light')
		await load(page, '/routines')

		const row = page
			.getByRole('button', { name: msg('routines.card.routineActions') })
			.first()
			.locator('xpath=ancestor::div[contains(@class, "rule-row")][1]')
		await expectHoverState(page, row, 'background-color', 'routine row')

		if (mobile) await openDrawer(page)
		await expectHoverState(
			page,
			sidebarLink(page, msg('shell.nav.history')),
			'background-color',
			'sidebar item',
		)
	})

	// UX-27 (§34): a double-click on a control selects nothing, and one on
	// the page's heading still selects it. Each control is one a second click
	// leaves harmless: a choice already made, a month further on, a fold
	// undone.
	test(`selection @ ${width}`, async ({ page }) => {
		await prepare(page, width, 'light')
		await load(page, '/schedule')

		const month = page.getByRole('button', {
			name: msg('planning.schedulePage.month'),
			exact: true,
		})
		expect
			.soft(await selectedByDoubleClick(page, month), 'Week/Month toggle')
			.toBe('')
		const following = page.getByRole('button', {
			name: msg('planning.scheduleMonth.followingMonth'),
		})
		expect
			.soft(await selectedByDoubleClick(page, following), 'next month')
			.toBe('')
		expect
			.soft(
				await selectedByDoubleClick(
					page,
					page.getByRole('heading', { level: 1 }),
				),
				'the page heading no longer selects',
			)
			.not.toBe('')

		expect(ids.history, 'needs at least one finished session').toBeTruthy()
		await showAsInProgress(page, ids.history!)
		await load(page, `/workouts/sessions/${ids.history}`)
		const fold = page.locator('main button[aria-expanded][id$="-toggle"]')
		expect
			.soft(await selectedByDoubleClick(page, fold.first()), 'exercise fold')
			.toBe('')
	})

	for (const theme of THEMES) {
		test(`keyboard focus @ ${width} ${theme}`, async ({ page }) => {
			await prepare(page, width, theme)
			await load(page, '/routines')

			const toTrigger = await tabTo(
				page,
				`[aria-label="${msg('shell.header.accountMenu')}"]`,
			)
			expect(toTrigger.reached, 'Tab never reached the account menu').toBe(true)
			expect
				.soft(
					toTrigger.offscreen,
					'Tab stops outside the viewport, where their focus ring cannot be seen',
				)
				.toEqual([])

			const trigger = page.getByRole('button', {
				name: msg('shell.header.accountMenu'),
			})
			const ring = await expectFocusIndicator(trigger, 'account menu trigger')
			await trigger.evaluate(element => (element as HTMLElement).blur())
			expect
				.soft(
					(await focusStyle(trigger)).shadow,
					'the account menu trigger looks the same focused and blurred',
				)
				.not.toBe(ring.shadow)

			// Menu items (a11y review 4): the keyboard-highlighted row is ringed.
			await trigger.focus()
			await page.keyboard.press('Enter')
			await expect(page.getByRole('menu')).toBeVisible()
			await page.keyboard.press('ArrowDown')
			const item = page.locator('[role="menuitem"]:focus')
			await expect(item).toHaveCount(1)
			// Polled: Radix moves the highlight on the keydown, and the computed
			// style is read a frame later on a slow dev server.
			await expect.soft
				.poll(async () => paintsShadow((await focusStyle(item)).shadow), {
					message: 'the focused menu item has no ring',
				})
				.toBe(true)
			await page.keyboard.press('Escape')
			await expect(trigger).toBeFocused()

			// A text field: the header search sits before the account menu.
			const toField = await tabTo(page, 'header input[role="combobox"]', {
				backwards: true,
				max: 6,
			})
			expect(toField.reached, 'Shift+Tab never reached the search field').toBe(
				true,
			)
			await expectFocusIndicator(
				page
					.locator('header')
					.getByRole('combobox', { name: msg('shell.search.label') }),
				'search field',
			)
		})
	}
}

/**
 * The community members written by the backend's portfolio seed
 * (`prisma/portfolio-seed.program.ts`). Any of them can take the request.
 */
const PARTNER_CANDIDATES = [
	'ken-watanabe',
	'lucia-moreno',
	'darius-okonkwo',
	'marta-ibanez',
	'tomas-ferreira',
	'nadia-haddad',
]

test('an old Settings link opens its tab', async ({ page }) => {
	await prepare(page, 1280, 'dark')
	// UX-12: links written before the tabs name a card on the one page.
	await load(page, '/settings#training-partners')
	// `useHashForward` forwards once the profile has loaded, which a loaded
	// machine took longer than the default assertion timeout to read.
	await expect(page).toHaveURL(/\/settings\/privacy#training-partners$/, {
		timeout: CONTENT_TIMEOUT,
	})
	await expect(
		page.getByRole('heading', { name: msg('settings.trainingPartners.title') }),
	).toBeInViewport()
})

test('training partners request and cancel', async ({ page }) => {
	await prepare(page, 1280, 'dark')

	// The request needs a member the owner has no partnership with, and the
	// local data decides who that is: TD-53 found an accepted partnership with
	// `ken-watanabe`, left by earlier work, that turned the add button into a
	// link. So read the owner's partnerships from the list Settings loads.
	const listed = page.waitForResponse(
		response =>
			response.request().method() === 'GET' &&
			new URL(response.url()).pathname.endsWith('/users/me/training-partners'),
	)
	await load(page, '/settings/privacy#training-partners')
	const { items } = (await (
		await listed
	).json()) as TrainingPartnershipsResponse
	const active = items.filter(item => item.status === 'ACTIVE').length
	test.skip(
		active >= TRAINING_PARTNERS_MAX,
		`The signed-in member already has ${active} training partners, the most ` +
			'an account may have, so the server would refuse any request.',
	)
	const taken = new Set(items.map(item => item.member.username))
	const member = PARTNER_CANDIDATES.find(
		handle => handle !== ids.username && !taken.has(handle),
	)
	test.skip(
		!member,
		'The signed-in member already has a partnership or a request with every ' +
			`seeded member (${PARTNER_CANDIDATES.join(', ')}), so there is nobody ` +
			'to send one to. Remove one in Settings, or re-seed.',
	)
	const pending = msg('settings.trainingPartners.pendingLine.sent', {
		username: member ?? '',
	})

	await load(page, `/profile/${member}`)
	// Enabled, not just visible: the button reads "Add" while the list loads.
	const add = page.getByRole('button', {
		name: msg('settings.trainingPartners.action.add'),
	})
	await expect(add).toBeEnabled()
	let requestCreated = false
	try {
		await add.click()
		requestCreated = true
		await expect(
			page.getByText(msg('social.partnerAction.requestSent')),
		).toBeVisible()
		await expect(
			page.getByRole('button', {
				name: msg('settings.trainingPartners.action.pending'),
			}),
		).toBeDisabled()

		await load(page, '/settings/privacy#training-partners')
		await expect(
			page.getByRole('heading', {
				name: msg('settings.trainingPartners.title'),
			}),
		).toBeVisible()
		await expect(page.getByText(pending)).toBeVisible()
	} finally {
		if (requestCreated) {
			if (!/\/settings/.test(pathOf(page))) {
				await load(page, '/settings/privacy#training-partners')
			}
			// Scoped to its row: other pending requests may sit beside it.
			const cancel = page
				.locator('.rule-row')
				.filter({ hasText: pending })
				.getByRole('button', {
					name: msg('settings.trainingPartners.cancelRequest'),
				})
			if (await cancel.isVisible()) {
				await cancel.click()
				await expect(cancel).toHaveCount(0)
			}
		}
	}
})
