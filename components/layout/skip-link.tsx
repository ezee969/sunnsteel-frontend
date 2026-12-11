'use client'

import { useTranslations } from 'next-intl'

import { MAIN_CONTENT_ID } from '@/components/layout/main-content'
import { cn } from '@/lib/utils'

/**
 * WCAG 2.4.1 (ui-pass lote 11): the first stop of every page in the app's
 * shell and its public layout, out of sight until it has keyboard focus, as
 * the public site's own is (`.site-skip`, in the same words). Enter moves
 * focus to the page's `<main>`, past what the layout repeats on every page:
 * five stops on a phone in the shell and nineteen at 1440, four in the
 * public layout. It moves focus itself rather than follow the fragment, so
 * the address gains no `#` for `useScrollToHash`, `useHashForward` or Back
 * to act on, and `<main>` is focusable only for that move: the rest of the
 * time a click on the page's ground and a scroll container's own focus
 * behave as they did.
 */
export function SkipLink({ className }: { className?: string }) {
	const t = useTranslations('core.common')
	return (
		<a
			href={`#${MAIN_CONTENT_ID}`}
			onClick={event => {
				const main = document.getElementById(MAIN_CONTENT_ID)
				if (!main) return
				event.preventDefault()
				if (!main.hasAttribute('tabindex')) {
					main.setAttribute('tabindex', '-1')
					main.addEventListener(
						'blur',
						() => main.removeAttribute('tabindex'),
						{ once: true },
					)
				}
				main.focus()
			}}
			className={cn(
				'type-action fixed left-2 top-2 z-[100] inline-flex min-h-11 -translate-y-[200%] items-center rounded-sm border border-rule bg-background px-4 text-foreground outline-none',
				'focus-visible:translate-y-0 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
				className,
			)}
		>
			{t('skipToContent')}
		</a>
	)
}
