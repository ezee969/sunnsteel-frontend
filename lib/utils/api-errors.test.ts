import {
	API_ERROR_CODES,
	API_ERROR_MESSAGES,
	apiErrorMessage as serverMessage,
} from '@sunsteel/contracts'
import { describe, expect, it } from 'vitest'

import { translatorFor } from '@/i18n/translator'
import { HttpError } from '@/lib/api/services/httpClient'
import { MESSAGES } from '@/messages'

import { apiErrorMessage } from './api-errors'

const en = translatorFor('en', 'core.apiErrors')
const es = translatorFor('es', 'core.apiErrors')

const refusal = (
	code: string,
	params?: Record<string, string | number>,
	message = 'server English',
) => new HttpError(message, 409, code, params)

describe('I18N-06 API refusals', () => {
	it('holds every code, in English exactly as the server writes it', () => {
		const english = MESSAGES.en.core.apiErrors as Record<string, string>
		expect(Object.keys(english).sort()).toEqual([...API_ERROR_CODES].sort())
		for (const code of API_ERROR_CODES) {
			expect(english[code]).toBe(API_ERROR_MESSAGES[code])
		}
	})

	it('renders the same English the server sends, values included', () => {
		const params = { name: 'Peak', endDate: '2026-10-05' }
		expect(apiErrorMessage(refusal('SESSION_BLOCK_IN_FORCE', params), en)).toBe(
			serverMessage('SESSION_BLOCK_IN_FORCE', params),
		)
		expect(apiErrorMessage(refusal('ROUTINE_DAYS_MAX', { max: 7 }), en)).toBe(
			'A routine has at most 7 days',
		)
	})

	it('says a refusal in Spanish', () => {
		expect(apiErrorMessage(refusal('ROUTINE_NOT_FOUND'), es)).toBe(
			'No se encontró la rutina',
		)
		expect(
			apiErrorMessage(
				refusal('SESSION_DELOAD_IN_FORCE', { endDate: '2026-10-05' }),
				es,
			),
		).toBe(
			'Esta rutina está en descarga hasta el 2026-10-05; empieza uno de sus días',
		)
	})

	it('never groups a number, so a limit reads as the server wrote it', () => {
		expect(
			apiErrorMessage(refusal('CORRECTION_WEIGHT_RANGE', { max: 1000 }), en),
		).toBe('Weight must be between 0 and 1000 kg')
		expect(
			apiErrorMessage(refusal('CORRECTION_WEIGHT_RANGE', { max: 1000 }), es),
		).toBe('El peso debe estar entre 0 y 1000 kg')
	})

	it("keeps the server's sentence when a value it names is missing", () => {
		expect(
			apiErrorMessage(
				refusal('ROUTINE_DAYS_MAX', {}, 'A routine has at most 7 days'),
				es,
			),
		).toBe('A routine has at most 7 days')
	})

	it('keeps the words of an error the app wrote', () => {
		expect(apiErrorMessage(new Error('Elige un ejercicio'), es)).toBe(
			'Elige un ejercicio',
		)
		expect(apiErrorMessage(undefined, es, 'Inténtalo de nuevo')).toBe(
			'Inténtalo de nuevo',
		)
	})
})

// ui-pass lote 16 (lógica 12): the server's or the browser's English is never
// the member's sentence.
describe('a request that failed without a code the app knows', () => {
	const uncoded = [
		['a 5xx', new HttpError('Internal server error', 500)],
		['a 4xx the server did not code', new HttpError('Invalid cursor', 400)],
		[
			'a code from a newer server',
			refusal('A_CODE_FROM_A_NEWER_SERVER', {}, 'Newer'),
		],
		['a request that never reached it', new TypeError('Failed to fetch')],
	] as const

	it.each(uncoded)('says nothing of its own: %s', (_, error) => {
		expect(apiErrorMessage(error, en)).toBe('')
		expect(apiErrorMessage(error, es)).toBe('')
	})

	it.each(uncoded)("says the place's own sentence: %s", (_, error) => {
		expect(apiErrorMessage(error, es, 'Ocurrió un error inesperado.')).toBe(
			'Ocurrió un error inesperado.',
		)
	})

	it('still says a coded refusal, whatever its status', () => {
		expect(
			apiErrorMessage(
				new HttpError('server English', 500, 'ROUTINE_NOT_FOUND'),
				es,
				'Ocurrió un error inesperado.',
			),
		).toBe('No se encontró la rutina')
	})
})
