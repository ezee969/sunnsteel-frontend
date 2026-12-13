import { useTranslations } from 'next-intl'

import { AppLink } from '@/components/layout/app-link'
import { touchTarget } from '@/components/ui/touch-target'
import { LEGAL_PATHS } from '@/lib/legal/legal-facts'
import { cn } from '@/lib/utils'
import { CONSUMER_REQUEST_PATHS } from '@/lib/utils/consumer-requests'

// §22.3: each link takes a 44px tap on a touch width; the rows sit 24px apart
// there so the areas of two rows never overlap (ui-pass lote 7).
const linkClass = cn(
	'underline underline-offset-4 hover:text-foreground',
	touchTarget,
)

/**
 * BILL-07: the terms, privacy and refund texts, and the botón de
 * arrepentimiento and the botón de baja, which Argentina's consumer law asks
 * an online seller to show where a visitor first lands. Spanish names the
 * buttons as the law does in both languages.
 *
 * ui-pass lote 16 (lógica 15): a link to one of the five legal pages never
 * prefetches, wherever it is: they are read rarely, and their prefetches were
 * 437 KB of every visit to Login and to sign-up.
 */
export function LegalLinks({ className }: { className?: string }) {
	const t = useTranslations('core.legalLinks')
	return (
		<nav
			aria-label={t('label')}
			className={cn(
				'flex flex-wrap gap-x-4 gap-y-6 type-body-sm text-ink-3 md:gap-y-1',
				className,
			)}
		>
			<AppLink href={LEGAL_PATHS.terms} prefetch={false} className={linkClass}>
				{t('terms')}
			</AppLink>
			<AppLink
				href={LEGAL_PATHS.privacy}
				prefetch={false}
				className={linkClass}
			>
				{t('privacy')}
			</AppLink>
			<AppLink
				href={LEGAL_PATHS.refunds}
				prefetch={false}
				className={linkClass}
			>
				{t('refunds')}
			</AppLink>
			<AppLink
				href={CONSUMER_REQUEST_PATHS.REVOCATION}
				prefetch={false}
				className={linkClass}
			>
				{t('revocation')}
			</AppLink>
			<AppLink
				href={CONSUMER_REQUEST_PATHS.CANCELLATION}
				prefetch={false}
				className={linkClass}
			>
				{t('cancellation')}
			</AppLink>
		</nav>
	)
}
