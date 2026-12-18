/** Why a new photo was not stored: no session on the device, or Storage. */
export type AvatarUploadFailure = 'session-ended' | 'not-stored'

/**
 * ui-pass lote 17: why a new profile photo was not stored.
 *
 * `avatarService` throws this rather than a sentence, so Settings says it in
 * the member's language (`avatarUploadErrorText`). `status` is what the
 * writes' retry rule in `query-provider.tsx` reads, as it reads `HttpError`'s:
 * Storage's own refusal (a 4xx), or 401 when the device has no session, so
 * neither is tried again; a request that never reached Storage has none and is
 * retried like any other write. The message is for logs, never the screen.
 */
export class AvatarUploadError extends Error {
	readonly reason: AvatarUploadFailure
	readonly status: number | undefined

	constructor(reason: AvatarUploadFailure, status?: number, cause?: unknown) {
		super(
			reason === 'session-ended'
				? 'No session to store the photo with'
				: `Storage did not store the photo${status ? ` (${status})` : ''}`,
			{ cause },
		)
		this.name = 'AvatarUploadError'
		this.reason = reason
		this.status = status
	}
}
