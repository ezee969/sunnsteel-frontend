import { SunnsteelLockup } from '@/components/brand/sunnsteel-lockup'
import { AppLink } from '@/components/layout/app-link'
import { LegalLinks } from '@/components/layout/legal-links'
import { MAIN_CONTENT_ID } from '@/components/layout/main-content'
import { PublicAccountLinks } from '@/components/layout/public-account-links'
import { SkipLink } from '@/components/layout/skip-link'
import { ModeToggle } from '@/components/mode-toggle'
import { touchTarget } from '@/components/ui/touch-target'
import type { Locale } from '@/i18n/config'
import { cn } from '@/lib/utils'
import { PUBLIC_AREAS } from '@/messages'
import { AppMessages } from '@/providers/app-messages'

export default async function PublicLayout({
	children,
	params,
}: {
	children: React.ReactNode
	params: Promise<{ locale: string }>
}) {
	const { locale } = await params
	// SITE-01: the root carries `core` only; the app's messages come here.
	return (
		<AppMessages locale={locale as Locale} areas={PUBLIC_AREAS}>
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
						{/* ui-pass lote 16 (lógica 14): `/` is the site's landing for a
						    visitor, another root, so a click is a full load and a
						    prefetch only downloads the landing (69 KB on every public
						    page); the entry layout's brand never prefetched either. */}
						<AppLink
							href="/"
							prefetch={false}
							aria-label="Sunnsteel"
							className={cn('text-foreground', touchTarget)}
						>
							<SunnsteelLockup
								className="text-xl"
								markClassName="size-7 sm:size-6"
								wordmarkClassName="hidden sm:inline"
							/>
						</AppLink>
						<div className="flex items-center gap-1 sm:gap-2">
							<ModeToggle />
							<PublicAccountLinks />
						</div>
					</div>
				</header>
				{/* ui-pass lote 15: main holds the first screen (the viewport less the
				    4rem header), so the footer starts below it on every public page
				    and does not jump when a page's content arrives (the shares moved
				    0.17 at 390, /baja 0.09). The members page held it on its own
				    since lote 6. The gutter is the header's: 16px below `sm` (§26.3). */}
				<main
					id={MAIN_CONTENT_ID}
					className="mx-auto min-h-[calc(100svh-4rem)] w-full max-w-6xl px-4 py-6 outline-none sm:px-6 sm:py-10"
				>
					{children}
				</main>
				<footer className="border-t border-rule">
					<LegalLinks className="mx-auto w-full max-w-6xl px-4 py-4 sm:px-6" />
				</footer>
			</div>
		</AppMessages>
	)
}
