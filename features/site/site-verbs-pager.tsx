'use client'

import { useTranslations } from 'next-intl'
import { useEffect, useState } from 'react'

import { prefersStill } from './site-motion'

export type VerbKey = 'plan' | 'train' | 'measure' | 'earn'

/**
 * SITE-01 §12.4: where the phones' swipe row stands -- one ruled segment per
 * verb, the slide in view thicker and in the accent -- and a tap on a segment
 * brings its slide in. Shown on phones only, and only once the page's
 * JavaScript runs (`site-js`): without it nothing could follow the row.
 */
export function SiteVerbsPager({
	rowId,
	verbs,
}: {
	rowId: string
	verbs: readonly VerbKey[]
}) {
	const t = useTranslations('site.verbs')
	const [current, setCurrent] = useState(0)

	// The slide crossing the row's centre line is the one in view, as the
	// templates' row decides its front card.
	useEffect(() => {
		const row = document.getElementById(rowId)
		if (!row) return
		const slides = Array.from(row.children)
		const centre = new IntersectionObserver(
			entries => {
				for (const entry of entries) {
					if (entry.isIntersecting) setCurrent(slides.indexOf(entry.target))
				}
			},
			{ root: row, rootMargin: '0px -50% 0px -50%' },
		)
		slides.forEach(slide => centre.observe(slide))
		return () => centre.disconnect()
	}, [rowId])

	const go = (index: number) => {
		const row = document.getElementById(rowId)
		const slide = row?.children[index]
		if (!row || !slide) return
		const padding = parseFloat(getComputedStyle(row).scrollPaddingInlineStart)
		row.scrollBy({
			left:
				slide.getBoundingClientRect().left -
				row.getBoundingClientRect().left -
				(Number.isNaN(padding) ? 0 : padding),
			behavior: prefersStill() ? 'auto' : 'smooth',
		})
	}

	return (
		<div role="group" aria-label={t('pager')} className="site-verbs-pager">
			{verbs.map((verb, index) => (
				<button
					key={verb}
					type="button"
					aria-controls={rowId}
					aria-current={index === current || undefined}
					onClick={() => go(index)}
				>
					<span className="sr-only">{t(`words.${verb}`)}</span>
				</button>
			))}
		</div>
	)
}
