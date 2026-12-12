import { describe, expect, it } from 'vitest'

import { awaitsFirstAnswer } from './first-answer'

describe('waiting for a read’s first answer (ui-pass lote 14)', () => {
	it('waits while the first attempt is in flight', () => {
		expect(
			awaitsFirstAnswer({ isLoading: true, isFetched: false, failureCount: 0 }),
		).toBe(true)
	})

	it('stops at the first failure, while the read retries', () => {
		expect(
			awaitsFirstAnswer({ isLoading: true, isFetched: false, failureCount: 1 }),
		).toBe(false)
	})

	it('stops once it answered, with data or with an error', () => {
		expect(
			awaitsFirstAnswer({ isLoading: false, isFetched: true, failureCount: 0 }),
		).toBe(false)
		// Try again after a failure: still no data, but it answered once.
		expect(
			awaitsFirstAnswer({ isLoading: true, isFetched: true, failureCount: 0 }),
		).toBe(false)
	})

	it('never waits for a read that is not made', () => {
		// A workout ended early has no recap and reads none.
		expect(
			awaitsFirstAnswer({
				isLoading: false,
				isFetched: false,
				failureCount: 0,
			}),
		).toBe(false)
	})
})
