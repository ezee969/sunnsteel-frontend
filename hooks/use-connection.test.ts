import { onlineManager } from '@tanstack/react-query'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { seedOnlineState } from './use-connection'

describe('the connection state the provider starts from (TRUST-03)', () => {
	afterEach(() => {
		vi.unstubAllGlobals()
		onlineManager.setOnline(true)
	})

	it('stays online on the server, whose navigator has no onLine (ui-pass lote 16)', () => {
		expect('onLine' in navigator).toBe(false)
		seedOnlineState()
		expect(onlineManager.isOnline()).toBe(true)
	})

	it('starts from what the browser says', () => {
		vi.stubGlobal('window', {})
		vi.stubGlobal('navigator', { onLine: false })
		seedOnlineState()
		expect(onlineManager.isOnline()).toBe(false)
	})
})
