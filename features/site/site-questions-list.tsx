'use client'

import { type CSSProperties, type ReactNode, useEffect, useState } from 'react'

import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from '@/components/ui/accordion'

/**
 * SITE-01 §12.11: the questions as the app's ruled accordion, several open at
 * once. An anchor that names a question (`/#install`, `/#free`) opens it when
 * the page loads on it, the address changes to it, or a link on this page
 * that names it is followed (ui-pass lote 10): Next's links change the
 * address without `hashchange`, so the menu's, the Product panel's, the
 * closing section's and the footer's "How to install" reached the question
 * and left it closed. Next still brings it into view.
 */
export function SiteQuestionsList({
	items,
}: {
	items: { id: string; question: string; answer: ReactNode }[]
}) {
	const [open, setOpen] = useState<string[]>([])

	useEffect(() => {
		const named = (id: string) => items.some(item => item.id === id)
		const openItem = (id: string) =>
			setOpen(current => (current.includes(id) ? current : [...current, id]))
		const follow = () => {
			const id = window.location.hash.slice(1)
			if (!named(id)) return
			openItem(id)
			document.getElementById(id)?.scrollIntoView({ block: 'start' })
		}
		const followLink = (event: MouseEvent) => {
			// A click that opens another tab or window leaves this page alone.
			if (
				event.button !== 0 ||
				event.metaKey ||
				event.ctrlKey ||
				event.shiftKey ||
				event.altKey
			)
				return
			const link = (event.target as Element | null)?.closest?.('a[href*="#"]')
			if (!(link instanceof HTMLAnchorElement)) return
			if (link.target && link.target !== '_self') return
			if (
				link.origin !== window.location.origin ||
				link.pathname !== window.location.pathname
			)
				return
			const id = link.hash.slice(1)
			if (named(id)) openItem(id)
		}
		follow()
		window.addEventListener('hashchange', follow)
		document.addEventListener('click', followLink)
		return () => {
			window.removeEventListener('hashchange', follow)
			document.removeEventListener('click', followLink)
		}
	}, [items])

	return (
		<Accordion
			type="multiple"
			value={open}
			onValueChange={setOpen}
			className="site-questions-list"
			data-reveal="stagger"
		>
			{items.map((item, index) => (
				<AccordionItem
					key={item.id}
					id={item.id}
					value={item.id}
					className="border-rule-faint"
					style={{ '--i': index } as CSSProperties}
				>
					<AccordionTrigger className="min-h-11">
						{item.question}
					</AccordionTrigger>
					<AccordionContent>
						<p className="type-body max-w-[64ch] text-ink-2">{item.answer}</p>
					</AccordionContent>
				</AccordionItem>
			))}
		</Accordion>
	)
}
