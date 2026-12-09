'use client'

import { ArrowLeft, TriangleAlert, ZoomIn, ZoomOut } from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'
import { useEffect, useState } from 'react'

import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { touchTarget } from '@/components/ui/touch-target'
import { useDisplayPreference } from '@/hooks/use-display-preference'
import type { Locale } from '@/i18n/config'
import { cn } from '@/lib/utils'
import { formatDuration, formatTime } from '@/lib/utils/time-format.utils'
import type { SessionProgressData } from '@/lib/utils/workout-session.types'

interface SessionHeaderProps {
	routineName: string
	dayName: string
	startedAt: string
	progressData: SessionProgressData
	/** LIVE-22: every required set is done, so Finish becomes the one filled control. */
	canFinish: boolean
	isFinishing: boolean
	onFinishAttempt: () => void
	onNavigateBack: () => void
	/**
	 * ui-pass lote 1 (owner's choice, 2026-12-08): the server did not answer
	 * the re-read, so the screen shows what it last had (LIVE-30). The figures
	 * give way to the notice in the same box, so nothing below moves.
	 */
	refresh?: { failed: boolean; retrying: boolean; onRetry: () => void }
}

/**
 * The live workout's masthead: the title, the time, the one statement of how
 * far the workout has come and, from `md`, Finish (design system §27.5).
 */
export const SessionHeader = ({
	routineName,
	dayName,
	startedAt,
	progressData,
	canFinish,
	isFinishing,
	onFinishAttempt,
	onNavigateBack,
	refresh,
}: SessionHeaderProps) => {
	const t = useTranslations('workout.sessionHeader')
	const tCommon = useTranslations('core.common')
	const tActions = useTranslations('workout.sessionActionCard')
	const locale = useLocale() as Locale
	const { completedSets, totalSets, percentage } = progressData
	// LIVE-18: the gym is where larger controls are needed, so the switch is
	// here as well as in Settings. It is the same device choice, not a mode.
	const { largeControls, setControlSize } = useDisplayPreference()
	// LIVE-22: the elapsed time ticks on its own; it used to move only when
	// something else re-rendered the page, so it froze between rests.
	const [now, setNow] = useState(() => Date.now())
	useEffect(() => {
		const timer = setInterval(() => setNow(Date.now()), 1000)
		return () => clearInterval(timer)
	}, [])
	const duration = formatDuration(
		Math.max(0, Math.floor((now - new Date(startedAt).getTime()) / 1000)),
	)
	const setsDone = t('setsDone', { completed: completedSets, total: totalSets })
	const failed = refresh?.failed ?? false
	// Drawn over the figures it replaces, which stay in the layout invisible:
	// the box keeps their size whatever the width or language. Below lg it is
	// the figures' one line; at lg it stacks like the columns it covers, the
	// notice above and the retry below, so neither wraps in their narrow box.
	const refreshNotice = (layout: 'line' | 'stack') =>
		failed && refresh ? (
			<div
				className={cn(
					'absolute inset-0 flex',
					layout === 'line'
						? 'items-center gap-2'
						: 'flex-col items-end justify-center',
				)}
			>
				<p className="type-body-sm flex min-w-0 items-center gap-2 whitespace-nowrap text-foreground">
					<TriangleAlert
						className="size-4 shrink-0 text-warning-strong"
						aria-hidden
					/>
					<span>{t('refreshFailed')}</span>
				</p>
				<button
					type="button"
					onClick={refresh.onRetry}
					disabled={refresh.retrying}
					className={cn(
						touchTarget,
						'type-body-sm shrink-0 rounded-sm text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-60',
					)}
				>
					{tCommon('tryAgain')}
				</button>
			</div>
		) : null

	return (
		// The page inscription. This is the one double rule on the screen
		// (design system §11.2) — nothing else below it uses one. Opaque, not
		// translucent: nothing in v0.1 is glass.
		// v1.1 §26.3: pinned flush under the topbar and across <main>'s whole
		// width, so sets scrolled beneath it never show above or beside it.
		<div className="rule-heading shell-pin shell-bleed z-20 bg-background">
			<div className="ledger-page py-3">
				{/* Always present, so the notice is announced when its text
				    arrives; the visible line is drawn over the figures below. */}
				<span className="sr-only" role="status">
					{failed ? t('refreshFailed') : ''}
				</span>
				{/* ui-pass lote 1 (§27.5, §26.4): one row that wraps. Below `md` the
				    title shares its line with the larger-controls switch and the
				    figures take the next; between `md` and `lg`, where the shell
				    leaves 512px, the title takes its line alone and Finish and the
				    switch move down after the figures (beside them where they fit,
				    on their own line at 768), so the title keeps the
				    column's width instead of ~160px beside them; from `lg` the
				    figures are columns beside Finish, as before. */}
				<div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
					{/* Left side - Navigation and title */}
					<div className="flex min-w-0 flex-1 items-center gap-3 md:basis-full lg:basis-auto">
						<Button
							variant="ghost"
							size="sm"
							onClick={onNavigateBack}
							aria-label={t('back')}
							className="-ml-2 size-11 rounded-sm p-2 text-ink-2 hover:bg-muted hover:text-foreground md:size-9"
						>
							<ArrowLeft className="h-4 w-4" aria-hidden />
						</Button>
						<div className="min-w-0">
							{/* The one classical device the direction keeps: gold brackets,
							    one pair per screen, on the inscription. */}
							{/* LIVE-22 (§27.5): never clamped. A clamp truncated the title in
							    Spanish at 320; §11.11 says an inscription wraps. */}
							<h1 className="corner-brackets type-section text-foreground">
								{routineName}
							</h1>
							<p className="type-body-sm text-ink-2">{dayName}</p>
						</div>
					</div>

					{/* Right side - Status and stats. Labels above mono values, so the
					    figures are the scannable rank rather than their captions.
					    UX-27 (§34): ticking readouts beside Finish, so none of it
					    selects; the routine's name above still does. */}
					<div className="order-2 flex shrink-0 select-none items-center gap-4 md:order-3 lg:order-2 lg:gap-6">
						<div className="relative hidden lg:block">
							<div
								className={cn('flex items-center gap-6', failed && 'invisible')}
							>
								<div className="text-right">
									<p className="type-body-sm text-ink-3">{t('elapsed')}</p>
									{/* §5.4 (UX-24): the elapsed string changes length as it
									    ticks, so it renders in a reserved slot. */}
									<p className="type-data duration-slot text-right text-foreground">
										{duration}
									</p>
								</div>

								{/* §11.8 / §27.5: the screen's one statement of how far the
								    workout has come -- sets done of all, with the bar below. */}
								<div className="text-right">
									<p className="type-body-sm text-ink-3">{t('sets')}</p>
									<p className="type-data text-foreground">{setsDone}</p>
								</div>
							</div>
							{refreshNotice('stack')}
						</div>

						{/* §27.5: Finish sits in the masthead from `md`, outline until the
						    required sets are done, then the screen's one filled control. */}
						<Button
							type="button"
							variant={canFinish ? 'default' : 'outline'}
							onClick={onFinishAttempt}
							disabled={isFinishing}
							className="hidden md:inline-flex"
						>
							{isFinishing ? tActions('finishing') : tActions('finishSession')}
						</Button>

						<Button
							type="button"
							variant="ghost"
							size="icon"
							aria-pressed={largeControls}
							aria-label={t('largerControlsAria')}
							title={
								largeControls ? t('largerControlsOn') : t('largerControlsOff')
							}
							className={
								'size-11 md:size-10 ' +
								(largeControls ? 'border border-rule bg-muted' : '')
							}
							onClick={() =>
								setControlSize(largeControls ? 'standard' : 'large')
							}
						>
							{largeControls ? (
								<ZoomOut className="size-5" aria-hidden />
							) : (
								<ZoomIn className="size-5" aria-hidden />
							)}
						</Button>
					</div>

					{/* LIVE-22: below `lg` the figures are one line under the title
					    rather than a row of three captioned columns, so the pinned
					    masthead takes less of a phone's screen for the whole workout.
					    Up to `lg` too: at `md` the shell leaves 512px, and the columns
					    beside Finish and the larger-controls switch squeezed the title
					    to nothing. */}
					<div className="relative order-3 basis-full md:order-2 md:flex-1 md:basis-auto lg:hidden">
						<p
							className={cn(
								'type-body-sm flex flex-wrap gap-x-3 text-ink-3',
								failed && 'invisible',
							)}
						>
							<span>
								{t('elapsed')}{' '}
								<span className="type-data duration-slot text-foreground">
									{duration}
								</span>
							</span>
							<span>
								{t('sets')}{' '}
								<span className="type-data text-foreground">{setsDone}</span>
							</span>
							<span>
								{t('started')}{' '}
								<span className="type-data text-foreground">
									{formatTime(startedAt, locale)}
								</span>
							</span>
						</p>
						{refreshNotice('line')}
					</div>
				</div>

				{/* §27.5: a 2px bar under the figures -- ink while sets remain, the
				    completion mark once they are all done (§4.3 rule 2). The bar
				    keeps the primitive's progressbar role; its name is the line
				    above it. */}
				<Progress
					value={percentage}
					aria-label={t('progressAria', {
						completed: completedSets,
						total: totalSets,
					})}
					className={cn(
						'mt-3 h-0.5',
						percentage === 100 &&
							'[&_[data-slot=progress-indicator]]:bg-success-strong',
					)}
				/>
			</div>
		</div>
	)
}
