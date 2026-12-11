import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import type { ReactNode } from 'react'

import { touchTarget } from '@/components/ui/touch-target'
import { cn } from '@/lib/utils'

type BackLinkProps = {
	href: string
	/** Where it goes, in the words of that page: "Exercises", "All messages". */
	children: ReactNode
	className?: string
}

/**
 * Design system §11.10 (ui-pass lote 11): the way back up from a page to the
 * page it hangs from, as a line of text -- an arrow and that page's name,
 * `type-body-sm` in `ink-2`, underlined on hover, with the 44px area on a
 * phone (§22.3). Five pages had their own copy, in `ink-2` or `ink-3`, two of
 * them without the area. A way back that is a control of a header (an icon,
 * a button in a toolbar) stays one.
 *
 * It sets its own width (`w-fit`), not its alignment: in a column it sits at
 * the start by itself, and in a row it follows the row, centred beside the
 * star on an exercise.
 */
export function BackLink({ href, children, className }: BackLinkProps) {
	return (
		<Link
			href={href}
			className={cn(
				'type-body-sm inline-flex w-fit items-center gap-1 text-ink-2 underline-offset-4 transition-colors duration-[var(--motion-fast)] ease-standard hover:text-foreground hover:underline',
				touchTarget,
				className,
			)}
		>
			<ArrowLeft className="size-4" aria-hidden />
			{children}
		</Link>
	)
}
