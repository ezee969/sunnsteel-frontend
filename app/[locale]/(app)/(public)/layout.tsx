import Link from 'next/link'
import { getTranslations } from 'next-intl/server'

import { SunnsteelLockup } from '@/components/brand/sunnsteel-lockup'
import { LegalLinks } from '@/components/layout/legal-links'
import { MAIN_CONTENT_ID } from '@/components/layout/main-content'
import { SkipLink } from '@/components/layout/skip-link'
import { ModeToggle } from '@/components/mode-toggle'
import { Button } from '@/components/ui/button'
import { touchTarget } from '@/components/ui/touch-target'
import type { Locale } from '@/i18n/config'
import { cn } from '@/lib/utils'
import { AppMessages } from '@/providers/app-messages'

export default async function PublicLayout({
	children,
	params,
}: {
	children: React.ReactNode
	params: Promise<{ locale: string }>
}) {
	const { locale } = await params
	const t = await getTranslations('core.publicLayout')
	// SITE-01: the root carries `core` only; the app's messages come here.
	return (
		<AppMessages locale={locale as Locale}>
			<div className="min-h-screen bg-background">
				{/* WCAG 2.4.1 (ui-pass lote 11): the first stop, before the header. */}
				<SkipLink />
				<header className="sticky top-0 z-30 border-b border-rule bg-background">
					{/* TD-35: at 320 this row needed 353px. Below `sm` the gaps and button
				    padding tighten and the theme toggle keeps its 44px target (a11y
				    review 12). The wordmark used to step down to 16px there; it is now
				    dropped entirely below `sm` and the brand mark stands alone, which
				    buys the row back ~40px rather than spending any. The link carries
				    the name in both states, so hiding the word costs no label. */}
					<div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-2 px-4 sm:gap-4 sm:px-6">
						<Link
							href="/"
							aria-label="Sunnsteel"
							className={cn('text-foreground', touchTarget)}
						>
							<SunnsteelLockup
								className="text-xl"
								markClassName="size-7 sm:size-6"
								wordmarkClassName="hidden sm:inline"
							/>
						</Link>
						<div className="flex items-center gap-1 sm:gap-2">
							<ModeToggle />
							<Button
								asChild
								variant="ghost"
								size="sm"
								className="px-2.5 sm:px-3"
							>
								<Link href="/login">{t('signIn')}</Link>
							</Button>
							<Button asChild size="sm" className="px-2.5 sm:px-3">
								<Link href="/signup">{t('join')}</Link>
							</Button>
						</div>
					</div>
				</header>
				<main
					id={MAIN_CONTENT_ID}
					className="mx-auto w-full max-w-6xl px-3 py-6 outline-none sm:px-6 sm:py-10"
				>
					{children}
				</main>
				<footer className="border-t border-rule">
					<LegalLinks className="mx-auto w-full max-w-6xl px-3 py-4 sm:px-6" />
				</footer>
			</div>
		</AppMessages>
	)
}
