'use client'

import { useEffect, useLayoutEffect } from 'react'

/**
 * SITE-01 §33.9: the landing's motion runtime, one island for the whole
 * page. It switches the motion on (`site-js` on <html> once JavaScript runs,
 * `site-anim` only when neither reduced-motion source asks for stillness),
 * so the HTML the server sends is always the final state; then it watches
 * the page -- never a scroll listener -- and marks what CSS animates:
 *
 * - `data-reveal`: an entrance, once per visit (`data-in`).
 * - `data-play-when`: a script, replayed each time it comes back into view
 *   (`data-play` while at least that share of it is visible), on the layout
 *   `data-play-media` names; a countdown inside it (`data-count-from`) runs
 *   from its sequence step's `--seq`. With `data-loop` (ms) it plays again
 *   every that long while it stays in view, so the examples keep running.
 * - `data-count-up`: a figure counts up to itself once it is in view.
 * - `data-tilt`: a mock-up leans toward a fine pointer (§33.14).
 * - `[data-region="night"]`: the top bar takes the Night tokens while it lies
 *   over one, and the page's ground once it leaves (§33.6).
 * - `.site-heading` words are numbered by line as the heading arrives, so
 *   each line rises in turn.
 * - `site-laid-out` on <html>: every section at its real height when the
 *   visit starts at one of them or jumps past them (public-site.css).
 */
export function prefersStill(): boolean {
	return (
		window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
		document.documentElement.dataset.motion === 'reduce'
	)
}

/**
 * Runs as the page is parsed, before the sections: an address that names a
 * place (any but `#content`, the hero's, where Skip to content lands), a
 * reload and a return through the history all start the visit below the
 * top, so every section is laid out at its real height (`site-laid-out`).
 * Any other visit is laid out the same at its first move longer than the
 * screen (a link to a passage, find in page, a drag of the scrollbar): it
 * passes sections the browser never measured, which would grow under the
 * visitor on the way back up. It counts from 0, where such a visit starts:
 * reading `scrollY` here forced a layout in the middle of parsing (lote 9).
 */
export const SECTION_LAYOUT_SCRIPT =
	"(function(){var r=document.documentElement,h=location.hash,n=performance.getEntriesByType&&performance.getEntriesByType('navigation')[0],y=0;" +
	"function l(){r.classList.add('site-laid-out');removeEventListener('scroll',j)}" +
	'function j(){var m=scrollY-y;y=scrollY;if(m>innerHeight)l()}' +
	"if((h.length>1&&h!=='#content')||(n&&(n.type==='reload'||n.type==='back_forward')))l();else addEventListener('scroll',j,{passive:true})})()"

/** Whether an address's fragment names a place inside a landing section. */
function namesSection(hash: string) {
	const place = hash.length > 1 ? document.getElementById(hash.slice(1)) : null
	return Boolean(place?.closest('.site-landing > :not(.site-night)'))
}

/** The line each word of a heading sits on: reads layout, writes nothing. */
function measureLines(heading: HTMLElement) {
	const words = [...heading.querySelectorAll<HTMLElement>('.site-w')]
	let line = -1
	let top = Number.NEGATIVE_INFINITY
	const lines = words.map(word => {
		const offset = word.offsetTop
		if (offset > top + 2) {
			line += 1
			top = offset
		}
		return line
	})
	return { heading, words, lines, count: line + 1 }
}

/** Numbers each word by its line, so each line rises in turn. */
function numberLines({
	heading,
	words,
	lines,
	count,
}: ReturnType<typeof measureLines>) {
	words.forEach((word, index) =>
		word.style.setProperty('--line', String(lines[index])),
	)
	heading.style.setProperty('--lines', String(count))
}

/** Counts a clock (`m:ss`) down, as the rest bar does, over a script. */
function runCountdown(element: HTMLElement) {
	const from = Number(element.dataset.countFrom ?? 0)
	const to = Number(element.dataset.countTo ?? 0)
	const duration = Number(element.dataset.countMs ?? 1000)
	// A step of a sequence starts at its --seq, in seconds.
	const seq = parseFloat(getComputedStyle(element).getPropertyValue('--seq'))
	const delay =
		Number(element.dataset.countDelay ?? 0) +
		(Number.isNaN(seq) ? 0 : seq * 1000)
	const clock = (seconds: number) =>
		`${Math.floor(seconds / 60)}:${String(Math.round(seconds % 60)).padStart(2, '0')}`
	element.textContent = clock(from)
	let frame = 0
	const timer = window.setTimeout(() => {
		const start = performance.now()
		const tick = (now: number) => {
			const progress = Math.min(1, (now - start) / duration)
			element.textContent = clock(from + (to - from) * progress)
			if (progress < 1) frame = requestAnimationFrame(tick)
		}
		frame = requestAnimationFrame(tick)
	}, delay)
	return () => {
		window.clearTimeout(timer)
		cancelAnimationFrame(frame)
		element.textContent = clock(to)
	}
}

export function SiteMotion() {
	// An arrival from another site page at a section of this one (the
	// footer's Questions), and a link on this one to a section (the menu's
	// How to install): Next scrolls there without the browser's `:target`,
	// after this has run, so the sections above it are laid out first. A
	// move longer than the screen lays them out too, as in
	// SECTION_LAYOUT_SCRIPT, which a visit that began on another site page
	// never ran (a return through the history to far down the page).
	useLayoutEffect(() => {
		const layOut = () => document.documentElement.classList.add('site-laid-out')
		if (namesSection(window.location.hash)) layOut()
		let last = window.scrollY
		const jump = () => {
			const moved = window.scrollY - last
			last = window.scrollY
			if (moved > window.innerHeight) layOut()
		}
		const follow = (event: MouseEvent) => {
			const link =
				event.target instanceof Element ? event.target.closest('a[href]') : null
			if (
				link instanceof HTMLAnchorElement &&
				link.pathname === window.location.pathname &&
				namesSection(link.hash)
			)
				layOut()
		}
		document.addEventListener('click', follow, true)
		window.addEventListener('scroll', jump, { passive: true })
		return () => {
			document.removeEventListener('click', follow, true)
			window.removeEventListener('scroll', jump)
		}
	}, [])

	useEffect(() => {
		const root = document.documentElement
		root.classList.add('site-js')
		const still = prefersStill()
		if (!still) root.classList.add('site-anim')
		const cleanups: Array<() => void> = []

		// The top bar over Night regions (§33.6), with or without motion.
		const bar = document.querySelector<HTMLElement>('.site-bar')
		const nights = document.querySelectorAll('[data-region="night"]')
		if (bar && nights.length > 0) {
			const over = new Set<Element>()
			const strip = new IntersectionObserver(
				entries => {
					for (const entry of entries) {
						if (entry.isIntersecting) over.add(entry.target)
						else over.delete(entry.target)
					}
					const night = over.size > 0
					bar.classList.toggle('dark', night)
					bar.toggleAttribute('data-solid', !night)
				},
				{
					rootMargin: `0px 0px -${Math.max(0, window.innerHeight - 84)}px 0px`,
				},
			)
			nights.forEach(region => strip.observe(region))
			// A sentinel at the page's top tells "scrolled" from "at the top".
			const sentinel = document.createElement('div')
			sentinel.setAttribute('aria-hidden', 'true')
			sentinel.style.cssText =
				'position:absolute;top:0;left:0;width:1px;height:8px;pointer-events:none'
			document.body.prepend(sentinel)
			const top = new IntersectionObserver(([entry]) =>
				bar.toggleAttribute('data-scrolled', !entry.isIntersecting),
			)
			top.observe(sentinel)
			// The bar's Start free repeats the hero's one action, so it shows
			// only once that has scrolled away (the owner, 2026-11-22).
			const heroAction = document.querySelector('[data-hero-cta]')
			const action = heroAction
				? new IntersectionObserver(([entry]) =>
						bar.toggleAttribute('data-cta', !entry.isIntersecting),
					)
				: null
			if (heroAction) action?.observe(heroAction)
			else bar.setAttribute('data-cta', '')
			cleanups.push(() => {
				strip.disconnect()
				top.disconnect()
				action?.disconnect()
				sentinel.remove()
			})
		}

		if (still) {
			return () => {
				cleanups.forEach(cleanup => cleanup())
				root.classList.remove('site-js', 'site-anim')
			}
		}

		const reveal = new IntersectionObserver(
			entries => {
				const arriving = entries
					.filter(entry => entry.isIntersecting)
					.map(entry => entry.target as HTMLElement)
				// A heading's lines are numbered as it arrives, not at load: the
				// sections far from the screen are not laid out until they near it
				// (ui-pass lote 9), and reading every heading at load laid out the
				// whole page. Every read first, then the writes.
				arriving
					.filter(element => element.classList.contains('site-heading'))
					.map(measureLines)
					.forEach(numberLines)
				for (const element of arriving) {
					element.setAttribute('data-in', '')
					reveal.unobserve(element)
				}
			},
			{ threshold: 0.2 },
		)
		document
			.querySelectorAll('[data-reveal]')
			.forEach(element => reveal.observe(element))
		cleanups.push(() => reveal.disconnect())

		const countdowns = new Map<Element, () => void>()
		const loops = new Map<Element, number>()
		const start = (element: HTMLElement) => {
			element.setAttribute('data-play', '')
			element
				.querySelectorAll<HTMLElement>('[data-count-from]')
				.forEach(clock => {
					countdowns.get(clock)?.()
					countdowns.set(clock, runCountdown(clock))
				})
			const every = Number(element.dataset.loop ?? 0)
			if (every > 0) {
				loops.set(
					element,
					window.setTimeout(() => {
						// Back to the first frame, then the script again.
						element.removeAttribute('data-play')
						void element.offsetWidth
						start(element)
					}, every),
				)
			}
		}
		const stop = (element: HTMLElement) => {
			element.removeAttribute('data-play')
			window.clearTimeout(loops.get(element))
			loops.delete(element)
		}
		const plays = document.querySelectorAll<HTMLElement>('[data-play-when]')
		const play = new IntersectionObserver(
			entries => {
				for (const entry of entries) {
					const element = entry.target as HTMLElement
					// An element taller than the viewport can never be half in view:
					// it plays once it fills most of the screen instead.
					const viewport = entry.rootBounds?.height ?? window.innerHeight
					const share = Math.min(
						Number(element.dataset.playWhen ?? 0.5),
						(viewport * 0.8) / entry.boundingClientRect.height,
					)
					if (entry.intersectionRatio >= share - 0.01) {
						if (element.hasAttribute('data-play')) continue
						start(element)
					} else if (!entry.isIntersecting) {
						// Fully out of view: the script replays on re-entry.
						stop(element)
					}
				}
			},
			{ threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5] },
		)
		plays.forEach(element => {
			// `data-play-media` limits a script to the layout it belongs to: the
			// tools grid plays as one sequence on desktop, card by card on phones.
			const media = element.dataset.playMedia
			if (media && !window.matchMedia(media).matches) return
			play.observe(element)
		})
		cleanups.push(() => {
			play.disconnect()
			countdowns.forEach(halt => halt())
			loops.forEach(timer => window.clearTimeout(timer))
		})

		// Figures count up to themselves once, as they come into view.
		const frames = new Map<Element, number>()
		const count = new IntersectionObserver(
			entries => {
				for (const entry of entries) {
					if (!entry.isIntersecting) continue
					count.unobserve(entry.target)
					const element = entry.target as HTMLElement
					const final = element.textContent ?? ''
					const to = Number(element.dataset.countUp)
					const suffix = element.dataset.countSuffix ?? ''
					const format = new Intl.NumberFormat(root.lang || 'en')
					const began = performance.now()
					const tick = (now: number) => {
						const progress = Math.min(1, (now - began) / 1400)
						const eased = 1 - (1 - progress) ** 3
						element.textContent =
							progress < 1
								? `${format.format(Math.round(to * eased))}${suffix}`
								: final
						if (progress < 1) frames.set(element, requestAnimationFrame(tick))
					}
					frames.set(element, requestAnimationFrame(tick))
				}
			},
			{ threshold: 0.6 },
		)
		document
			.querySelectorAll('[data-count-up]')
			.forEach(element => count.observe(element))
		cleanups.push(() => {
			count.disconnect()
			frames.forEach(frame => cancelAnimationFrame(frame))
		})

		// A fine pointer tilts a mock-up toward it, at most 6 degrees.
		if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
			const tilts = document.querySelectorAll<HTMLElement>('[data-tilt]')
			const lean = (event: PointerEvent) => {
				const element = event.currentTarget as HTMLElement
				const box = element.getBoundingClientRect()
				const x = (event.clientX - box.left) / box.width - 0.5
				const y = (event.clientY - box.top) / box.height - 0.5
				element.style.setProperty('--tilt-x', `${(x * 12).toFixed(2)}deg`)
				element.style.setProperty('--tilt-y', `${(-y * 12).toFixed(2)}deg`)
			}
			const settle = (event: PointerEvent) => {
				const element = event.currentTarget as HTMLElement
				element.style.removeProperty('--tilt-x')
				element.style.removeProperty('--tilt-y')
			}
			tilts.forEach(element => {
				element.addEventListener('pointermove', lean)
				element.addEventListener('pointerleave', settle)
			})
			cleanups.push(() =>
				tilts.forEach(element => {
					element.removeEventListener('pointermove', lean)
					element.removeEventListener('pointerleave', settle)
				}),
			)
		}

		return () => {
			cleanups.forEach(cleanup => cleanup())
			root.classList.remove('site-js', 'site-anim')
		}
	}, [])

	return null
}
