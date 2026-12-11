'use client'

import { useLayoutEffect, useState } from 'react'

/** Read by `.shell-main`'s `scroll-padding-top` (app/styles/shared.css). */
export const PIN_CLEARANCE_VARIABLE = '--shell-pin-clearance'

/**
 * WCAG 2.4.11, technique C43 (ui-pass lote 11): while a page's row is pinned
 * at the top of `<main>` (`.shell-pin`), `<main>` keeps that much room
 * (`scroll-padding-top`) whenever something is scrolled into view -- a
 * control the keyboard reaches going back up, a field code focuses, a
 * `#section` link -- so it lands below the row instead of under it.
 *
 * The room is the row's own height, measured, so it follows the row at every
 * width, in either language and when its font arrives; it is 0 while the row
 * is not sticky (Exercises' search, static from `lg`). One pinned row per
 * page: the variable is the page's, set on `<main>` and removed with the row.
 *
 * Returns the row's ref. It is a callback, not a ref object, because a page
 * can mount its row after a loading state: the measuring starts when the row
 * itself does.
 */
export function usePinClearance<T extends HTMLElement>(enabled = true) {
	const [row, setRow] = useState<T | null>(null)
	useLayoutEffect(() => {
		const main = row?.closest<HTMLElement>('.shell-main')
		if (!enabled || !row || !main) return
		const measure = () => {
			const pinned = getComputedStyle(row).position === 'sticky'
			const height = pinned ? Math.ceil(row.getBoundingClientRect().height) : 0
			main.style.setProperty(PIN_CLEARANCE_VARIABLE, `${height}px`)
		}
		measure()
		// The row's size, and the width that decides whether it is pinned.
		const observer = new ResizeObserver(measure)
		observer.observe(row)
		window.addEventListener('resize', measure)
		return () => {
			observer.disconnect()
			window.removeEventListener('resize', measure)
			main.style.removeProperty(PIN_CLEARANCE_VARIABLE)
		}
	}, [row, enabled])
	return setRow
}
