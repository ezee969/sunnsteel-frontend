'use client'

import { DEFAULT_WEEK_STARTS_ON, isWeekStartsOn } from '@sunsteel/contracts'
import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { useEffect, useRef, useState } from 'react'

import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { touchTarget } from '@/components/ui/touch-target'
import { useUpdateOnboarding } from '@/lib/api/hooks/useOnboarding'
import { useUser } from '@/lib/api/hooks/useUser'
import {
	ONBOARDING_VERSION,
	type OnboardingStep,
	type OnboardingStepId,
	pendingSteps,
} from '@/lib/onboarding/steps'
import {
	afterOnboardingPath,
	hasHandoff,
	loadHandoff,
	NO_HANDOFF,
	parseHandoff,
	saveHandoff,
	type SiteHandoff,
} from '@/lib/site/handoff'
import { cn } from '@/lib/utils'

import {
	DaysStep,
	EquipmentStep,
	GoalsStep,
	RankTitlesStep,
	RecommendationStep,
	TargetStep,
	UnitsStep,
} from './onboarding-steps'

/** The training days live on this device until the recommendation uses them. */
const DAYS_KEY = 'ss-onboarding-days'

function readDays(): number[] {
	try {
		const parsed = JSON.parse(window.localStorage.getItem(DAYS_KEY) ?? '[]')
		return Array.isArray(parsed)
			? parsed.filter(day => Number.isInteger(day) && day >= 0 && day <= 6)
			: []
	} catch {
		return []
	}
}

function writeDays(days: number[]) {
	try {
		window.localStorage.setItem(DAYS_KEY, JSON.stringify(days))
	} catch {
		// Blocked storage: the answer still holds for this visit.
	}
}

/**
 * ONBOARD-01: the steps this account has yet to see, one per screen, in
 * registry order. The list is fixed when the page opens, so answering a step
 * never reshuffles the ones after it. Every step is recorded as done when it
 * hands on, so leaving and coming back resumes at the next one; the last step
 * completes the version.
 */
export function OnboardingFlow() {
	const t = useTranslations('onboarding.page')
	const { user } = useUser()
	const update = useUpdateOnboarding()
	const [queue, setQueue] = useState<OnboardingStep[] | null>(null)
	const [index, setIndex] = useState(0)
	const [days, setDays] = useState<number[]>([])
	// SITE-01: a template or Pro chosen on the landing, from the address sign-up
	// came back to or from this device.
	const [handoff, setHandoff] = useState<SiteHandoff>(NO_HANDOFF)
	const offered = useRef(false)

	useEffect(() => {
		if (!user || queue) return
		setQueue(pendingSteps(user.onboarding))
		setDays(readDays())
		const fromAddress = parseHandoff(
			new URLSearchParams(window.location.search),
		)
		if (hasHandoff(fromAddress)) saveHandoff(fromAddress)
		setHandoff(hasHandoff(fromAddress) ? fromAddress : loadHandoff())
	}, [user, queue])
	const leave = afterOnboardingPath(handoff)

	// Every step was done on an earlier visit: the version is complete.
	useEffect(() => {
		const onboarding = user?.onboarding
		if (
			queue?.length === 0 &&
			onboarding &&
			onboarding.completedVersion < ONBOARDING_VERSION
		) {
			update.mutate({ completedVersion: ONBOARDING_VERSION })
		}
	}, [queue, user, update])

	// Opened directly: it must not open again by itself later.
	useEffect(() => {
		if (!user?.onboarding || user.onboarding.offeredAt || offered.current)
			return
		offered.current = true
		update.mutate({ offered: true })
	}, [user, update])

	// The title and the introduction wait for nothing, so the page draws them
	// in its own column from the first frame and only the step waits (ui-pass
	// lote 7): the loading block used to sit apart, at the left of the screen,
	// and the column moved when the step came (CLS 0.042 at 1440).
	if (!user || !queue) {
		return (
			<OnboardingColumn skip={<SkipPlaceholder label={t('skipForNow')} />}>
				<div
					aria-busy="true"
					role="status"
					aria-label={t('loading')}
					className="space-y-3"
				>
					<Skeleton className="h-10 max-w-sm" />
					<Skeleton className="h-40" />
				</div>
			</OnboardingColumn>
		)
	}

	const step = queue[index]
	// The last step of the run completes the version, whichever step it is.
	const done = (id: OnboardingStepId) => {
		update.mutate(
			index + 1 >= queue.length
				? { completedVersion: ONBOARDING_VERSION }
				: { stepsDone: [id] },
		)
		setIndex(current => current + 1)
	}
	const complete = () => update.mutate({ completedVersion: ONBOARDING_VERSION })
	const changeDays = (next: number[]) => {
		setDays(next)
		writeDays(next)
	}
	const weekStartsOn = isWeekStartsOn(user.weekStartsOn)
		? user.weekStartsOn
		: DEFAULT_WEEK_STARTS_ON
	// Exhaustive on purpose: a registry step without a screen fails the build.
	const renderStep = (id: OnboardingStepId) => {
		switch (id) {
			case 'units':
				return <UnitsStep key={id} profile={user} onDone={() => done(id)} />
			case 'goals':
				return <GoalsStep key={id} profile={user} onDone={() => done(id)} />
			case 'rank-titles':
				return (
					<RankTitlesStep key={id} profile={user} onDone={() => done(id)} />
				)
			case 'days':
				return (
					<DaysStep
						key={id}
						weekStartsOn={weekStartsOn}
						days={days}
						onChange={changeDays}
						onDone={() => done(id)}
					/>
				)
			case 'equipment':
				return <EquipmentStep key={id} profile={user} onDone={() => done(id)} />
			case 'target':
				return <TargetStep key={id} days={days} onDone={() => done(id)} />
			case 'recommendation':
				return (
					<RecommendationStep
						key={id}
						profile={user}
						days={days}
						handoff={handoff}
						onComplete={complete}
					/>
				)
			default: {
				const unhandled: never = id
				return unhandled
			}
		}
	}

	return (
		<OnboardingColumn
			skip={
				step ? (
					<Link
						href={leave}
						className={cn(
							'type-body-sm text-ink-2 underline-offset-4 hover:underline',
							touchTarget,
						)}
					>
						{t('skipForNow')}
					</Link>
				) : null
			}
			stepOf={
				step ? (
					<p className="type-body-sm text-ink-3" aria-live="polite">
						{t('stepOf', { current: index + 1, total: queue.length })}
					</p>
				) : null
			}
		>
			{!step ? (
				<section
					aria-labelledby="onboarding-done-heading"
					className="space-y-4"
				>
					<h2
						id="onboarding-done-heading"
						className="type-section text-foreground"
					>
						{t('doneTitle')}
					</h2>
					<p className="type-body max-w-[68ch] text-ink-2">{t('doneBody')}</p>
					<Button asChild>
						<Link href={leave}>
							{handoff.pro ? t('toPlans') : t('toDashboard')}
						</Link>
					</Button>
				</section>
			) : (
				renderStep(step.id)
			)}
		</OnboardingColumn>
	)
}

/** The page's column and masthead, the same while it loads and after. */
function OnboardingColumn({
	skip,
	stepOf = null,
	children,
}: {
	skip: React.ReactNode
	stepOf?: React.ReactNode
	children: React.ReactNode
}) {
	const t = useTranslations('onboarding.page')
	return (
		<div className="mx-auto flex max-w-3xl flex-col gap-8">
			<header className="space-y-3">
				<div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
					<h1 className="type-page corner-brackets inline-block text-foreground">
						{t('title')}
					</h1>
					{skip}
				</div>
				<p className="type-body max-w-[68ch] text-ink-2">{t('intro')}</p>
				{stepOf}
			</header>
			{children}
		</div>
	)
}

/** Holds «Skip for now»'s place while the steps load, so the title row keeps
 *  its height and wrap when the link arrives. */
function SkipPlaceholder({ label }: { label: string }) {
	return (
		<span aria-hidden className="type-body-sm invisible">
			{label}
		</span>
	)
}
