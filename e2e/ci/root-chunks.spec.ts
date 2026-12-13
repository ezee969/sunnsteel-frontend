import { expect, type Page, test } from '@playwright/test'

/**
 * ui-pass lote 16 (lógica 16): the site and the app are separate roots, and a
 * page loads only its own root's scripts. Next merges the client manifests of
 * every entry at the `[locale]` level and the last one wins, in an order that
 * changes from build to build, so a client module both roots render from
 * there (`next/link`, until the app's files moved to `AppLink`) mapped one
 * root's pages to the other's chunks: the landing downloaded the app's public
 * layout and Supabase, or the app's pages the landing's script. This reads
 * what a production build serves; lib/site/site-roots.test.ts holds the
 * source to the same rule.
 */

const SITE = '/[locale]/(site)/'
const APP = '/[locale]/(app)/'

/** Every chunk a page names in its HTML (scripts and flight rows) or requests. */
async function chunksOf(page: Page, path: string): Promise<string[]> {
	const requested: string[] = []
	page.on('request', request => {
		const { pathname } = new URL(request.url())
		if (pathname.startsWith('/_next/static/chunks/'))
			requested.push(decodeURIComponent(pathname))
	})
	const response = await page.goto(path, { waitUntil: 'load' })
	expect(response?.status(), path).toBe(200)
	const html = (await response!.text()).replace(/\\"/g, '"')
	const named = [...html.matchAll(/static\/chunks\/[^"'\s,\]\\]+\.js/g)].map(
		([chunk]) => `/_next/${decodeURIComponent(chunk)}`,
	)
	return [...new Set([...named, ...requested])]
}

test('the landing loads none of the app’s scripts', async ({
	page,
	context,
	baseURL,
}) => {
	// Until the launch, a signed-out visitor sees the landing with this cookie.
	await context.addCookies([
		{ name: 'ss-site-preview', value: '1', url: baseURL! },
	])
	const chunks = await chunksOf(page, '/')
	expect(chunks.filter(chunk => chunk.includes(SITE)).length).toBeGreaterThan(0)
	expect(chunks.filter(chunk => chunk.includes(APP))).toEqual([])
})

for (const path of ['/login', '/terminos']) {
	test(`${path} loads none of the site’s scripts`, async ({ page }) => {
		const chunks = await chunksOf(page, path)
		expect(chunks.filter(chunk => chunk.includes(APP)).length).toBeGreaterThan(
			0,
		)
		expect(chunks.filter(chunk => chunk.includes(SITE))).toEqual([])
	})
}
