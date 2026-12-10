'use client'

import { Pause, Play } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import { cn } from '@/lib/utils'

/**
 * SITE-01 §12.2, §12.12, §33.7 and §33.15: a band's background footage. The
 * poster is always rendered (the hero's is the LCP element); the clip is
 * requested only after the page's `load`, when the browser is idle -- and,
 * for every band but the hero, once the band is within a screen of the
 * viewport -- never
 * under either reduced-motion source or `Save-Data`. Phones get the hero's
 * light cut and no closing clip at all. The scrim is baked into every file
 * (§33.4), so nothing is laid over it here.
 */
type Cut = { webm: string; mp4: string }
type Band = 'hero' | 'closing' | 'chalk'
const CUTS: Record<Band, { phone: Cut | null; desktop: Cut }> = {
	hero: {
		phone: {
			webm: '/site/video/hero-phone.webm',
			mp4: '/site/video/hero-phone.mp4',
		},
		desktop: {
			webm: '/site/video/hero-desktop.webm',
			mp4: '/site/video/hero-desktop.mp4',
		},
	},
	closing: {
		phone: null,
		desktop: {
			webm: '/site/video/closing-desktop.webm',
			mp4: '/site/video/closing-desktop.mp4',
		},
	},
	// §33.15: the interlude, computers only, like the closing band.
	chalk: {
		phone: null,
		desktop: {
			webm: '/site/video/interlude-chalk.webm',
			mp4: '/site/video/interlude-chalk.mp4',
		},
	},
}

const PHONE_QUERY = '(max-width: 767px)'
const REDUCE_QUERY = '(prefers-reduced-motion: reduce)'

/**
 * §33.7: a pause is remembered on the device, for every band's footage --
 * a visitor who stopped the hero finds the later bands stopped too. Only the
 * visitor's own choice is kept, never a browser that refused to autoplay;
 * blocked storage forgets it.
 */
const PAUSED_KEY = 'ss-site-video-paused'

function rememberedPause() {
	try {
		return window.localStorage.getItem(PAUSED_KEY) === '1'
	} catch {
		return false
	}
}

function rememberPause(paused: boolean) {
	try {
		if (paused) window.localStorage.setItem(PAUSED_KEY, '1')
		else window.localStorage.removeItem(PAUSED_KEY)
	} catch {
		// Blocked storage: the choice lasts for this page only.
	}
}

function prefersStill() {
	const reduce =
		window.matchMedia(REDUCE_QUERY).matches ||
		document.documentElement.dataset.motion === 'reduce'
	const saveData = (
		navigator as Navigator & { connection?: { saveData?: boolean } }
	).connection?.saveData
	return reduce || saveData === true
}

function whenIdle(run: () => void) {
	// Safari has no requestIdleCallback; a short timeout stands in for it.
	const later = () =>
		typeof window.requestIdleCallback === 'function'
			? window.requestIdleCallback(run, { timeout: 2000 })
			: setTimeout(run, 200)
	if (document.readyState === 'complete') later()
	else window.addEventListener('load', later, { once: true })
}

export function HeroVideo({
	pauseLabel,
	playLabel,
	cut = 'hero',
}: {
	pauseLabel: string
	playLabel: string
	cut?: Band
}) {
	const video = useRef<HTMLVideoElement>(null)
	const [enabled, setEnabled] = useState(false)
	const [shown, setShown] = useState(false)
	const [paused, setPaused] = useState(false)

	useEffect(() => {
		if (prefersStill()) return
		const phone = window.matchMedia(PHONE_QUERY).matches
		if (phone && !CUTS[cut].phone) return
		if (cut === 'hero') {
			whenIdle(() => setEnabled(true))
			return
		}
		const element = video.current
		if (!element) return
		const near = new IntersectionObserver(
			entries => {
				if (!entries.some(entry => entry.isIntersecting)) return
				near.disconnect()
				whenIdle(() => setEnabled(true))
			},
			{ rootMargin: '100% 0px' },
		)
		near.observe(element)
		return () => near.disconnect()
	}, [cut])

	useEffect(() => {
		const element = video.current
		if (!enabled || !element) return
		const sources = CUTS[cut]
		const chosen =
			window.matchMedia(PHONE_QUERY).matches && sources.phone
				? sources.phone
				: sources.desktop
		// With `preload="none"` a paused clip downloads nothing until played;
		// the poster stays in its place.
		element.src = element.canPlayType('video/webm; codecs="av01.0.05M.08"')
			? chosen.webm
			: chosen.mp4
		if (rememberedPause()) {
			setPaused(true)
			return
		}
		element.play().catch(() => setPaused(true))
		// Reduced motion asked for while the clip plays stops it (§33.9).
		const reduce = window.matchMedia(REDUCE_QUERY)
		const still = () => {
			if (!reduce.matches) return
			element.pause()
			setPaused(true)
		}
		reduce.addEventListener('change', still)
		return () => reduce.removeEventListener('change', still)
	}, [enabled, cut])

	const toggle = () => {
		const element = video.current
		if (!element) return
		if (element.paused) {
			void element.play()
			setPaused(false)
			rememberPause(false)
		} else {
			element.pause()
			setPaused(true)
			rememberPause(true)
		}
	}

	return (
		<>
			{/* Shorter than the poster under it, on purpose: Chrome counts a
			    video's first frame as a contentful paint, and a clip a hair
			    larger than its poster became the page's Largest Contentful
			    Paint seconds after the poster had painted (Lighthouse,
			    2026-11-24: 7.2s on a phone). Smaller, it never replaces it; the
			    strip it leaves is the poster's own darkest edge. The hero's
			    poster is itself a pixel shorter than the hero, so there it is
			    two (ui-pass lote 9). */}
			<video
				ref={video}
				aria-hidden="true"
				muted
				loop
				playsInline
				preload="none"
				onPlaying={() => setShown(true)}
				className={cn(
					'absolute inset-x-0 top-0 w-full object-cover opacity-0 transition-opacity duration-[600ms] ease-standard',
					cut === 'hero' ? 'h-[calc(100%-2px)]' : 'h-[calc(100%-1px)]',
					shown && 'opacity-100',
				)}
			/>
			{enabled ? (
				<button
					type="button"
					onClick={toggle}
					aria-label={paused ? playLabel : pauseLabel}
					className="site-video-control absolute z-10 grid size-11 place-items-center text-foreground"
				>
					<span className="grid size-8 place-items-center rounded-full border border-ink-2">
						{paused ? (
							<Play className="size-3" aria-hidden />
						) : (
							<Pause className="size-3" aria-hidden />
						)}
					</span>
				</button>
			) : null}
		</>
	)
}
