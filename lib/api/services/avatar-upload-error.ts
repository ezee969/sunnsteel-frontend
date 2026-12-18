/** Why a new photo was not stored: no session on the device, or Storage. */
export type AvatarUploadFailure = 'session-ended' | 'not-stored'

/**
 * ui-pass lote 17: why a new profile photo was not stored.
 *
 * `avatarService` throws this rather than a sentence, so Settings says it in
 * the member's language (`avatarUploadErrorText`). The message is for logs,
 * never the screen.
 */
export class AvatarUploadError extends Error {
	readonly reason: AvatarUploadFailure

	constructor(reason: AvatarUploadFailure, cause?: unknown) {
		super(
			reason === 'session-ended'
				? 'No session to store the photo with'
				: 'Storage did not store the photo',
			{ cause },
		)
		this.name = 'AvatarUploadError'
		this.reason = reason
	}
}
