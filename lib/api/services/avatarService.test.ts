import { beforeEach, describe, expect, it, vi } from 'vitest'

import { AvatarUploadError } from './avatar-upload-error'
import { avatarService } from './avatarService'

const { getSession, upload } = vi.hoisted(() => ({
	getSession: vi.fn(),
	upload: vi.fn(),
}))

vi.mock('@/lib/supabase/client', () => ({
	supabase: {
		auth: { getSession },
		storage: {
			from: () => ({
				upload,
				getPublicUrl: (path: string) => ({
					data: { publicUrl: `https://storage.test/${path}` },
				}),
			}),
		},
	},
}))

const UID = '3bbf4c7b-e874-49eb-98a5-aaca79dbf5db'
const file = new File(['photo'], 'photo.jpg', { type: 'image/jpeg' })

async function failure(): Promise<AvatarUploadError> {
	const error = await avatarService.upload(file).catch(caught => caught)
	expect(error).toBeInstanceOf(AvatarUploadError)
	return error
}

describe('ui-pass lote 17: why the avatar upload failed', () => {
	beforeEach(() => {
		getSession.mockReset()
		upload.mockReset()
		getSession.mockResolvedValue({
			data: { session: { user: { id: UID } } },
		})
	})

	it('says the session ended, and asks Storage nothing', async () => {
		getSession.mockResolvedValue({ data: { session: null } })
		const error = await failure()
		expect(error.reason).toBe('session-ended')
		expect(upload).not.toHaveBeenCalled()
	})

	it('says Storage did not store the file, keeping its error for the logs', async () => {
		const refusal = {
			message: 'The object exceeded the maximum allowed size',
			status: 413,
		}
		upload.mockResolvedValue({ data: null, error: refusal })
		const error = await failure()
		expect(error.reason).toBe('not-stored')
		expect(error.message).not.toContain(refusal.message)
		expect(error.cause).toBe(refusal)
	})

	it('writes the file into the member’s folder and returns its address', async () => {
		upload.mockResolvedValue({ data: { path: 'x' }, error: null })
		const stored = await avatarService.upload(file)
		expect(stored.path).toMatch(new RegExp(`^${UID}/\\d+\\.jpg$`))
		expect(stored.publicUrl).toBe(`https://storage.test/${stored.path}`)
		expect(upload).toHaveBeenCalledWith(stored.path, file, {
			contentType: 'image/jpeg',
			cacheControl: '31536000',
			upsert: false,
		})
	})
})
