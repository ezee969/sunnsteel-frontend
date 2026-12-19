'use client'

import {
	type LengthUnit,
	PROFILE_BIO_MAX_LENGTH,
	PROFILE_LOCATION_MAX_LENGTH,
	WEIGHT_UNITS,
	type WeightUnit,
} from '@sunsteel/contracts'
import { Camera, Loader2 } from 'lucide-react'
import Link from 'next/link'
import { useTranslations } from 'next-intl'
import React, { useEffect, useRef, useState } from 'react'

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from '@/components/ui/card'
import { ImageCropper } from '@/components/ui/image-cropper'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { useToast } from '@/components/ui/toast'
import { FeaturedRecordsSettingsCard } from '@/features/settings/featured-records-settings-card'
import { RankTitlesCard } from '@/features/settings/rank-titles-card'
import { SettingsTab } from '@/features/settings/settings-tab'
import { TrainingIdentitySettingsCard } from '@/features/settings/training-identity-settings-card'
import { useApiErrorMessage } from '@/hooks/use-api-error-message'
import { useHashForward } from '@/hooks/use-hash-forward'
import { useWeightUnit } from '@/hooks/use-weight-unit'
import { useUpdateUser } from '@/lib/api/hooks/useUpdateUser'
import { useUploadAvatar } from '@/lib/api/hooks/useUploadAvatar'
import { useUser } from '@/lib/api/hooks/useUser'
import { avatarUploadErrorText } from '@/lib/utils/avatar-storage'
import { sanitizeDecimalInput } from '@/lib/utils/decimal-input'
import { returnLostFocus } from '@/lib/utils/focus-return'
import {
	convertHeightDraft,
	type HeightDraft,
	heightDraft,
	heightFromDraft,
	isLengthUnit,
} from '@/lib/utils/length-unit'
import { logger } from '@/lib/utils/logger'
import { localDateKey } from '@/lib/utils/schedule-week'
import { privacySettingHref } from '@/lib/utils/settings-anchor'
import { SETTINGS_HASH_RULES } from '@/lib/utils/settings-tabs'
import {
	getUsernameValidationError,
	normalizeUsername,
} from '@/lib/utils/username'
import { formatWeightInput, parseWeightInput } from '@/lib/utils/weight-unit'

const isWeightUnit = (value: string): value is WeightUnit =>
	(WEIGHT_UNITS as readonly string[]).includes(value)

interface SettingsFormData {
	username: string
	name: string
	lastName: string
	bio: string
	location: string
	age: string
	sex: string
	weight: string
	height: HeightDraft
	weightUnit: WeightUnit
	lengthUnit: LengthUnit
}

/**
 * Settings › Profile (UX-12): the picture, the profile form with its one
 * Save, training identity and featured accomplishments. An old `/settings#…`
 * link to a card that moved is sent to its tab before anything renders.
 */
export default function SettingsProfilePage() {
	const errorText = useApiErrorMessage()
	const t = useTranslations('settings.profilePage')
	const tUsername = useTranslations('settings.username')
	const forwarding = useHashForward(SETTINGS_HASH_RULES)
	const { user } = useUser()
	// The saved unit, not the form's unsaved choice: featured records are
	// shown as the profile shows them.
	const savedWeightUnit = useWeightUnit()
	const updateUserMutation = useUpdateUser()
	const { push } = useToast()

	const [formData, setFormData] = useState<SettingsFormData>({
		username: '',
		name: '',
		lastName: '',
		bio: '',
		location: '',
		age: '',
		sex: '',
		weight: '',
		height: heightDraft(null, 'CM'),
		weightUnit: 'KG',
		lengthUnit: 'CM',
	})

	const [avatarUrl, setAvatarUrl] = useState('')
	const uploadAvatar = useUploadAvatar()
	const uploading = uploadAvatar.isPending
	const avatarInputRef = useRef<HTMLInputElement>(null)
	const changePhotoRef = useRef<HTMLButtonElement>(null)

	const [cropperOpen, setCropperOpen] = useState(false)
	const [selectedImageSrc, setSelectedImageSrc] = useState<string | null>(null)
	const returnFocus = useRef(false)

	// ui-pass lote 18: the cropper has no trigger of its own, so closing it,
	// any way, handed focus back to nothing and the next Tab started at the top
	// of the page. Once it has closed, focus goes back to "Change photo": at
	// once, or when the upload ends, since the button is disabled while the
	// photo uploads. Focus the member moved somewhere else stays there.
	useEffect(() => {
		if (cropperOpen) {
			returnFocus.current = true
			return
		}
		if (!returnFocus.current || uploading) return
		returnFocus.current = false
		returnLostFocus(changePhotoRef.current)
	}, [cropperOpen, uploading])

	useEffect(() => {
		if (user) {
			setFormData({
				username: user.username || '',
				name: user.name || '',
				lastName: user.lastName || '',
				bio: user.bio || '',
				location: user.location || '',
				age: user.age ? String(user.age) : '',
				sex: user.sex || '',
				weight: formatWeightInput(user.weight, user.weightUnit),
				height: heightDraft(user.height, user.lengthUnit ?? 'CM'),
				weightUnit: user.weightUnit,
				lengthUnit: user.lengthUnit ?? 'CM',
			})
			setAvatarUrl(user.avatarUrl || '')
		}
	}, [user])

	const handleInputChange = (
		e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
	) => {
		const value =
			e.target.name === 'username'
				? e.target.value.replace(/^@/, '').toLowerCase()
				: e.target.name === 'weight'
					? sanitizeDecimalInput(e.target.value)
					: e.target.value
		setFormData(prev => ({ ...prev, [e.target.name]: value }))
	}

	const handleSelectChange = (val: string, name: string) => {
		// No item has an empty value: '' is Radix reporting a change from outside.
		if (val === '') return
		setFormData(prev => ({ ...prev, [name]: val }))
	}

	const handleWeightUnitChange = (weightUnit: string) => {
		// The same '' from Radix as the length unit below: an account in pounds
		// otherwise opened Settings with no unit and saved an empty one.
		if (!isWeightUnit(weightUnit)) return
		setFormData(previous => {
			const currentWeightKg = parseWeightInput(
				previous.weight,
				previous.weightUnit,
			)
			return {
				...previous,
				weightUnit,
				weight: formatWeightInput(currentWeightKg, weightUnit),
			}
		})
	}

	// PREF-04: the height follows the length unit, as the weight follows its
	// unit; an untouched height still saves exactly as stored.
	const handleHeightChange =
		(field: keyof HeightDraft) =>
		(event: React.ChangeEvent<HTMLInputElement>) => {
			const value =
				field === 'feet'
					? event.target.value
					: sanitizeDecimalInput(event.target.value)
			setFormData(previous => ({
				...previous,
				height: { ...previous.height, [field]: value },
			}))
		}

	const handleLengthUnitChange = (lengthUnit: string) => {
		// Radix's Select reports '' when its value changes from outside (the
		// profile arriving with inches); only a real unit is a member's choice.
		if (!isLengthUnit(lengthUnit)) return
		setFormData(previous => ({
			...previous,
			lengthUnit,
			height: convertHeightDraft(
				previous.height,
				previous.lengthUnit,
				lengthUnit,
				user?.height,
			),
		}))
	}

	const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
		try {
			if (!event.target.files || event.target.files.length === 0) {
				return
			}
			const file = event.target.files[0]

			if (file.size > 2 * 1024 * 1024) {
				throw new Error(t('imageTooLarge'))
			}

			if (!file.type.startsWith('image/')) {
				throw new Error(t('imageInvalid'))
			}

			const reader = new FileReader()
			reader.addEventListener('load', () => {
				setSelectedImageSrc(reader.result?.toString() || null)
				setCropperOpen(true)
			})
			reader.readAsDataURL(file)

			// Reset input value so selecting the same file again works
			event.target.value = ''
		} catch (error: unknown) {
			logger.error('Error selecting image:', error)
			// ui-pass lote 12 (I18N-06): the reason in our own words, never an
			// error's text as it arrives.
			const reason = error instanceof Error ? error.message : ''
			push({
				title: t('photoNotChanged'),
				description:
					reason === t('imageTooLarge') || reason === t('imageInvalid')
						? reason
						: t('selectFallback'),
				variant: 'warning',
			})
		}
	}

	const handleCroppedImageUpload = (file: File) => {
		uploadAvatar.mutate(file, {
			onSuccess: profile => {
				setAvatarUrl(profile.avatarUrl || '')
				push({
					title: t('avatarUpdatedTitle'),
					description: t('avatarUpdatedDescription'),
					variant: 'success',
				})
			},
			onError: error => {
				logger.error('Error uploading avatar:', error)
				push({
					title: t('photoNotChanged'),
					description: avatarUploadErrorText(error, t, errorText),
					variant: 'warning',
				})
			},
		})
	}

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault()
		const usernameError = getUsernameValidationError(
			formData.username,
			tUsername,
		)
		if (usernameError) {
			push({
				title: t('chooseUsername'),
				description: usernameError,
				variant: 'warning',
			})
			return
		}
		const originalWeight = formatWeightInput(user?.weight, formData.weightUnit)
		const weightKg =
			formData.weight === originalWeight
				? (user?.weight ?? null)
				: (parseWeightInput(formData.weight, formData.weightUnit) ?? null)
		const heightCm = heightFromDraft(
			formData.height,
			formData.lengthUnit,
			user?.height,
		)
		if (heightCm === undefined) {
			push({
				title: t('profileNotSaved'),
				description: t('heightInvalid'),
				variant: 'warning',
			})
			return
		}
		updateUserMutation.mutate(
			{
				username: normalizeUsername(formData.username),
				name: formData.name,
				lastName: formData.lastName || null,
				bio: formData.bio || null,
				location: formData.location || null,
				age: formData.age ? parseInt(formData.age, 10) : null,
				sex: formData.sex ? (formData.sex as 'MALE' | 'FEMALE') : null,
				weight: weightKg,
				// PROG-12: a changed weight becomes this local date's body measurement.
				localDate: localDateKey(new Date()),
				height: heightCm,
				weightUnit: formData.weightUnit,
				lengthUnit: formData.lengthUnit,
				avatarUrl: avatarUrl || null,
			},
			{
				onSuccess: () => {
					push({
						title: t('successTitle'),
						description: t('profileSaved'),
						variant: 'success',
					})
				},
				onError: err => {
					push({
						title: t('profileNotSaved'),
						description: errorText(err),
						variant: 'warning',
					})
				},
			},
		)
	}

	if (forwarding) return null

	const usernameError = getUsernameValidationError(formData.username, tUsername)

	return (
		<SettingsTab>
			<div className="grid items-start gap-6 lg:grid-cols-[1fr_2fr]">
				<Card>
					<CardHeader>
						<CardTitle>{t('pictureTitle')}</CardTitle>
						<CardDescription>{t('pictureDescription')}</CardDescription>
					</CardHeader>
					<CardContent className="flex flex-col items-center gap-4">
						{/* UX-26: a visible button, where the only way in was hovering
						    the portrait -- unreachable by keyboard, since the file input
						    is hidden, and drawn with a translucent fill. */}
						<div className="relative">
							<Avatar className="h-32 w-32 border border-rule">
								<AvatarImage src={avatarUrl || ''} className="object-cover" />
								<AvatarFallback className="type-numeral bg-surface-sunk text-ink-2">
									{user?.name?.charAt(0)}
								</AvatarFallback>
							</Avatar>
							<input
								ref={avatarInputRef}
								id="avatar-upload"
								type="file"
								accept="image/*"
								className="hidden"
								onChange={handleFileSelect}
								disabled={uploading}
							/>
						</div>
						<Button
							ref={changePhotoRef}
							type="button"
							variant="outline"
							size="sm"
							disabled={uploading}
							onClick={() => avatarInputRef.current?.click()}
						>
							{uploading ? (
								<Loader2 aria-hidden className="size-4 animate-spin" />
							) : (
								<Camera aria-hidden className="size-4" />
							)}
							{t('changePhoto')}
						</Button>
					</CardContent>
				</Card>

				<Card>
					<CardHeader>
						<CardTitle>{t('personalTitle')}</CardTitle>
						<CardDescription>{t('personalDescription')}</CardDescription>
					</CardHeader>
					<CardContent>
						<form onSubmit={handleSubmit} className="space-y-4">
							<div className="space-y-2">
								<Label htmlFor="username">{t('username')}</Label>
								<div className="relative max-w-sm">
									<span
										className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-3"
										aria-hidden
									>
										@
									</span>
									<Input
										id="username"
										name="username"
										value={formData.username}
										onChange={handleInputChange}
										className="pl-8"
										autoCapitalize="none"
										autoCorrect="off"
										spellCheck={false}
										maxLength={30}
										aria-invalid={Boolean(usernameError)}
										aria-describedby="username-help"
										required
									/>
								</div>
								<p
									id="username-help"
									className={`type-body-sm ${
										usernameError ? 'text-destructive' : 'text-ink-3'
									}`}
								>
									{usernameError || t('usernameHelp')}
								</p>
							</div>

							<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
								<div className="space-y-2">
									<Label htmlFor="name">{t('firstName')}</Label>
									<Input
										id="name"
										name="name"
										value={formData.name}
										onChange={handleInputChange}
										required
									/>
								</div>
								<div className="space-y-2">
									<Label htmlFor="lastName">{t('lastName')}</Label>
									<Input
										id="lastName"
										name="lastName"
										value={formData.lastName}
										onChange={handleInputChange}
									/>
								</div>
							</div>

							<div className="space-y-2">
								<Label htmlFor="email">{t('email')}</Label>
								<Input
									id="email"
									type="email"
									value={user?.email || ''}
									disabled
									className="cursor-not-allowed"
								/>
							</div>

							<div className="space-y-2">
								<div className="flex items-baseline justify-between gap-3">
									<Label htmlFor="location">{t('location')}</Label>
									<span className="type-data text-xs text-ink-3">
										{formData.location.length}/{PROFILE_LOCATION_MAX_LENGTH}
									</span>
								</div>
								<Input
									id="location"
									name="location"
									value={formData.location}
									onChange={handleInputChange}
									maxLength={PROFILE_LOCATION_MAX_LENGTH}
									placeholder={t('locationPlaceholder')}
									autoComplete="address-level2"
								/>
								<p className="type-body-sm text-ink-3">
									{t.rich('locationHint', {
										link: chunks => (
											<Link
												href={privacySettingHref('location')}
												className="text-foreground underline underline-offset-4"
											>
												{chunks}
											</Link>
										),
									})}
								</p>
							</div>

							<div className="space-y-2">
								<div className="flex items-baseline justify-between gap-3">
									<Label htmlFor="bio">{t('biography')}</Label>
									<span className="type-data text-xs text-ink-3">
										{formData.bio.length}/{PROFILE_BIO_MAX_LENGTH}
									</span>
								</div>
								<Textarea
									id="bio"
									name="bio"
									value={formData.bio}
									onChange={handleInputChange}
									maxLength={PROFILE_BIO_MAX_LENGTH}
									placeholder={t('bioPlaceholder')}
									className="min-h-28 resize-y"
								/>
								<p className="type-body-sm text-ink-3">{t('bioHint')}</p>
							</div>

							<div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
								<div className="space-y-2">
									<Label htmlFor="age">{t('age')}</Label>
									<Input
										id="age"
										name="age"
										className="max-w-[var(--field-max)]"
										type="number"
										min="10"
										max="120"
										value={formData.age}
										onChange={handleInputChange}
									/>
								</div>

								<div className="space-y-2">
									<Label htmlFor="sex">{t('sex')}</Label>
									<Select
										value={formData.sex}
										onValueChange={val => handleSelectChange(val, 'sex')}
									>
										<SelectTrigger className="w-full">
											<SelectValue placeholder={t('sexPlaceholder')} />
										</SelectTrigger>
										<SelectContent>
											<SelectItem value="MALE">{t('male')}</SelectItem>
											<SelectItem value="FEMALE">{t('female')}</SelectItem>
										</SelectContent>
									</Select>
								</div>
							</div>

							<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
								<div className="space-y-2">
									<Label htmlFor="weight">
										{t('weight', {
											unit: formData.weightUnit === 'LB' ? 'lb' : 'kg',
										})}
									</Label>
									<Input
										id="weight"
										name="weight"
										className="max-w-[var(--field-max)]"
										type="text"
										inputMode="decimal"
										autoComplete="off"
										value={formData.weight}
										onChange={handleInputChange}
									/>
								</div>
								<div className="space-y-2">
									<Label htmlFor="weightUnit">{t('weightUnit')}</Label>
									<Select
										value={formData.weightUnit}
										onValueChange={value => handleWeightUnitChange(value)}
									>
										<SelectTrigger id="weightUnit" className="w-full">
											<SelectValue aria-label={t('weightUnitAria')} />
										</SelectTrigger>
										<SelectContent>
											<SelectItem value="KG">{t('kilograms')}</SelectItem>
											<SelectItem value="LB">{t('pounds')}</SelectItem>
										</SelectContent>
									</Select>
								</div>
								{formData.lengthUnit === 'IN' ? (
									<fieldset className="space-y-2">
										<legend className="type-body-sm leading-none text-ink-3">
											{t('heightImperial')}
										</legend>
										<div className="flex items-center gap-2">
											<Input
												id="height"
												aria-label={t('heightFeet')}
												className="w-20"
												type="number"
												inputMode="numeric"
												min="0"
												step="1"
												value={formData.height.feet}
												onChange={handleHeightChange('feet')}
											/>
											<span aria-hidden className="type-body-sm text-ink-3">
												ft
											</span>
											<Input
												id="heightInches"
												aria-label={t('heightInches')}
												className="w-24"
												type="text"
												inputMode="decimal"
												autoComplete="off"
												value={formData.height.inches}
												onChange={handleHeightChange('inches')}
											/>
											<span aria-hidden className="type-body-sm text-ink-3">
												in
											</span>
										</div>
									</fieldset>
								) : (
									<div className="space-y-2">
										<Label htmlFor="height">{t('height')}</Label>
										<Input
											id="height"
											name="height"
											className="max-w-[var(--field-max)]"
											type="text"
											inputMode="decimal"
											autoComplete="off"
											value={formData.height.cm}
											onChange={handleHeightChange('cm')}
										/>
									</div>
								)}
								<div className="space-y-2">
									<Label htmlFor="lengthUnit">{t('lengthUnit')}</Label>
									<Select
										value={formData.lengthUnit}
										onValueChange={value => handleLengthUnitChange(value)}
									>
										<SelectTrigger
											id="lengthUnit"
											className="w-full"
											aria-describedby="lengthUnitNote"
										>
											<SelectValue aria-label={t('lengthUnitAria')} />
										</SelectTrigger>
										<SelectContent>
											<SelectItem value="CM">{t('centimeters')}</SelectItem>
											<SelectItem value="IN">{t('inches')}</SelectItem>
										</SelectContent>
									</Select>
									<p id="lengthUnitNote" className="type-body-sm text-ink-3">
										{t('lengthUnitNote')}
									</p>
								</div>
							</div>

							<div className="pt-4 flex justify-end">
								<Button
									type="submit"
									disabled={
										updateUserMutation.isPending || Boolean(usernameError)
									}
									className="min-w-[120px]"
								>
									{updateUserMutation.isPending ? (
										<Loader2
											aria-hidden
											className="mr-2 h-4 w-4 animate-spin"
										/>
									) : null}
									{t('save')}
								</Button>
							</div>
						</form>
					</CardContent>
				</Card>
			</div>

			{user ? (
				<TrainingIdentitySettingsCard identity={user.trainingIdentity} />
			) : null}

			{user ? <RankTitlesCard profile={user} /> : null}

			{user ? (
				<FeaturedRecordsSettingsCard
					username={user.username}
					weightUnit={savedWeightUnit}
					accountRoutinesRule={user.privacySettings.routines}
				/>
			) : null}

			<ImageCropper
				open={cropperOpen}
				onOpenChange={setCropperOpen}
				imageSrc={selectedImageSrc}
				onCropComplete={handleCroppedImageUpload}
			/>
		</SettingsTab>
	)
}
