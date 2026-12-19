import { describe, expect, it, vi } from 'vitest'

import { returnLostFocus } from './focus-return'

/** An element inside a dialog in the given state, or in none. */
const element = (dialog: 'open' | 'closed' | null) => ({
	closest: (selectors: string) =>
		dialog && selectors.includes(`data-state="${dialog}"`) ? {} : null,
})
const body = element(null)

describe('ui-pass lote 18: focus that was lost goes back', () => {
	it('moves focus to the control when it was left on the body', () => {
		const target = { focus: vi.fn() }
		expect(returnLostFocus(target, { activeElement: body, body })).toBe(true)
		expect(target.focus).toHaveBeenCalledOnce()
	})

	it('moves it when nothing has focus at all', () => {
		const target = { focus: vi.fn() }
		expect(returnLostFocus(target, { activeElement: null, body })).toBe(true)
		expect(target.focus).toHaveBeenCalledOnce()
	})

	it('moves it out of a dialog that is closing, which takes it away', () => {
		const target = { focus: vi.fn() }
		const cancel = element('closed')
		expect(returnLostFocus(target, { activeElement: cancel, body })).toBe(true)
		expect(target.focus).toHaveBeenCalledOnce()
	})

	it('leaves focus the member moved somewhere else, an open dialog too', () => {
		for (const somewhere of [element(null), element('open')]) {
			const target = { focus: vi.fn() }
			expect(returnLostFocus(target, { activeElement: somewhere, body })).toBe(
				false,
			)
			expect(target.focus).not.toHaveBeenCalled()
		}
	})

	it('does nothing without a control to return to', () => {
		expect(returnLostFocus(null, { activeElement: body, body })).toBe(false)
	})
})
