'use client'

import type { NotificationCategory } from '@sunsteel/contracts'
import { SlidersHorizontal } from 'lucide-react'
import { useTranslations } from 'next-intl'

import { Explanation } from '@/components/layout/explanation'
import { InlineError } from '@/components/layout/inline-error'
import { LoadingRows } from '@/components/layout/loading-rows'
import { Button } from '@/components/ui/button'
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
	useNotificationPreferences,
	useUpdateNotificationPreferences,
} from '@/lib/api/hooks/useNotificationPreferences'
import {
	CATEGORY_DESCRIPTION_KEYS,
	CATEGORY_LABEL_KEYS,
	describeQuietHours,
	describeReminder,
	describeTimeZone,
	formatMinuteOfDay,
	parseMinuteOfDay,
	PREFERENCES_NOTICE_KEYS,
	preferencesNotice,
} from '@/lib/utils/notification-preferences'

const DEFAULT_QUIET_START = 22 * 60
const DEFAULT_QUIET_END = 7 * 60
const TRAINING_CATEGORIES = [
	'REST_ALERT',
	'TRAINING_REMINDER',
	'STREAK_AT_RISK',
] as const satisfies readonly NotificationCategory[]
const PARTNER_CATEGORIES = [
	'TRAINING_PARTNER_SESSION',
	'TRAINING_PARTNER_ACHIEVEMENT',
] as const satisfies readonly NotificationCategory[]
const MESSAGE_CATEGORIES = [
	'MESSAGE',
] as const satisfies readonly NotificationCategory[]

/**
 * NOTIF-05, with the NOTIF-04 reminder time inside it because a reminder with
 * no time is not a reminder. It sits below the Notifications card, which owns
 * whether this device can receive anything at all.
 *
 * There is no channel control: Web Push is the only delivery channel, so a
 * channel switch would be the category switch under another name.
 */
export function NotificationControlsCard() {
	const t = useTranslations('settings.notificationPreferences')
	const { data, isPending, isFetching, refetch } = useNotificationPreferences()
	const update = useUpdateNotificationPreferences()

	// The header is the same in every state, so the card does not change shape
	// when its read answers; a failed read says so instead of removing the card.
	const header = (
		<CardHeader>
			<div className="flex items-center gap-2">
				<SlidersHorizontal className="h-5 w-5 text-primary" aria-hidden />
				<CardTitle>{t('title')}</CardTitle>
			</div>
			<CardDescription>{t('description')}</CardDescription>
		</CardHeader>
	)

	if (isPending || !data) {
		return (
			<Card>
				{header}
				<CardContent>
					{isPending ? (
						<LoadingRows rows={3} label={t('title')} />
					) : (
						<InlineError
							title={t('loadFailed')}
							onRetry={() => void refetch()}
							retrying={isFetching}
						/>
					)}
				</CardContent>
			</Card>
		)
	}

	const { preferences } = data
	const notice = preferencesNotice(data)
	const quietHours = preferences.quietHours
	const reminderMinute = preferences.reminder.minuteOfDay
	const canRemind = preferences.timeZone !== null
	const categoryRow = (category: NotificationCategory) => {
		const id = `notify-${category}`
		return (
			<div
				key={category}
				className="grid min-h-14 grid-cols-[minmax(0,1fr)_44px] items-center gap-3"
			>
				<div className="space-y-1">
					<Label htmlFor={id}>{t(CATEGORY_LABEL_KEYS[category])}</Label>
					<p className="type-body-sm max-w-[68ch] text-ink-3">
						{t(CATEGORY_DESCRIPTION_KEYS[category])}
					</p>
				</div>
				<Label
					htmlFor={id}
					className="flex size-11 cursor-pointer items-center justify-center"
				>
					<Checkbox
						id={id}
						checked={preferences.categories[category]}
						disabled={update.isPending}
						onCheckedChange={checked =>
							update.mutate({
								categories: { [category]: checked === true },
							})
						}
						aria-label={t(CATEGORY_LABEL_KEYS[category])}
						className="size-5"
					/>
				</Label>
			</div>
		)
	}

	return (
		<Card>
			{header}
			<CardContent className="space-y-6">
				{notice ? (
					<p role="status" className="type-body-sm max-w-[68ch] text-ink-2">
						{t(PREFERENCES_NOTICE_KEYS[notice])}
					</p>
				) : null}

				<div className="space-y-3">
					<p className="type-panel text-foreground">{t('trainingAndRest')}</p>
					{TRAINING_CATEGORIES.map(categoryRow)}
				</div>

				<div className="space-y-3 border-t border-rule pt-4">
					<div className="space-y-1">
						<p className="type-panel text-foreground">{t('partnerActivity')}</p>
						<Explanation summary={t('partnerActivityNoteSummary')}>
							<p>{t('partnerActivityNote')}</p>
						</Explanation>
					</div>
					{PARTNER_CATEGORIES.map(categoryRow)}
				</div>

				<div className="space-y-3 border-t border-rule pt-4">
					<p className="type-panel text-foreground">{t('messages')}</p>
					{MESSAGE_CATEGORIES.map(categoryRow)}
				</div>

				<div className="space-y-2 border-t border-rule pt-4">
					<Label htmlFor="reminder-time">{t('reminderTime')}</Label>
					<p className="type-body-sm max-w-[68ch] text-ink-3">
						{t('reminderTimeNote')}
					</p>
					<div className="flex flex-wrap items-center gap-2">
						<Input
							id="reminder-time"
							type="time"
							className="w-36"
							disabled={update.isPending || !canRemind}
							value={
								reminderMinute === null ? '' : formatMinuteOfDay(reminderMinute)
							}
							onChange={event => {
								const minuteOfDay = parseMinuteOfDay(event.target.value)
								if (minuteOfDay === null) return
								update.mutate({ reminder: { minuteOfDay } })
							}}
						/>
						{reminderMinute !== null ? (
							<Button
								type="button"
								size="sm"
								variant="outline"
								disabled={update.isPending}
								onClick={() =>
									update.mutate({ reminder: { minuteOfDay: null } })
								}
							>
								{t('turnOff')}
							</Button>
						) : null}
					</div>
					<p className="type-body-sm text-ink-3">
						{describeReminder(t, reminderMinute)}
					</p>
					<p className="type-body-sm text-ink-3">
						{describeTimeZone(t, preferences.timeZone)}
					</p>
				</div>

				<div className="space-y-2 border-t border-rule pt-4">
					<p id="quiet-hours" className="type-panel text-foreground">
						{t('quietHours')}
					</p>
					<div
						role="group"
						aria-labelledby="quiet-hours"
						className="flex flex-wrap items-end gap-3"
					>
						<div className="space-y-1">
							<Label htmlFor="quiet-start">{t('from')}</Label>
							<Input
								id="quiet-start"
								type="time"
								className="w-36"
								disabled={update.isPending}
								value={formatMinuteOfDay(
									quietHours?.startMinute ?? DEFAULT_QUIET_START,
								)}
								onChange={event => {
									const startMinute = parseMinuteOfDay(event.target.value)
									if (startMinute === null) return
									update.mutate({
										quietHours: {
											startMinute,
											endMinute: quietHours?.endMinute ?? DEFAULT_QUIET_END,
										},
									})
								}}
							/>
						</div>
						<div className="space-y-1">
							<Label htmlFor="quiet-end">{t('to')}</Label>
							<Input
								id="quiet-end"
								type="time"
								className="w-36"
								disabled={update.isPending}
								value={formatMinuteOfDay(
									quietHours?.endMinute ?? DEFAULT_QUIET_END,
								)}
								onChange={event => {
									const endMinute = parseMinuteOfDay(event.target.value)
									if (endMinute === null) return
									update.mutate({
										quietHours: {
											startMinute:
												quietHours?.startMinute ?? DEFAULT_QUIET_START,
											endMinute,
										},
									})
								}}
							/>
						</div>
						{quietHours ? (
							<Button
								type="button"
								size="sm"
								variant="outline"
								disabled={update.isPending}
								onClick={() => update.mutate({ quietHours: null })}
							>
								{t('clear')}
							</Button>
						) : null}
					</div>
					<p className="type-body-sm max-w-[68ch] text-ink-3">
						{describeQuietHours(t, quietHours)}
					</p>
				</div>

				{update.isError ? (
					<p role="alert" className="type-body-sm text-ink-2">
						{t('saveError')}
					</p>
				) : null}
			</CardContent>
		</Card>
	)
}
