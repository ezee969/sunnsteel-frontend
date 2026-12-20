import { createHash, randomUUID } from 'node:crypto'
import { readdirSync, readFileSync } from 'node:fs'

import { withSentryConfig } from '@sentry/nextjs/config'
import withSerwistInit from '@serwist/next'
import type { NextConfig } from 'next'
import { PHASE_DEVELOPMENT_SERVER } from 'next/constants'
import createNextIntlPlugin from 'next-intl/plugin'

// Content-Security-Policy is intentionally not set here: the app relies on a
// service worker (generated into public/sw.js), a PWA manifest, Supabase (fetch + realtime
// websocket), and Google OAuth redirects, so a CSP needs to be authored
// against the exact set of origins and verified in a real browser before it
// can safely ship. The headers below are low-risk and don't require that.
const securityHeaders = [
	{ key: 'X-Frame-Options', value: 'DENY' },
	{ key: 'X-Content-Type-Options', value: 'nosniff' },
	{ key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
	{
		key: 'Permissions-Policy',
		value: 'camera=(), microphone=(), geolocation=()',
	},
	{
		key: 'Strict-Transport-Security',
		value: 'max-age=63072000; includeSubDomains; preload',
	},
]

const nextConfig: NextConfig = {
	// Client-side Router Cache lifetimes, in seconds. Next 15 defaults `dynamic`
	// to 0, so the dynamic `ƒ` routes (/routines/[id], /routines/edit/[id],
	// /workouts/history/[id], /workouts/sessions/[id], /profile/[[...userId]]
	// and the other dynamic segments) refetch their RSC payload on every navigation. Those pages are 100%
	// 'use client', so the payload is a small shell — but it is still a round
	// trip, and it is the only navigation cost attributable to the framework.
	// Data freshness is unaffected: it comes from TanStack Query, not the RSC
	// payload. See TD-19.
	experimental: {
		staleTimes: {
			dynamic: 30,
			static: 180,
		},
	},
	// ui-pass lote 16 (lógica 13): the metadata of a page drawn per request
	// (the shared session and routine, a public profile) goes in the <head>
	// for everyone. Next streams it into the body for any user agent this
	// does not match, and by default matches only the bots it knows, so a
	// browser or another reader of the HTML got the title, the canonical and
	// the shares' `noindex` in the body. The metadata reads only messages,
	// so waiting for it costs the first byte nothing (measured).
	htmlLimitedBots: /.*/,
	async headers() {
		return [
			{
				source: '/:path*',
				headers: securityHeaders,
			},
			// The fonts in public/fonts are named by their content, so a name never
			// changes what it serves: a year in the cache, never revalidated, as
			// next/font's files in /_next/static were.
			{
				source: '/fonts/:file*',
				headers: [
					{
						key: 'Cache-Control',
						value: 'public, max-age=31536000, immutable',
					},
				],
			},
		]
	},
}

/**
 * TD-44: the service worker is built from worker/sw.ts with a precache
 * manifest generated from this build's own output, so there is no hand-kept
 * cache version. Registration stays ours (providers/pwa-provider.tsx) because
 * an update must wait out an active workout; the plugin neither registers nor
 * skips waiting. Beyond the build output, only what a home-screen launch needs
 * is precached, each revisioned by its own content; the backgrounds and the
 * 512px icons are not worth downloading on install.
 */
const fileRevision = (path: string) =>
	createHash('sha256').update(readFileSync(path)).digest('hex').slice(0, 16)

// The fonts come from the repository, not from the build's output any more,
// so they are listed here to keep them in the precache, where next/font's
// files were: a launch from the home screen offline still draws in them.
const FONT_DIR = 'public/fonts'
const fontEntries = readdirSync(FONT_DIR).map(file => ({
	url: `/fonts/${file}`,
	revision: fileRevision(`${FONT_DIR}/${file}`),
}))

const withSerwist = withSerwistInit({
	swSrc: 'worker/sw.ts',
	swDest: 'public/sw.js',
	register: false,
	reloadOnOnline: false,
	cacheOnNavigation: false,
	additionalPrecacheEntries: [
		{
			url: '/site.webmanifest',
			revision: fileRevision('public/site.webmanifest'),
		},
		{ url: '/icon-192.png', revision: fileRevision('public/icon-192.png') },
		...fontEntries,
		// Served by the app router from app/favicon.ico, not from public/.
		{ url: '/favicon.ico', revision: fileRevision('app/favicon.ico') },
		{
			url: '/offline',
			// One revision per deployment, so each deploy refreshes the page.
			revision: process.env.VERCEL_GIT_COMMIT_SHA ?? randomUUID(),
		},
	],
})

// I18N-01: points `next-intl` at the per-request language and messages.
const withNextIntl = createNextIntlPlugin('./i18n/request.ts')

// Development runs on Turbopack and never registers a worker (the provider
// clears one instead), so the webpack plugin is only applied to builds.
// PLAT-02: Sentry's build step names the release and, only when
// SENTRY_AUTH_TOKEN is set (the Vercel build), uploads the browser source maps
// and deletes them from the output, so none is ever served. Without a DSN the
// SDK it wires in initialises nothing (instrumentation-client.ts).
const sentryBuildOptions = {
	org: process.env.SENTRY_ORG,
	project: process.env.SENTRY_PROJECT,
	authToken: process.env.SENTRY_AUTH_TOKEN,
	silent: !process.env.CI,
	telemetry: false,
	widenClientFileUpload: true,
	sourcemaps: {
		disable: !process.env.SENTRY_AUTH_TOKEN,
		deleteSourcemapsAfterUpload: true,
	},
}

export default function config(phase: string): NextConfig {
	const config = withNextIntl(nextConfig)
	return withSentryConfig(
		phase === PHASE_DEVELOPMENT_SERVER ? config : withSerwist(config),
		sentryBuildOptions,
	)
}
