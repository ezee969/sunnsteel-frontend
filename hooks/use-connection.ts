'use client'

import { onlineManager, useMutationState } from '@tanstack/react-query'
import { useSyncExternalStore } from 'react'

/**
 * TRUST-03: TanStack assumes it is online until the browser says it went
 * offline, so a page opened without a connection (from the service worker's
 * cache) would try writes it cannot send. Start from what the browser knows;
 * its online/offline events keep it current.
 *
 * Only a browser says it (ui-pass lote 16, lógica 11): Node 22 has a
 * `navigator` without `onLine`, and taking it while a page was drawn on the
 * server left TanStack offline for the whole server process, so a read drawn
 * there was paused instead of loading.
 */
export function seedOnlineState(): void {
	if (typeof window === 'undefined') return
	onlineManager.setOnline(navigator.onLine)
}

/**
 * TRUST-03: whether the app can reach the network, as TanStack Query's
 * `onlineManager` sees it -- the same state that pauses a write -- so what
 * the screen says and what the app does never disagree.
 */
export function useOnline(): boolean {
	return useSyncExternalStore(
		onlineManager.subscribe.bind(onlineManager),
		() => onlineManager.isOnline(),
		() => true,
	)
}

/** TRUST-03: writes paused until the connection returns, and those running. */
export function useWrites(): { waiting: number; running: number } {
	const pending = useMutationState({
		filters: { status: 'pending' },
		select: mutation => mutation.state.isPaused,
	})
	const waiting = pending.filter(Boolean).length
	return { waiting, running: pending.length - waiting }
}

/**
 * TRUST-03: how many writes submitted at or after `since` failed. Null
 * `since` counts nothing.
 */
export function useFailedWritesSince(since: number | null): number {
	return useMutationState({
		filters: {
			status: 'error',
			predicate: mutation =>
				since !== null && mutation.state.submittedAt >= since,
		},
	}).length
}
