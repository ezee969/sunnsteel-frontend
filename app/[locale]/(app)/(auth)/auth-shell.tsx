'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

import { SunnsteelLockup } from '@/components/brand/sunnsteel-lockup'
import { LegalLinks } from '@/components/layout/legal-links'
import { ModeToggle } from '@/components/mode-toggle'
import { touchTarget } from '@/components/ui/touch-target'
import { useSupabaseAuth } from '@/providers/supabase-auth-provider'

/**
 * The signed-out shell.
 *
 * Final review 3 / TD-31: this was visually a separate product — a glowing
 * grid, amber blur blobs, a vignette, a gradient-clipped wordmark and a
 * split-screen panel holding an inspirational quote, with the actual task
 * underweighted beside it. It is rebuilt on the protected product's grammar:
 * the same ground, the same topbar (wordmark left, theme control right, one
 * rule below, §11.10), and the form as the page's single subject.
 *
 * The page-level fade-and-rise is gone (§9.2). The `mounted` gate is kept
 * exactly as it was: children and the theme control render only after mount.
 * The legal footer arrives with the page's form (ui-pass lote 7, the owner's
 * choice): drawn from the first frame, it sat at the foot of the screen and a
 * page taller than the screen pushed it away when it mounted (sign-up, CLS
 * 0.024). Login and Reset password first wait for the session check, so the
 * footer waits for it too, or a form taller than the screen (Login with a
 * notice) pushes it the same way.
 * The group's `layout.tsx` gives it the app's messages (SITE-01).
 */
export function AuthShell({ children }: { children: React.ReactNode }) {
	const [mounted, setMounted] = useState(false)
	const { isLoading } = useSupabaseAuth()

	useEffect(() => {
		setMounted(true)
	}, [])

	return (
		<div className="flex min-h-screen w-full flex-col bg-background text-foreground">
			<header className="flex h-14 shrink-0 items-center justify-between border-b border-rule px-4 md:h-16 md:px-8">
				{/* SITE-01: the name leads to the landing, a separate root (a full
				    page load), so nothing is prefetched. */}
				<Link
					href="/"
					prefetch={false}
					aria-label="Sunnsteel"
					className={touchTarget}
				>
					<SunnsteelLockup className="text-xl text-foreground" />
				</Link>
				{mounted ? (
					<ModeToggle />
				) : (
					<span className="size-11 md:size-10" aria-hidden />
				)}
			</header>
			<main className="flex-1">
				<div className="mx-auto w-full max-w-md px-4 py-10 sm:py-16">
					{mounted ? children : null}
				</div>
			</main>
			{mounted && !isLoading ? (
				<footer className="border-t border-rule px-4 py-4 md:px-8">
					<LegalLinks className="mx-auto max-w-md justify-center" />
				</footer>
			) : null}
		</div>
	)
}
