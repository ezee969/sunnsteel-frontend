'use client'

import Link from 'next/link'
import {
	type ComponentPropsWithoutRef,
	type ElementRef,
	forwardRef,
} from 'react'

/**
 * ui-pass lote 16 (lógica 16): Next's `Link`, unchanged, as a client module
 * of the app's own. Next merges the client manifests of every entry at the
 * `[locale]` level once route groups are stripped, and the last one wins, in
 * an order that changes from build to build: a client module that both roots
 * render from a server file there is mapped to one root's chunks on every
 * page. `next/link` was one (the site's entries, and the app's public layout,
 * `LegalLinks` and 404), so the landing downloaded the app's public layout,
 * Supabase and all, or the app's pages the landing's script. The app's server
 * files at that level render this; the site keeps `next/link`.
 * lib/site/site-roots.test.ts holds them apart.
 */
export const AppLink = forwardRef<
	ElementRef<typeof Link>,
	ComponentPropsWithoutRef<typeof Link>
>(function AppLink(props, ref) {
	return <Link ref={ref} {...props} />
})
