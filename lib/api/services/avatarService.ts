import { supabase } from '@/lib/supabase/client'
import {
	AVATAR_BUCKET,
	avatarObjectPath,
	staleAvatarPaths,
} from '@/lib/utils/avatar-storage'

import { AvatarUploadError } from './avatar-upload-error'

/**
 * PROF-01: the one place the app talks to Supabase Storage. The upload goes
 * straight from the browser to Storage under the member's own session, which
 * the bucket's RLS policies check; the backend only stores the resulting URL.
 */
export const avatarService = {
	async upload(file: File): Promise<{ path: string; publicUrl: string }> {
		const {
			data: { session },
		} = await supabase.auth.getSession()
		const authUid = session?.user.id
		// ui-pass lote 17: no sentence here, Settings says it; a 401 keeps the
		// writes' retry rule from trying again.
		if (!authUid) throw new AvatarUploadError('session-ended', 401)

		const path = avatarObjectPath(authUid)
		const bucket = supabase.storage.from(AVATAR_BUCKET)
		const { error } = await bucket.upload(path, file, {
			contentType: file.type || 'image/jpeg',
			// The name never changes meaning, so it can be cached for a year.
			cacheControl: '31536000',
			upsert: false,
		})
		// Storage's refusal keeps its status, so a 4xx is not tried again; a
		// request that never reached it has none and is (ui-pass lote 17).
		if (error) throw new AvatarUploadError('not-stored', error.status, error)
		return { path, publicUrl: bucket.getPublicUrl(path).data.publicUrl }
	},

	/**
	 * Remove the member's other files once the profile points at `keepPath`.
	 * Best effort: a leftover file costs storage, not correctness, and the
	 * whole folder goes when the account is deleted.
	 */
	async removeOthers(keepPath: string): Promise<void> {
		const authUid = keepPath.split('/')[0]
		const bucket = supabase.storage.from(AVATAR_BUCKET)
		const { data, error } = await bucket.list(authUid, { limit: 100 })
		if (error || !data) return
		const stale = staleAvatarPaths(
			authUid,
			data.map(object => object.name),
			keepPath,
		)
		if (stale.length) await bucket.remove(stale)
	},

	/** Undo an upload whose profile update failed, so nothing is orphaned. */
	async remove(path: string): Promise<void> {
		await supabase.storage.from(AVATAR_BUCKET).remove([path])
	},
}
