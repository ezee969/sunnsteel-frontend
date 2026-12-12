import type { Translator } from '@/i18n/translator'
import {
	getRateLimitErrorMessage,
	getUnreachableErrorMessage,
} from '@/lib/utils/error-messages'

/**
 * ui-pass lote 13: the provider's refusal, said in the member's language
 * (`message`) with the provider's own `code` and `status` kept. The service
 * threw a bare `Error` before, so Login could not tell an unconfirmed address
 * or the provider failing from wrong credentials.
 */
export class AuthProviderError extends Error {
	readonly code?: string
	readonly status?: number

	constructor(message: string, code?: string, status?: number) {
		super(message)
		this.name = 'AuthProviderError'
		this.code = code
		this.status = status
	}
}

export type SignInFailure =
	'unconfirmed' | 'offline' | 'rateLimited' | 'server' | 'refused'

/**
 * Why a sign-in failed: the address is not confirmed yet; the provider or the
 * API could not be reached (a `fetch` rejects with a `TypeError`, and the
 * provider's client then answers status 0); too many attempts (a 429, ui-pass
 * lote 14: it said "Please check your credentials" before); one of them failed
 * (a 5xx); or anything else, which is the credentials refused.
 */
export function signInFailure(error: unknown): SignInFailure {
	const { code, status } = detailsOf(error)
	if (code === 'email_not_confirmed') return 'unconfirmed'
	if (error instanceof TypeError || status === 0) return 'offline'
	if (status === 429) return 'rateLimited'
	if (typeof status === 'number' && status >= 500) return 'server'
	return 'refused'
}

/** What Login's notice says under "Unable to sign in". */
export function signInFailureMessage(
	error: unknown,
	t: Translator<'core.login'>,
	tErrors: Translator<'core.errorMessages'>,
): string {
	switch (signInFailure(error)) {
		case 'unconfirmed':
			return t('emailNotConfirmed')
		case 'offline':
			return getUnreachableErrorMessage(true, tErrors)
		case 'rateLimited':
			return getRateLimitErrorMessage(tErrors)
		case 'server':
			return getUnreachableErrorMessage(false, tErrors)
		case 'refused':
			return t('checkCredentials')
	}
}

function detailsOf(error: unknown): { code?: unknown; status?: unknown } {
	if (typeof error !== 'object' || error === null) return {}
	const { code, status } = error as { code?: unknown; status?: unknown }
	return { code, status }
}
