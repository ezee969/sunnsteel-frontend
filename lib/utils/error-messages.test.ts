import { describe, expect, it } from 'vitest'

import { translatorFor } from '@/i18n/translator'

import {
	getFullErrorMessage,
	getUnreachableErrorMessage,
} from './error-messages'

const en = translatorFor('en', 'core.errorMessages')
const es = translatorFor('es', 'core.errorMessages')

const UNEXPECTED_EN =
	'An unexpected error occurred. Please try again. If the problem persists, contact support.'
const UNEXPECTED_ES =
	'Ocurrió un error inesperado. Inténtalo de nuevo. Si el problema continúa, contacta a soporte.'

describe('auth error messages', () => {
	it('says a message it knows in the member language', () => {
		expect(getFullErrorMessage('Invalid login credentials', en)).toBe(
			`${en('invalidCredentials')}. ${en('invalidCredentialsGuidance')}`,
		)
		expect(getFullErrorMessage('Failed to fetch', es)).toBe(
			`${es('networkError')}. ${es('networkErrorGuidance')}`,
		)
	})

	it('never shows a message it does not know (ui-pass lote 13)', () => {
		// A provider refusal the app has no words for, in its English.
		expect(
			getFullErrorMessage('Signups not allowed for this instance', en),
		).toBe(UNEXPECTED_EN)
		expect(
			getFullErrorMessage('Signups not allowed for this instance', es),
		).toBe(UNEXPECTED_ES)
		// The provider's client words a 5xx as the JSON of an empty object.
		expect(getFullErrorMessage('{}', es)).toBe(UNEXPECTED_ES)
		expect(getFullErrorMessage(null, en)).toBe(UNEXPECTED_EN)
	})

	it('words a failure that was not a refusal', () => {
		expect(getUnreachableErrorMessage(true, es)).toBe(
			'Error de conexión. No se pudo conectar con el servidor. Revisa tu conexión a internet e inténtalo de nuevo.',
		)
		expect(getUnreachableErrorMessage(false, en)).toBe(UNEXPECTED_EN)
	})
})
