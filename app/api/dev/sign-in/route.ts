import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

import { NextResponse } from 'next/server'

/**
 * Development only: signs whatever browser opens it in as the local test
 * account (`e2e-sweep@sunnsteel.test`, CLAUDE.md "Local accounts are test
 * data"), so an agent can check a signed-in page in its own browser without
 * anyone typing a password. Open `/api/dev/sign-in` (optionally
 * `?next=/settings`) and it lands on that page signed in.
 *
 * It reads the credentials from the gitignored `.env.e2e.local`, signs in with
 * Supabase's password grant on the server, then answers a page that stores the
 * session where supabase-js keeps it and sets the `ss_session` marker, as the
 * login flow does. **Outside `next dev`, or for any host but localhost, it is a
 * 404**, and without the credentials file it says so: it can never sign
 * anybody in on a deployment.
 */
const CREDENTIALS_PATH = join(process.cwd(), '.env.e2e.local')
const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '[::1]'])

function credentials(): { email: string; password: string } | null {
	if (!existsSync(CREDENTIALS_PATH)) return null
	const values: Record<string, string> = {}
	for (const line of readFileSync(CREDENTIALS_PATH, 'utf8').split(/\r?\n/)) {
		const match = /^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/.exec(line)
		if (match) values[match[1]] = match[2]
	}
	return values.E2E_EMAIL && values.E2E_PASSWORD
		? { email: values.E2E_EMAIL, password: values.E2E_PASSWORD }
		: null
}

/** A same-site path only, so the redirect cannot leave the app. */
function nextPath(raw: string | null): string {
	return raw && raw.startsWith('/') && !raw.startsWith('//')
		? raw
		: '/dashboard'
}

export async function GET(request: Request) {
	const url = new URL(request.url)
	if (
		process.env.NODE_ENV !== 'development' ||
		!LOCAL_HOSTS.has(url.hostname)
	) {
		return new NextResponse('Not found', { status: 404 })
	}
	const account = credentials()
	const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
	const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
	if (!account || !supabaseUrl || !anonKey) {
		return new NextResponse(
			'No test account here: .env.e2e.local (E2E_EMAIL, E2E_PASSWORD) and the Supabase env are needed.',
			{ status: 503 },
		)
	}

	const response = await fetch(
		`${supabaseUrl.replace(/\/$/, '')}/auth/v1/token?grant_type=password`,
		{
			method: 'POST',
			headers: { apikey: anonKey, 'Content-Type': 'application/json' },
			body: JSON.stringify(account),
			cache: 'no-store',
		},
	)
	if (!response.ok) {
		return new NextResponse(
			`The test account could not sign in (${response.status}).`,
			{ status: 502 },
		)
	}
	const session = await response.json()
	// supabase-js's default storage key: `sb-<project ref>-auth-token`.
	const storageKey = `sb-${new URL(supabaseUrl).hostname.split('.')[0]}-auth-token`
	const target = nextPath(url.searchParams.get('next'))
	// JSON.stringify twice: once for the stored value, once for a safe JS
	// string literal; `<` is escaped so nothing can close the script tag.
	const script =
		`localStorage.setItem(${JSON.stringify(storageKey)}, ${JSON.stringify(
			JSON.stringify(session),
		)}); location.replace(${JSON.stringify(target)});`.replace(/</g, '\\u003c')

	const page = new NextResponse(
		`<!doctype html><meta charset="utf-8"><title>Signing in</title><script>${script}</script>`,
		{
			headers: {
				'Content-Type': 'text/html; charset=utf-8',
				'Cache-Control': 'no-store',
			},
		},
	)
	page.cookies.set({
		name: 'ss_session',
		value: '1',
		httpOnly: true,
		sameSite: 'lax',
		path: '/',
		maxAge: 7 * 24 * 60 * 60,
	})
	return page
}
