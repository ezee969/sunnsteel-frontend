'use client'

import { useSyncExternalStore } from 'react'

const subscribe = () => () => {}

/**
 * ui-pass review scaffolding, never merged: `?ui=b` shows a pass's option B
 * beside the current design on the same build, so the owner can compare the
 * two on one device. The option the owner does not choose is deleted with
 * this hook before the branch reaches `main`.
 */
export function useUiOptionB(): boolean {
	return useSyncExternalStore(
		subscribe,
		() => new URLSearchParams(window.location.search).get('ui') === 'b',
		() => false,
	)
}
