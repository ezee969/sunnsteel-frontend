import { ArrowLeft, ArrowRight, Loader2 } from 'lucide-react'
import { useTranslations } from 'next-intl'
import React, { useEffect, useRef } from 'react'

import { Button } from '@/components/ui/button'

interface WizardNavigationProps {
	/**
	 * Current active step (1-based index)
	 */
	currentStep: number
	/**
	 * Total number of steps
	 */
	totalSteps: number
	/**
	 * Handler for Previous button click
	 */
	onPrevious: () => void
	/**
	 * Handler for Next button click
	 */
	onNext: () => void
	/**
	 * Whether the Previous button is disabled
	 */
	isPreviousDisabled: boolean
	/**
	 * Whether the Next button is disabled
	 */
	isNextDisabled: boolean
	/**
	 * Whether a submission is in progress (shows spinner)
	 */
	isSubmitting?: boolean
	/**
	 * Optional custom label for the Next button.
	 * If not provided, defaults to 'Review' for the penultimate step and 'Next' for others.
	 */
	nextLabel?: string
}

/** Space left between a control brought out from under a bar and the bar. */
const FOCUS_CLEARANCE_PX = 16

/**
 * WCAG 2.4.11: the control that takes focus is never hidden under this bar or
 * under a pinned row above it (Edit routine's stepper). The pages give the
 * step's controls scroll margins, which place a control the browser scrolls
 * to; a control already inside the scroll area is not scrolled at all, even
 * when a bar covers it, so this moves the area by what it overlaps.
 */
function useFocusClearOf(bar: React.RefObject<HTMLDivElement | null>) {
	useEffect(() => {
		// Only focus that follows the keyboard: a click or a tap lands on
		// something already in view, and moving a select would close the
		// list it just opened (Chrome counts a clicked select as
		// focus-visible, so that cannot tell them apart).
		let byPointer = false
		const onPointerDown = () => {
			byPointer = true
		}
		const onKeyDown = () => {
			byPointer = false
		}
		const onFocusIn = (event: FocusEvent) => {
			if (byPointer) return
			const target = event.target
			if (!(target instanceof HTMLElement)) return
			// After the browser's own scroll to the control, if any.
			requestAnimationFrame(() => {
				const own = bar.current
				const scroller = own?.closest('main')
				if (!own || !scroller || !scroller.contains(target)) return
				if (own.contains(target)) return
				const box = target.getBoundingClientRect()
				const below = own.getBoundingClientRect()
				if (box.bottom > below.top && box.top < below.bottom) {
					scroller.scrollTop += box.bottom - below.top + FOCUS_CLEARANCE_PX
					return
				}
				for (const pin of scroller.querySelectorAll('.shell-pin')) {
					if (pin.contains(target)) continue
					const above = pin.getBoundingClientRect()
					if (box.top < above.bottom && box.bottom > above.top) {
						scroller.scrollTop -= above.bottom - box.top + FOCUS_CLEARANCE_PX
						return
					}
				}
			})
		}
		document.addEventListener('pointerdown', onPointerDown, true)
		document.addEventListener('keydown', onKeyDown, true)
		document.addEventListener('focusin', onFocusIn)
		return () => {
			document.removeEventListener('pointerdown', onPointerDown, true)
			document.removeEventListener('keydown', onKeyDown, true)
			document.removeEventListener('focusin', onFocusIn)
		}
	}, [bar])
}

/**
 * Shared sticky footer navigation for Routine wizard pages. Both buttons say
 * their word at every width (ui-pass lote 2): below `sm` they were arrows
 * alone. The control with focus is kept clear of it (`useFocusClearOf`).
 */
export function WizardNavigation({
	currentStep,
	totalSteps,
	onPrevious,
	onNext,
	isPreviousDisabled,
	isNextDisabled,
	isSubmitting = false,
	nextLabel,
}: WizardNavigationProps) {
	// Determine default label if not provided
	const t = useTranslations('routines.builder')
	const defaultLabel = currentStep === totalSteps - 1 ? t('review') : t('next')
	const label = nextLabel ?? defaultLabel

	// Should show next button? (Only if strictly less than total steps)
	// Because the final step (Review) usually has its own "Create/Update" button within the content
	const showNextButton = currentStep < totalSteps
	const barRef = useRef<HTMLDivElement>(null)
	useFocusClearOf(barRef)

	return (
		<div
			ref={barRef}
			className="sticky bottom-[calc(-1*var(--shell-gutter,0px))] z-20 mt-6 border-t border-rule bg-background"
		>
			<div className="flex items-center justify-between py-3 sm:px-6 lg:px-8">
				<Button
					variant="outline"
					onClick={onPrevious}
					disabled={isPreviousDisabled || isSubmitting}
					className="gap-2"
				>
					<ArrowLeft aria-hidden className="h-4 w-4" />
					{t('previous')}
				</Button>

				{showNextButton ? (
					<Button
						onClick={onNext}
						disabled={isNextDisabled || isSubmitting}
						className="gap-2"
						variant="default"
					>
						{isSubmitting ? (
							<>
								<Loader2 aria-hidden className="mr-2 h-4 w-4 animate-spin" />
								{t('saving')}
							</>
						) : (
							<>
								{label}
								<ArrowRight aria-hidden className="h-4 w-4" />
							</>
						)}
					</Button>
				) : null}
			</div>
		</div>
	)
}
