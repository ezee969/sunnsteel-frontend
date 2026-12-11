'use client'

import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { Suspense, useEffect } from 'react'

import HeroSection from '@/components/layout/HeroSection'
import { Skeleton } from '@/components/ui/skeleton'
import { useToast } from '@/components/ui/toast'
import { touchTarget } from '@/components/ui/touch-target'
import { MemberAvatar } from '@/features/messages/member-avatar'
import { MessageComposer } from '@/features/messages/message-composer'
import {
	useAttachedObject,
	useAttachRef,
} from '@/features/messages/use-attached-object'
import { useApiErrorMessage } from '@/hooks/use-api-error-message'
import {
	useConversations,
	useStartConversation,
} from '@/lib/api/hooks/useConversations'
import { usePublicUser } from '@/lib/api/hooks/usePublicUser'
import { messageHref } from '@/lib/utils/messages'

/**
 * MSG-01: the first message to a member, which is what starts the
 * conversation, so an empty one never exists. The profile read says whether
 * this viewer may write; a pair that already has a conversation goes to it.
 */
function NewMessage() {
	const t = useTranslations('messaging.new')
	const tComposer = useTranslations('messaging.composer')
	const tCommon = useTranslations('messaging.common')
	const errorText = useApiErrorMessage()
	const { push } = useToast()
	const router = useRouter()
	const params = useSearchParams()
	const to = params.get('to')?.trim() ?? ''
	// As handed in: the conversation it redirects to resolves its name.
	const attachRef = useAttachRef()
	const member = usePublicUser(to)
	const start = useStartConversation()
	// MSG-07/MSG-10: "Send in a message" opens the composer with it attached.
	const initialAttachment = useAttachedObject()
	// MSG-09: the list read says whether moderation restricted this member,
	// which is the one reason worth naming when they cannot write.
	const restricted = useConversations().data?.messagingRestricted ?? false
	const existing = member.data?.messaging?.conversationId ?? null

	useEffect(() => {
		if (existing && member.data) {
			router.replace(messageHref(member.data.username, existing, attachRef))
		}
		// The ref is rebuilt each render; its kind and id are what matter.
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [existing, member.data, router, attachRef?.kind, attachRef?.id])

	const back = <BackToMessages />

	if (!to) {
		return (
			<div className="flex flex-col gap-3">
				{back}
				<p className="type-body text-ink-2">{t('missing')}</p>
			</div>
		)
	}

	if (member.isPending || existing) return <NewMessageLoading />

	if (member.isError || !member.data.messaging?.canStart) {
		return (
			<div className="flex flex-col gap-3">
				{back}
				<div role="alert" className="space-y-1">
					{restricted ? (
						<p className="type-body text-ink-2">{t('restricted')}</p>
					) : (
						<>
							<p className="type-body text-ink-2">{t('unavailable')}</p>
							<p className="type-body-sm text-ink-3">{t('unavailableHint')}</p>
						</>
					)}
				</div>
			</div>
		)
	}

	const profile = member.data
	const name = profile.name.trim() || `@${profile.username}`

	return (
		<div className="flex flex-col gap-4">
			{back}
			<div className="rule-heading flex items-center gap-3 pb-3">
				<MemberAvatar
					member={{
						id: profile.id,
						username: profile.username,
						name: profile.name,
						avatarUrl: profile.avatarUrl ?? null,
					}}
				/>
				<div className="min-w-0">
					<p className="type-panel truncate text-foreground">
						{t('to', { name })}
					</p>
					<p className="type-body-sm truncate text-ink-3">
						@{profile.username}
					</p>
				</div>
			</div>
			<p className="type-body-sm text-ink-3">{tCommon('encryption')}</p>
			{profile.messaging?.asRequest ? (
				// MSG-02: said before the first message, which is all a request
				// may hold until it is accepted.
				<p className="type-body-sm text-ink-2">{t('asRequest', { name })}</p>
			) : null}
			<MessageComposer
				autoFocus
				isSending={start.isPending}
				initialAttachment={initialAttachment}
				onSend={content =>
					start
						.mutateAsync({ recipient: profile.id, ...content })
						.then(sent => {
							router.replace(
								messageHref(profile.username, sent.conversation.id),
							)
						})
						.catch(error => {
							push({
								title: tComposer('sendFailed'),
								description: errorText(error),
								variant: 'destructive',
							})
							throw error
						})
				}
			/>
		</div>
	)
}

/** ui-pass lote 5 (§22.3): the conversation's way back, with its 44px area. */
function BackToMessages() {
	const t = useTranslations('messaging.thread')
	return (
		<Link
			href="/messages"
			className={`type-body-sm inline-flex items-center gap-1 self-start text-ink-2 underline-offset-4 hover:text-foreground hover:underline ${touchTarget}`}
		>
			<ArrowLeft className="size-4" aria-hidden />
			{t('back')}
		</Link>
	)
}

/**
 * ui-pass lote 10 (component 8): the page's anatomy while the member loads,
 * as the conversation's loading state is (lote 5): the real way back, the
 * header (avatar, name, handle) over its double rule, the line on encryption
 * and the composer as one block. The encryption line is the real one: it is
 * the same for every member, and as a one-line block it left the composer's
 * block 27px above the composer on a phone, where the line wraps. It is also
 * the first paint, before the address is read, so the page keeps one shape
 * until the member arrives.
 */
function NewMessageLoading() {
	const t = useTranslations('messaging.new')
	const tCommon = useTranslations('messaging.common')
	return (
		<div className="flex flex-col gap-4">
			<BackToMessages />
			<div role="status" aria-busy="true" aria-label={t('loading')}>
				<div aria-hidden className="rule-heading flex items-center gap-3 pb-3">
					<Skeleton className="size-10 shrink-0 rounded-full" />
					<div className="min-w-0 flex-1 space-y-1">
						<Skeleton className="h-5 w-40 max-w-full" />
						<Skeleton className="h-4 w-28 max-w-full" />
					</div>
				</div>
			</div>
			<p className="type-body-sm text-ink-3">{tCommon('encryption')}</p>
			<Skeleton aria-hidden className="h-24 w-full" />
		</div>
	)
}

export default function NewMessagePage() {
	const t = useTranslations('messaging.new')
	return (
		<div className="mx-auto flex max-w-3xl flex-col gap-6 sm:gap-8">
			<HeroSection title={<>{t('pageTitle')}</>} />
			<Suspense fallback={<NewMessageLoading />}>
				<NewMessage />
			</Suspense>
		</div>
	)
}
