import { describe, expect, it, vi } from 'vitest'

import { returnLostFocus } from './focus-return'

const body = { id: 'body' } as unknown as HTMLElement
const field = { id: 'field' } as unknown as Element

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

	it('leaves focus the member moved somewhere else', () => {
		const target = { focus: vi.fn() }
		expect(returnLostFocus(target, { activeElement: field, body })).toBe(false)
		expect(target.focus).not.toHaveBeenCalled()
	})

	it('does nothing without a control to return to', () => {
		expect(returnLostFocus(null, { activeElement: body, body })).toBe(false)
	})
})
