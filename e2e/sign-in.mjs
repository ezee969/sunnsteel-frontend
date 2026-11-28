/**
 * Signs the visual sweep in as its own account, with no one at the keyboard.
 *
 * The sweep used to run on one saved sign-in of the owner's, shared by every
 * run and every agent. Supabase refresh tokens are single-use, so two runs
 * refreshing the same saved token made Supabase treat the second as a stolen
 * token and revoke the whole sign-in, and only the owner typing a password
 * (`npm run ui:login`) brought it back. Now the sweep has an account of its
 * own (`e2e-sweep@sunnsteel.test`, created 2026-11-28 at the owner's request),
 * and every run signs in fresh through the real login form, so it starts with
 * its own session and a dead one repairs itself.
 *
 * The credentials live in `.env.e2e.local` (gitignored by `.env*`):
 *
 *   E2E_EMAIL=e2e-sweep@sunnsteel.test
 *   E2E_PASSWORD=...
 *
 * This script reads them from that file and types them into the local app's
 * login form; it never prints them. Without the file it does nothing and
 * exits 2, so callers fall back to the saved sign-in.
 *
 *   npm run ui:sign-in     (the dev server and the backend must be up)
 */
import { existsSync, mkdirSync, readFileSync } from 'node:fs'
import { dirname } from 'node:path'

import { chromium } from '@playwright/test'

const BASE_URL = process.env.UI_BASE_URL ?? 'http://localhost:3000'
const STATE_PATH = '.auth/state.json'
const CREDENTIALS_PATH = '.env.e2e.local'

function readCredentials() {
	if (!existsSync(CREDENTIALS_PATH)) return null
	const values = {}
	for (const line of readFileSync(CREDENTIALS_PATH, 'utf8').split(/\r?\n/)) {
		const match = /^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/.exec(line)
		if (match) values[match[1]] = match[2]
	}
	return values.E2E_EMAIL && values.E2E_PASSWORD
		? { email: values.E2E_EMAIL, password: values.E2E_PASSWORD }
		: null
}

const credentials = readCredentials()
if (!credentials) {
	console.error(
		`No ${CREDENTIALS_PATH} with E2E_EMAIL and E2E_PASSWORD; nothing signed in.`,
	)
	process.exit(2)
}

const browser = await chromium.launch()
const context = await browser.newContext({ baseURL: BASE_URL })
// MSG-06: a live realtime stream never finishes; answer it with an empty one,
// as the suites do (fixtures.ts).
await context.route('**/api/realtime/stream', route =>
	route.fulfill({ status: 200, contentType: 'text/event-stream', body: '' }),
)
// A cold dev server compiles /login and /dashboard on first request.
context.setDefaultNavigationTimeout(90_000)
context.setDefaultTimeout(90_000)
const page = await context.newPage()

try {
	await page.goto('/login')
	await page.locator('input[type="email"]').fill(credentials.email)
	await page.locator('input[name="password"]').fill(credentials.password)
	await page.locator('button[type="submit"]').click()
	// The app leaves /login once the backend verified the session and the
	// frontend's /api/session set the ss_session marker.
	// `commit`, not `load`: a dev page's `load` can wait on long-lived requests
	// and never arrive, which is not the question here.
	await page.waitForURL(url => !url.pathname.startsWith('/login'), {
		waitUntil: 'commit',
	})
	const marked = async () =>
		(await context.cookies()).some(
			c => c.name === 'ss_session' && c.value === '1',
		)
	for (let tries = 0; !(await marked()) && tries < 20; tries += 1) {
		await page.waitForTimeout(500)
	}
	if (!(await marked())) {
		throw new Error('left /login without the ss_session marker cookie')
	}
	mkdirSync(dirname(STATE_PATH), { recursive: true })
	await context.storageState({ path: STATE_PATH })
	console.log(`Signed in as ${credentials.email}; saved ${STATE_PATH}.`)
} catch (error) {
	console.error(
		`\nCould not sign the sweep account in: ${error.message}\n` +
			'Check that the dev server (3000) and the backend (4000) answer, and ' +
			`that ${CREDENTIALS_PATH} holds the sweep account's credentials.`,
	)
	process.exitCode = 1
} finally {
	await browser.close()
}
