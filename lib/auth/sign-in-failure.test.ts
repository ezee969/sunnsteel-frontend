import { describe, expect, it } from 'vitest'

import { translatorFor } from '@/i18n/translator'
import { HttpError } from '@/lib/api/services/http-error'

import {
	AuthProviderError,
	signInFailure,
	signInFailureMessage,
} from './sign-in-failure'

const enLogin = translatorFor('en', 'core.login')
const enErrors = translatorFor('en', 'core.errorMessages')
const esLogin = translatorFor('es', 'core.login')
const esErrors = translatorFor('es', 'core.errorMessages')

const refused = new AuthProviderError('…', 'invalid_credentials', 400)
const unconfirmed = new AuthProviderError('…', 'email_not_confirmed', 400)
// The provider's client: a 5xx, and no connection (status 0).
const providerFailed = new AuthProviderError('…', undefined, 500)
const providerUnreachable = new AuthProviderError('…', undefined, 0)
// ui-pass lote 14: the provider's limit.
const providerLimited = new AuthProviderError(
	'…',
	'over_request_rate_limit',
	429,
)

describe('too many sign-in attempts (ui-pass lote 14)', () => {
	it('is not a refusal', () => {
		expect(signInFailure(providerLimited)).toBe('rateLimited')
		expect(signInFailure(new HttpError('Too Many Requests', 429))).toBe(
			'rateLimited',
		)
	})

	it('says so in both languages', () => {
		expect(signInFailureMessage(providerLimited, enLogin, enErrors)).toBe(
			'Too many attempts. You have made too many requests. Please wait a few minutes and try again.',
		)
		expect(signInFailureMessage(providerLimited, esLogin, esErrors)).toBe(
			'Demasiados intentos. Hiciste demasiadas solicitudes. Espera unos minutos e inténtalo de nuevo.',
		)
	})
})

describe('a failed sign-in (ui-pass lote 13)', () => {
	it('tells an unconfirmed address, no connection and a failure from a refusal', () => {
		expect(signInFailure(unconfirmed)).toBe('unconfirmed')
		expect(signInFailure(refused)).toBe('refused')
		expect(signInFailure(providerFailed)).toBe('server')
		expect(signInFailure(providerUnreachable)).toBe('offline')
		// The API's verification after the provider signed in.
		expect(signInFailure(new TypeError('Failed to fetch'))).toBe('offline')
		expect(signInFailure(new HttpError('Bad gateway', 502))).toBe('server')
		expect(signInFailure(new HttpError('Unauthorized', 401))).toBe('refused')
		expect(signInFailure(new Error('anything else'))).toBe('refused')
	})

	it('says each in English', () => {
		expect(signInFailureMessage(unconfirmed, enLogin, enErrors)).toBe(
			'Confirm your email address first, with the link we sent you.',
		)
		expect(signInFailureMessage(refused, enLogin, enErrors)).toBe(
			'Please check your credentials.',
		)
		expect(signInFailureMessage(providerFailed, enLogin, enErrors)).toBe(
			'An unexpected error occurred. Please try again. If the problem persists, contact support.',
		)
		expect(signInFailureMessage(providerUnreachable, enLogin, enErrors)).toBe(
			'Connection error. Unable to connect to the server. Please check your internet connection and try again.',
		)
	})

	it('says each in Spanish', () => {
		expect(signInFailureMessage(unconfirmed, esLogin, esErrors)).toBe(
			'Primero confirma tu correo con el enlace que te enviamos.',
		)
		expect(signInFailureMessage(refused, esLogin, esErrors)).toBe(
			'Revisa tus credenciales.',
		)
		expect(signInFailureMessage(providerFailed, esLogin, esErrors)).toBe(
			'Ocurrió un error inesperado. Inténtalo de nuevo. Si el problema continúa, contacta a soporte.',
		)
		expect(
			signInFailureMessage(new TypeError('Failed to fetch'), esLogin, esErrors),
		).toBe(
			'Error de conexión. No se pudo conectar con el servidor. Revisa tu conexión a internet e inténtalo de nuevo.',
		)
	})
})
