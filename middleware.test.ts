import { NextRequest } from 'next/server'
import { describe, expect, it } from 'vitest'

import {
	config,
	LOCALE_HEADER,
	localePrefixOf,
	middleware,
	PROTECTED_PREFIXES,
} from './middleware'

/**
 * TD-45 and I18N-01. The matcher used to list every protected prefix by hand,
 * and a prefix left out of it was silently unguarded -- four times. Since the
 * middleware also rewrites every page into its language, the matcher is one
 * pattern for every page address; these tests hold it to reaching every
 * protected prefix and to skipping everything that is not a page.
 */
// Next reads the matcher as a path-to-regexp pattern; this one is a plain
// regular expression inside it, so it can be tested as one.
const pattern = new RegExp(`^${(config.matcher as string[])[0]}$`)
const runs = (path: string) => pattern.test(path)

const request = (path: string, cookies: Record<string, string> = {}) => {
	const req = new NextRequest(new URL(path, 'https://sunnsteel.test'))
	for (const [name, value] of Object.entries(cookies))
		req.cookies.set(name, value)
	return req
}

describe('the middleware matcher', () => {
	it('runs for each protected prefix and its sub-pages', () => {
		const missing = PROTECTED_PREFIXES.filter(
			prefix => !runs(prefix) || !runs(`${prefix}/some/page`),
		)
		expect(missing).toEqual([])
	})

	it('runs for the auth pages, the public pages and the root', () => {
		for (const path of [
			'/',
			'/login',
			'/signup',
			'/offline',
			'/members/some_user-1',
			'/shared/sessions/AbC-123_xyz',
		])
			expect({ path, runs: runs(path) }).toEqual({ path, runs: true })
	})

	it('skips route handlers, Next files and static files', () => {
		for (const path of [
			'/api/session',
			'/_next/static/chunk.js',
			'/favicon.ico',
			'/sw.js',
			'/site.webmanifest',
			'/icon-192.png',
		])
			expect({ path, runs: runs(path) }).toEqual({ path, runs: false })
	})
})

describe('the middleware', () => {
	it('rewrites a page into its language build, English by default', () => {
		const res = middleware(request('/login?x=1'))
		return res.then(r =>
			expect(r.headers.get('x-middleware-rewrite')).toBe(
				'https://sunnsteel.test/en/login?x=1',
			),
		)
	})

	it('follows the language cookie', async () => {
		const res = await middleware(request('/login', { 'ss-locale': 'es' }))
		expect(res.headers.get('x-middleware-rewrite')).toBe(
			'https://sunnsteel.test/es/login',
		)
	})

	it('hands next-intl the language, so a dynamic page renders in it', async () => {
		// Without this header a signed-in page, rendered per request, read its
		// messages in English under `lang="es"`.
		const res = await middleware(
			request('/dashboard', { ss_session: '1', 'ss-locale': 'es' }),
		)
		expect(
			res.headers.get(`x-middleware-request-${LOCALE_HEADER.toLowerCase()}`),
		).toBe('es')
		const english = await middleware(request('/login'))
		expect(
			english.headers.get(
				`x-middleware-request-${LOCALE_HEADER.toLowerCase()}`,
			),
		).toBe('en')
	})

	it('sends the root to the dashboard or to Login by the session marker', async () => {
		const out = await middleware(request('/'))
		expect(out.headers.get('location')).toBe('https://sunnsteel.test/login')
		const signedIn = await middleware(request('/', { ss_session: '1' }))
		expect(signedIn.headers.get('location')).toBe(
			'https://sunnsteel.test/dashboard',
		)
	})

	it('opens the app onto the workout in progress the device names (LIVE-30)', async () => {
		const id = '3f2b8c1e-4d5a-4b6c-8d7e-9f0a1b2c3d4e'
		const live = await middleware(
			request('/', { ss_session: '1', 'ss-live-workout': id }),
		)
		expect(live.headers.get('location')).toBe(
			`https://sunnsteel.test/workouts/sessions/${id}`,
		)
		// Never for a signed-out visitor, and never an id that is not one.
		const out = await middleware(request('/', { 'ss-live-workout': id }))
		expect(out.headers.get('location')).toBe('https://sunnsteel.test/login')
		const odd = await middleware(
			request('/', { ss_session: '1', 'ss-live-workout': '../settings' }),
		)
		expect(odd.headers.get('location')).toBe('https://sunnsteel.test/dashboard')
		// Only the root: the dashboard itself stays the dashboard.
		const dashboard = await middleware(
			request('/dashboard', { ss_session: '1', 'ss-live-workout': id }),
		)
		expect(dashboard.headers.get('location')).toBeNull()
	})

	it('shows the landing at the root to a signed-out visitor with the preview cookie (SITE-01)', async () => {
		const preview = await middleware(request('/', { 'ss-site-preview': '1' }))
		expect(preview.headers.get('location')).toBeNull()
		expect(preview.headers.get('x-middleware-rewrite')).toBe(
			'https://sunnsteel.test/en',
		)
		const signedIn = await middleware(
			request('/', { 'ss-site-preview': '1', ss_session: '1' }),
		)
		expect(signedIn.headers.get('location')).toBe(
			'https://sunnsteel.test/dashboard',
		)
	})

	it('sets and clears the preview cookie from the address, then cleans it', async () => {
		const on = await middleware(request('/?site-preview=1'))
		expect(on.headers.get('location')).toBe('https://sunnsteel.test/')
		expect(on.cookies.get('ss-site-preview')?.value).toBe('1')
		const off = await middleware(request('/?site-preview=0'))
		expect(off.cookies.get('ss-site-preview')?.value).toBe('')
		// The QR's install helper survives turning the preview on (§12.12).
		const install = await middleware(request('/?site-preview=1&install=1'))
		expect(install.headers.get('location')).toBe(
			'https://sunnsteel.test/?install=1',
		)
	})

	it('still guards a protected page before choosing a language', async () => {
		const res = await middleware(request('/progress/load?range=30'))
		expect(res.headers.get('location')).toBe(
			'https://sunnsteel.test/login?redirectTo=%2Fprogress%2Fload%3Frange%3D30',
		)
		const signedIn = await middleware(
			request('/progress/load', { ss_session: '1', 'ss-locale': 'es' }),
		)
		expect(signedIn.headers.get('x-middleware-rewrite')).toBe(
			'https://sunnsteel.test/es/progress/load',
		)
	})

	it('sends a signed-in visitor from the auth pages to the dashboard', async () => {
		const res = await middleware(request('/login', { ss_session: '1' }))
		expect(res.headers.get('location')).toBe('https://sunnsteel.test/dashboard')
	})

	it('sends a signed-in visitor from a landing sign-up link where it meant (SITE-01)', async () => {
		const template = await middleware(
			request('/signup?template=upper-lower', { ss_session: '1' }),
		)
		expect(template.headers.get('location')).toBe(
			'https://sunnsteel.test/routines/new?template=upper-lower',
		)
		const pro = await middleware(
			request('/signup?plan=pro', { ss_session: '1' }),
		)
		expect(pro.headers.get('location')).toBe('https://sunnsteel.test/plans')
		const unknown = await middleware(
			request('/signup?template=nope', { ss_session: '1' }),
		)
		expect(unknown.headers.get('location')).toBe(
			'https://sunnsteel.test/dashboard',
		)
	})

	it('sends a signed-in visitor from the public pricing to /plans (SITE-01)', async () => {
		const member = await middleware(request('/pricing', { ss_session: '1' }))
		expect(member.headers.get('location')).toBe('https://sunnsteel.test/plans')
		const visitor = await middleware(request('/pricing'))
		expect(visitor.headers.get('location')).toBeNull()
	})

	it('drops a language typed into the address', async () => {
		expect(localePrefixOf('/es/dashboard')).toBe('es')
		expect(localePrefixOf('/esquema')).toBeNull()
		const res = await middleware(request('/es/dashboard?a=1'))
		expect(res.headers.get('location')).toBe(
			'https://sunnsteel.test/dashboard?a=1',
		)
		const root = await middleware(request('/en'))
		expect(root.headers.get('location')).toBe('https://sunnsteel.test/')
	})
})
