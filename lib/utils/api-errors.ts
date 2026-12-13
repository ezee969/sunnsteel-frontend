import {
	API_ERROR_MESSAGES,
	type ApiErrorCode,
	isApiErrorCode,
} from '@sunsteel/contracts'

import type { MessageKey, Translator } from '@/i18n/translator'
import { HttpError } from '@/lib/api/services/http-error'

type ApiErrorKey = MessageKey<'core.apiErrors'>

/** Every contracts code is a key of `core.apiErrors`, or this stops compiling. */
const asKey = (code: ApiErrorCode): ApiErrorKey => code satisfies ApiErrorKey

/** The values a code's sentence names; both languages name the same ones. */
const placeholders = (code: ApiErrorCode) =>
	[...API_ERROR_MESSAGES[code].matchAll(/\{(\w+)\}/g)].map(match => match[1])

/**
 * I18N-06: the sentence to show for a failed request, in the member's
 * language. A refusal the server coded is translated, with the values it
 * names passed through as sent, and an error the app wrote keeps its words.
 *
 * ui-pass lote 16 (lógica 12): a request that failed without a code the app
 * knows -- a 5xx, a 4xx the server did not code, a code from a newer server,
 * or a request that never reached it -- has nothing to say of its own: its
 * text is the server's or the browser's English ("Internal server error",
 * "Failed to fetch"), whatever the member's language. It gets `fallback`,
 * as an error with no message does: empty by default, so a toast or an
 * `InlineError` says only its title, and the place's own sentence where the
 * message was the only text.
 *
 * Values are passed as strings on purpose: ICU would format a number in the
 * reader's locale (`1,000`), and the English must read exactly as the server
 * wrote it.
 */
export function apiErrorMessage(
	error: unknown,
	t: Translator<'core.apiErrors'>,
	fallback = '',
): string {
	if (error instanceof HttpError) {
		if (!isApiErrorCode(error.code)) return fallback
		const values = Object.fromEntries(
			Object.entries(error.params ?? {}).map(([name, value]) => [
				name,
				String(value),
			]),
		)
		// A sentence missing one of its values reads better as the server's:
		// the translator would print its key instead.
		return placeholders(error.code).every(name => name in values)
			? t(asKey(error.code), values)
			: error.message || fallback
	}
	// `fetch` rejects with a TypeError when the request never reached the
	// server, in the browser's words ("Failed to fetch", "Load failed"); no
	// TypeError is a sentence the app wrote.
	if (error instanceof TypeError) return fallback
	if (error instanceof Error && error.message) return error.message
	if (typeof error === 'string' && error) return error
	return fallback
}
