import type { Translator } from '@/i18n/translator'

/**
 * Maps raw Supabase error messages to user-friendly messages
 * with actionable guidance
 */

type ErrorMessageKey =
	| 'emailAlreadyRegistered'
	| 'invalidEmail'
	| 'weakPassword'
	| 'rateLimit'
	| 'emailNotVerified'
	| 'invalidCredentials'
	| 'networkError'
	| 'sessionExpired'
	| 'authFailed'
	| 'samePassword'

/** A message that already says what to do has no guidance (ui-pass lote 14). */
type ErrorMessageGuidanceKey =
	`${Exclude<ErrorMessageKey, 'samePassword'>}Guidance`

export interface ErrorMessageMapping {
	pattern: RegExp | string
	messageKey: ErrorMessageKey
	guidanceKey?: ErrorMessageGuidanceKey
}

const errorMappings: ErrorMessageMapping[] = [
	// Email already in use
	{
		pattern:
			/user already registered|email.*already.*registered|duplicate.*email/i,
		messageKey: 'emailAlreadyRegistered',
		guidanceKey: 'emailAlreadyRegisteredGuidance',
	},
	// Invalid email format
	{
		pattern: /invalid.*email|email.*invalid/i,
		messageKey: 'invalidEmail',
		guidanceKey: 'invalidEmailGuidance',
	},
	// Weak password
	{
		pattern:
			/password.*too.*short|password.*at least.*6|password.*weak|password.*strength/i,
		messageKey: 'weakPassword',
		guidanceKey: 'weakPasswordGuidance',
	},
	// ui-pass lote 14: a new password equal to the current one (`same_password`)
	{
		pattern: /new password should be different from the old password/i,
		messageKey: 'samePassword',
	},
	// Rate limit exceeded
	{
		pattern: /rate.*limit|too.*many.*requests|email.*rate.*limit/i,
		messageKey: 'rateLimit',
		guidanceKey: 'rateLimitGuidance',
	},
	// Email not verified
	{
		pattern: /email.*not.*confirmed|email.*not.*verified/i,
		messageKey: 'emailNotVerified',
		guidanceKey: 'emailNotVerifiedGuidance',
	},
	// Invalid credentials (login)
	{
		pattern: /invalid.*credentials|invalid.*login|incorrect.*password/i,
		messageKey: 'invalidCredentials',
		guidanceKey: 'invalidCredentialsGuidance',
	},
	// Network errors
	{
		pattern: /network.*error|failed.*to.*fetch|fetch.*failed/i,
		messageKey: 'networkError',
		guidanceKey: 'networkErrorGuidance',
	},
	// Session expired
	{
		pattern: /session.*expired|token.*expired|jwt.*expired/i,
		messageKey: 'sessionExpired',
		guidanceKey: 'sessionExpiredGuidance',
	},
	// Generic authentication error
	{
		pattern: /authentication.*failed|auth.*error/i,
		messageKey: 'authFailed',
		guidanceKey: 'authFailedGuidance',
	},
]

/**
 * Converts a raw error message to a user-friendly message
 * @param errorMessage - The raw error message from Supabase or backend
 * @param t - `core.errorMessages` translator
 * @returns Friendly error message with optional guidance
 */
export function getFriendlyErrorMessage(
	errorMessage: string | undefined | null,
	t: Translator<'core.errorMessages'>,
): { message: string; guidance?: string } {
	if (!errorMessage) return unexpectedError(t)

	// Check each mapping for a match
	for (const mapping of errorMappings) {
		const matches =
			typeof mapping.pattern === 'string'
				? errorMessage.includes(mapping.pattern)
				: mapping.pattern.test(errorMessage)

		if (matches) {
			return {
				message: t(mapping.messageKey),
				guidance: mapping.guidanceKey && t(mapping.guidanceKey),
			}
		}
	}

	// ui-pass lote 13: a message the app does not know is never shown. It is the
	// provider's English inside a Spanish page, or "{}" when the provider
	// failed (its client words a 5xx as the JSON of an empty object).
	return unexpectedError(t)
}

function unexpectedError(t: Translator<'core.errorMessages'>): {
	message: string
	guidance: string
} {
	return { message: t('unexpectedTitle'), guidance: t('unexpectedGuidance') }
}

function joinGuidance({
	message,
	guidance,
}: {
	message: string
	guidance?: string
}): string {
	return guidance ? `${message}. ${guidance}` : message
}

/**
 * Gets a concise error message without guidance
 */
export function getErrorMessage(
	errorMessage: string | undefined | null,
	t: Translator<'core.errorMessages'>,
): string {
	return getFriendlyErrorMessage(errorMessage, t).message
}

/**
 * Gets both message and guidance as a single formatted string
 */
export function getFullErrorMessage(
	errorMessage: string | undefined | null,
	t: Translator<'core.errorMessages'>,
): string {
	return joinGuidance(getFriendlyErrorMessage(errorMessage, t))
}

/**
 * ui-pass lote 14: a provider refusal in the member's language. A 429 is too
 * many attempts whatever the provider's words, because it words the same limit
 * more than one way ("Email rate limit exceeded", "For security purposes, you
 * can only request this after 46 seconds.").
 */
export function getProviderErrorMessage(
	error: { message?: string | null; status?: number },
	t: Translator<'core.errorMessages'>,
): string {
	return error.status === 429
		? getRateLimitErrorMessage(t)
		: getFullErrorMessage(error.message, t)
}

/** ui-pass lote 14: too many attempts, said as the app already says it. */
export function getRateLimitErrorMessage(
	t: Translator<'core.errorMessages'>,
): string {
	return joinGuidance({
		message: t('rateLimit'),
		guidance: t('rateLimitGuidance'),
	})
}

/**
 * ui-pass lote 13: a failure that was not a refusal, worded as sign-up and the
 * reset link word it: no connection, or the provider or the server failing.
 */
export function getUnreachableErrorMessage(
	offline: boolean,
	t: Translator<'core.errorMessages'>,
): string {
	return joinGuidance(
		offline
			? { message: t('networkError'), guidance: t('networkErrorGuidance') }
			: unexpectedError(t),
	)
}
