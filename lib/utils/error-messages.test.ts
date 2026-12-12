import { describe, expect, it } from 'vitest'

import { translatorFor } from '@/i18n/translator'

import {
	getFullErrorMessage,
	getProviderErrorMessage,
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

	it('says a new password must differ from the current one (ui-pass lote 14)', () => {
		// The provider's `same_password` refusal (422).
		const samePassword =
			'New password should be different from the old password.'
		expect(getFullErrorMessage(samePassword, en)).toBe(
			'Choose a password different from your current one.',
		)
		expect(getFullErrorMessage(samePassword, es)).toBe(
			'Elige una contraseña distinta de la actual.',
		)
	})

	it('says too many attempts for every 429, whatever its words (ui-pass lote 14)', () => {
		const TOO_MANY_ES =
			'Demasiados intentos. Hiciste demasiadas solicitudes. Espera unos minutos e inténtalo de nuevo.'
		// The provider's other wording of its limit.
		const wait = {
			message:
				'For security purposes, you can only request this after 46 seconds.',
			status: 429,
		}
		expect(getProviderErrorMessage(wait, es)).toBe(TOO_MANY_ES)
		expect(getProviderErrorMessage(wait, en)).toBe(
			'Too many attempts. You have made too many requests. Please wait a few minutes and try again.',
		)
		expect(
			getProviderErrorMessage(
				{ message: 'Request rate limit reached', status: 429 },
				es,
			),
		).toBe(TOO_MANY_ES)
		// Below a 429 the words decide, as before.
		expect(getProviderErrorMessage({ ...wait, status: 400 }, es)).toBe(
			UNEXPECTED_ES,
		)
		expect(
			getProviderErrorMessage(
				{ message: 'Email rate limit exceeded', status: 400 },
				es,
			),
		).toBe(TOO_MANY_ES)
	})

	it('words a failure that was not a refusal', () => {
		expect(getUnreachableErrorMessage(true, es)).toBe(
			'Error de conexión. No se pudo conectar con el servidor. Revisa tu conexión a internet e inténtalo de nuevo.',
		)
		expect(getUnreachableErrorMessage(false, en)).toBe(UNEXPECTED_EN)
	})
})
