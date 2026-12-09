'use client'

import { ArrowLeft, Edit, Heart, MoreVertical } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useRef, useState } from 'react'

import { GlossaryLine } from '@/components/layout/glossary-line'
import { Button } from '@/components/ui/button'
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { SendInMessageDialog } from '@/features/messages/send-in-message'
import type { Routine } from '@/lib/api/types/routine.type'

interface RoutineHeaderProps {
	routine: Routine
	daysPerWeek: number
	onBack: () => void
	onEdit: () => void
	onToggleFavorite: () => void
	onToggleCompleted: () => void
	isToggling: boolean
}

/**
 * The routine detail page's masthead (§11.11), on the history detail page's
 * pattern: back control, the inscription with its one pair of corner brackets,
 * the schedule as a plain caption, then the routine's actions — all over the
 * page's one double rule. It was a stack under a `container`, with the schedule
 * in a boxed badge (TD-38).
 *
 * ui-pass lote 2: the favourite and the actions menu sit at the title row's
 * end, as on every routine card, and Edit is the one labelled action. Four
 * outline buttons used to wrap into two rows on a phone; Archive and Send in
 * a message, the two used least, are in the menu.
 */
export const RoutineHeader = ({
	routine,
	daysPerWeek,
	onBack,
	onEdit,
	onToggleFavorite,
	onToggleCompleted,
	isToggling,
}: RoutineHeaderProps) => {
	const t = useTranslations('routines.detail')
	const tCard = useTranslations('routines.card')
	const tSharing = useTranslations('routines.sharing')
	const [sending, setSending] = useState(false)
	const actionsRef = useRef<HTMLButtonElement>(null)
	// The dialog opens from a menu item that is gone once it closes, so focus
	// would fall to the page; it goes back to the menu's button instead.
	const onSendingChange = (open: boolean) => {
		setSending(open)
		if (!open) requestAnimationFrame(() => actionsRef.current?.focus())
	}
	return (
		<header className="rule-heading pb-4">
			{/* A grid, so the favourite and the menu share only the title's row:
			    the caption, the terms and the description below run to the
			    column's edge rather than beside two buttons. */}
			<div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-x-2">
				<Button
					variant="ghost"
					size="sm"
					onClick={onBack}
					aria-label={t('backToRoutines')}
					className="-ml-2 size-11 shrink-0 rounded-sm p-2 text-ink-2 hover:bg-muted hover:text-foreground md:size-9"
				>
					<ArrowLeft className="h-4 w-4" aria-hidden />
				</Button>
				<div className="min-w-0 pt-1.5 md:pt-0.5">
					{/* Wraps rather than truncating (§11.11). */}
					<h1 className="type-page corner-brackets inline-block text-foreground">
						{routine.name}
					</h1>
				</div>
				<div className="-mr-2 flex shrink-0 items-start">
					<Button
						type="button"
						variant="ghost"
						size="icon"
						className="size-11 text-ink-2 hover:text-foreground md:size-9"
						aria-label={routine.isFavorite ? t('unfavorite') : t('favorite')}
						aria-pressed={routine.isFavorite}
						onClick={onToggleFavorite}
						disabled={isToggling}
					>
						<Heart
							aria-hidden
							className={routine.isFavorite ? 'text-foreground' : undefined}
							fill={routine.isFavorite ? 'currentColor' : 'none'}
						/>
					</Button>
					<DropdownMenu>
						<DropdownMenuTrigger asChild>
							<Button
								ref={actionsRef}
								type="button"
								variant="ghost"
								size="icon"
								aria-label={tCard('routineActions')}
								className="size-11 text-ink-2 hover:text-foreground md:size-9"
							>
								<MoreVertical aria-hidden />
							</Button>
						</DropdownMenuTrigger>
						<DropdownMenuContent align="end">
							<DropdownMenuItem
								onSelect={onToggleCompleted}
								disabled={isToggling}
							>
								{routine.isCompleted ? t('markIncomplete') : t('markComplete')}
							</DropdownMenuItem>
							{/* MSG-07: a hidden routine cannot be sent; the server refuses it. */}
							{routine.isHiddenByModeration ? null : (
								<DropdownMenuItem onSelect={() => setSending(true)}>
									{tSharing('sendInMessage')}
								</DropdownMenuItem>
							)}
						</DropdownMenuContent>
					</DropdownMenu>
				</div>
				<div className="col-span-2 col-start-2 min-w-0">
					<p className="type-body-sm mt-1 text-ink-3">
						{routine.scheduleMode === 'ROTATION'
							? t('rotationDays', { days: daysPerWeek })
							: t('daysPerWeek', { days: daysPerWeek })}
					</p>
					<GlossaryLine
						className="mt-1"
						terms={
							routine.scheduleMode === 'ROTATION'
								? ['rotation', 'trainingBlock', 'deload']
								: ['trainingBlock', 'deload']
						}
					/>
					{routine.description && (
						<p className="mt-2 max-w-[68ch] text-sm text-ink-2 sm:text-base">
							{routine.description}
						</p>
					)}
				</div>
			</div>

			{/* Edit, the one labelled action. The row of four used to wrap (TD-35). */}
			<div className="mt-4">
				<Button variant="outline" size="sm" onClick={onEdit}>
					<Edit aria-hidden className="h-4 w-4 mr-2" />
					{t('edit')}
				</Button>
			</div>
			{routine.isHiddenByModeration ? null : (
				<SendInMessageDialog
					open={sending}
					onOpenChange={onSendingChange}
					attach={{ kind: 'ROUTINE', id: routine.id }}
					name={routine.name}
					note={tSharing('sendInMessageNote')}
				/>
			)}
		</header>
	)
}
