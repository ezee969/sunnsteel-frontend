'use client'

import {
	PRO_PRICE,
	REVOCATION_WINDOW_DAYS,
	SUBSCRIPTION_TRIAL_DAYS,
} from '@sunsteel/contracts'
import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'
import { Suspense, useEffect } from 'react'

import HeroSection from '@/components/layout/HeroSection'
import { InlineError } from '@/components/layout/inline-error'
import { LoadingRows } from '@/components/layout/loading-rows'
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from '@/components/ui/accordion'
import { inlineLink } from '@/components/ui/inline-link'
import { PlanCheckout } from '@/features/billing/plan-checkout'
import { PlanComparisonTable } from '@/features/billing/plan-comparison-table'
import type { Locale } from '@/i18n/config'
import { dateFormatter } from '@/i18n/date-locale'
import { useBilling } from '@/lib/api/hooks/useBilling'
import { clearHandoff } from '@/lib/site/handoff'
import { checkoutOfferState, formatPlanPrice } from '@/lib/utils/checkout'
import { currentPlan } from '@/lib/utils/plans'
import { PRO_OUTCOMES } from '@/lib/utils/pro-offer'

const FAQ = ['cancel', 'trial', 'refund', 'charge', 'leaving'] as const

/**
 * BILL-02 (design system §29.4) and BILL-05 (§30.2): the account's plan, then
 * -- for an account that can buy Pro -- what Pro adds as outcomes, followed by
 * `PlanCheckout`'s price, trial and Subscribe, then the questions a buyer
 * asks, and the comparison in the order of the owner's Pro split below. The
 * account's plan is the server's answer.
 */
export default function PlansPage() {
	// SITE-01: the landing's "Try Pro" ends here; the intent has arrived.
	useEffect(() => clearHandoff('pro'), [])
	const t = useTranslations('billing.plans')
	const tOffer = useTranslations('billing.offer')
	const locale = useLocale() as Locale
	const billing = useBilling()
	const plan = billing.data ? currentPlan(billing.data) : null
	const offer = billing.data ? checkoutOfferState(billing.data) : null
	const canBuy = offer?.kind === 'buy' || offer?.kind === 'resume'
	const current = !plan
		? null
		: plan.kind === 'FREE'
			? t('currentFree')
			: plan.until
				? t('currentProUntil', {
						date: dateFormatter(locale, { dateStyle: 'long' }).format(
							new Date(plan.until),
						),
					})
				: t('currentPro')
	const price = formatPlanPrice(
		billing.data?.checkout.price ?? PRO_PRICE,
		locale,
	)

	const answer = (key: (typeof FAQ)[number]) => {
		switch (key) {
			case 'cancel':
				return t.rich('faq.cancel.a', {
					settings: chunks => (
						<Link href="/settings/account" className={inlineLink}>
							{chunks}
						</Link>
					),
					cancellation: chunks => (
						<Link href="/baja" prefetch={false} className={inlineLink}>
							{chunks}
						</Link>
					),
				})
			case 'trial':
				return t('faq.trial.a', { days: SUBSCRIPTION_TRIAL_DAYS })
			case 'refund':
				return t.rich('faq.refund.a', {
					days: REVOCATION_WINDOW_DAYS,
					revocation: chunks => (
						<Link
							href="/arrepentimiento"
							prefetch={false}
							className={inlineLink}
						>
							{chunks}
						</Link>
					),
					refunds: chunks => (
						<Link href="/reembolsos" prefetch={false} className={inlineLink}>
							{chunks}
						</Link>
					),
				})
			case 'charge':
				return t('faq.charge.a', { price })
			case 'leaving':
				return t('downgrade')
		}
	}

	return (
		<div className="page-column flex flex-col gap-6 [--page-measure:56rem] sm:gap-8">
			<HeroSection title={<>{t('title')}</>} subtitle={<>{t('subtitle')}</>} />
			<section aria-labelledby="plans-current" className="space-y-4">
				<h2 id="plans-current" className="sr-only">
					{t('title')}
				</h2>
				{billing.isPending ? (
					<LoadingRows rows={1} label={t('title')} />
				) : billing.isError ? (
					<InlineError
						title={t('loadFailed')}
						onRetry={() => void billing.refetch()}
						retrying={billing.isFetching}
					/>
				) : (
					<p className="type-panel text-foreground">{current}</p>
				)}
				{canBuy ? (
					<div className="space-y-3">
						<h3 className="type-section text-foreground">{t('offerTitle')}</h3>
						<p className="type-body max-w-[68ch] text-ink-2">
							{tOffer('lead')}
						</p>
						<ul className="divide-y divide-rule-faint border-y border-rule">
							{PRO_OUTCOMES.map(outcome => (
								<li key={outcome.key} className="space-y-0.5 py-3">
									<p className="type-panel text-foreground">
										{tOffer(`outcomes.${outcome.key}.title`)}
									</p>
									<p className="type-body-sm max-w-[68ch] text-ink-3">
										{tOffer(`outcomes.${outcome.key}.description`)}
									</p>
								</li>
							))}
						</ul>
					</div>
				) : null}
				{/* useSearchParams needs a boundary on a page built statically. */}
				<Suspense fallback={null}>
					<PlanCheckout />
				</Suspense>
			</section>

			{/* The rest waits for the plan: the offer and the checkout above it
			    arrive with the answer, and would push these down under the
			    reader (CLS; ui-pass lote 6). */}
			{billing.isPending ? null : (
				<>
					<section aria-labelledby="plans-faq" className="space-y-1">
						<h2
							id="plans-faq"
							className="type-section rule-row pb-2 text-foreground"
						>
							{t('faqTitle')}
						</h2>
						<Accordion type="multiple">
							{FAQ.map(key => (
								<AccordionItem
									key={key}
									value={key}
									className="border-rule-faint"
								>
									<AccordionTrigger>{t(`faq.${key}.q`)}</AccordionTrigger>
									<AccordionContent>
										<p className="type-body-sm max-w-[68ch] text-ink-2">
											{answer(key)}
										</p>
									</AccordionContent>
								</AccordionItem>
							))}
						</Accordion>
					</section>

					<section aria-labelledby="plans-compare" className="space-y-3">
						<h2
							id="plans-compare"
							className="type-section rule-row pb-2 text-foreground"
						>
							{t('tableCaption')}
						</h2>
						<PlanComparisonTable />
					</section>

					<section aria-labelledby="plans-always-free" className="space-y-2">
						<h2
							id="plans-always-free"
							className="type-section rule-row pb-2 text-foreground"
						>
							{t('alwaysFreeTitle')}
						</h2>
						<p className="type-body max-w-[68ch] text-ink-2">
							{t('alwaysFree')}
						</p>
					</section>
				</>
			)}
		</div>
	)
}
