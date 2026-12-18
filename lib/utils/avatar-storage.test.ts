import { describe, expect, it, vi } from 'vitest'

import { translatorFor } from '@/i18n/translator'
import { AvatarUploadError } from '@/lib/api/services/avatar-upload-error'
import { HttpError } from '@/lib/api/services/http-error'

import {
	AVATAR_MAX_PX,
	avatarObjectPath,
	avatarOutputSize,
	avatarUploadErrorText,
	staleAvatarPaths,
} from './avatar-storage'

const UID = '3bbf4c7b-e874-49eb-98a5-aaca79dbf5db'

describe('PROF-01 avatar storage', () => {
	it('puts every upload in the folder named after the auth uid', () => {
		expect(avatarObjectPath(UID, 1790159431974)).toBe(
			`${UID}/1790159431974.jpg`,
		)
		const [folder, name] = avatarObjectPath(UID).split('/')
		expect(folder).toBe(UID)
		expect(name).toMatch(/^\d+\.jpg$/)
	})

	it('lists the older files of the folder for removal, never the new one', () => {
		const keep = `${UID}/3.jpg`
		expect(staleAvatarPaths(UID, ['1.jpg', '2.jpg', '3.jpg'], keep)).toEqual([
			`${UID}/1.jpg`,
			`${UID}/2.jpg`,
		])
		expect(staleAvatarPaths(UID, ['3.jpg'], keep)).toEqual([])
	})

	it('scales a large crop down to the cap and never scales a small one up', () => {
		expect(avatarOutputSize(3024, 3024)).toEqual({
			width: AVATAR_MAX_PX,
			height: AVATAR_MAX_PX,
		})
		expect(avatarOutputSize(2000, 1000)).toEqual({ width: 512, height: 256 })
		expect(avatarOutputSize(300, 300)).toEqual({ width: 300, height: 300 })
	})
})

describe('ui-pass lote 17: what a photo that was not stored says', () => {
	const en = translatorFor('en', 'settings.profilePage')
	const es = translatorFor('es', 'settings.profilePage')
	const otherwise = vi.fn(() => 'the API error, in words')

	it("says a device with no session in the member's language", () => {
		const ended = new AvatarUploadError('session-ended', 401)
		expect(avatarUploadErrorText(ended, en, otherwise)).toBe(
			'Your session has ended. Sign in again to change your photo.',
		)
		expect(avatarUploadErrorText(ended, es, otherwise)).toBe(
			'Tu sesión terminó. Inicia sesión de nuevo para cambiar tu foto.',
		)
	})

	it('keeps only the title when Storage did not store the file', () => {
		for (const t of [en, es]) {
			expect(
				avatarUploadErrorText(
					new AvatarUploadError('not-stored', 413),
					t,
					otherwise,
				),
			).toBe('')
			expect(
				avatarUploadErrorText(
					new AvatarUploadError('not-stored'),
					t,
					otherwise,
				),
			).toBe('')
		}
		expect(otherwise).not.toHaveBeenCalled()
	})

	it('leaves any other failure, such as the profile update, to the API words', () => {
		const refused = new HttpError('Forbidden', 403)
		expect(avatarUploadErrorText(refused, en, otherwise)).toBe(
			'the API error, in words',
		)
		expect(otherwise).toHaveBeenCalledWith(refused)
	})
})
