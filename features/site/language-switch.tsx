'use client'

import { useLocale } from 'next-intl'

import { touchTarget } from '@/components/ui/touch-target'
import { type Locale, LOCALES } from '@/i18n/config'
import { writeLocaleCookie } from '@/i18n/locale-cookie'
import { cn } from '@/lib/utils'

/**
 * SITE-01 §12.1: EN · ES. Each language is its own static build, so choosing
 * one writes the cookie the middleware reads and reloads the same page. The
 * current language is underlined and `aria-current`, never told by colour.
 */
export function LanguageSwitch({
	label,
	names,
}: {
	label: string
	names: Record<Locale, string>
}) {
	const current = useLocale()
	return (
		// On a phone each language takes a 44px tap (§22.3), so EN, the dot and
		// ES stand further apart there: their centres 45px, not 29 (lote 9).
		<ul aria-label={label} className="flex items-center gap-1.5 max-md:gap-3.5">
			{LOCALES.map((locale, index) => (
				<li key={locale} className="flex items-center gap-1.5 max-md:gap-3.5">
					{index > 0 ? (
						<span aria-hidden="true" className="text-ink-3">
							·
						</span>
					) : null}
					<button
						type="button"
						lang={locale}
						aria-current={locale === current ? 'true' : undefined}
						onClick={() => {
							if (locale === current) return
							writeLocaleCookie(locale)
							window.location.reload()
						}}
						className={cn(
							'type-label text-ink-3 hover:text-foreground',
							touchTarget,
							locale === current &&
								'text-foreground underline underline-offset-[5px]',
						)}
					>
						{/* The name starts with what the button shows ("EN English"),
						    so a voice command naming the label reaches it (WCAG 2.5.3;
						    an `aria-label` of the language alone did not). */}
						{locale.toUpperCase()}
						<span className="sr-only"> {names[locale]}</span>
					</button>
				</li>
			))}
		</ul>
	)
}
