'use client'

import type { WeightUnit } from '@sunsteel/contracts'
import { Loader2, MapPin, Plus, Trash2 } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useEffect, useRef, useState } from 'react'

import { EmptyModule } from '@/components/layout/empty-module'
import { Explanation } from '@/components/layout/explanation'
import { InlineError } from '@/components/layout/inline-error'
import { LoadingRows } from '@/components/layout/loading-rows'
import { PlanLimitNote } from '@/components/layout/locked-module'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useToast } from '@/components/ui/toast'
import { useApiErrorMessage } from '@/hooks/use-api-error-message'
import { usePlanLimit } from '@/lib/api/hooks/useBilling'
import {
	useReplaceTrainingLocations,
	useTrainingLocations,
} from '@/lib/api/hooks/useTrainingLocations'
import { sanitizeDecimalInput } from '@/lib/utils/decimal-input'
import {
	buildTrainingLocationsRequest,
	convertTrainingLocationDrafts,
	createPlatePairDraft,
	createTrainingLocationDraft,
	type TrainingLocationDraft,
	trainingLocationsToDrafts,
} from '@/lib/utils/training-location-preferences'
import { getWeightUnitLabel } from '@/lib/utils/weight-unit'

interface TrainingLocationPreferencesCardProps {
	weightUnit: WeightUnit
}

export const TrainingLocationPreferencesCard = ({
	weightUnit,
}: TrainingLocationPreferencesCardProps) => {
	const errorText = useApiErrorMessage()
	const tError = useTranslations('core.appError')
	const t = useTranslations('settings.trainingLocations')
	const tBilling = useTranslations('billing.limits')
	// BILL-02: past the plan's limit every location is kept, and none is added.
	const locationLimit = usePlanLimit('TRAINING_LOCATIONS')
	const maxLocations = Math.min(locationLimit ?? 10, 10)
	const {
		data: locations,
		isLoading,
		isFetching,
		error,
		refetch,
	} = useTrainingLocations()
	const replaceLocations = useReplaceTrainingLocations()
	const { push } = useToast()
	const [drafts, setDrafts] = useState<TrainingLocationDraft[]>([])
	const [formError, setFormError] = useState<string | null>(null)
	const weightUnitRef = useRef(weightUnit)

	useEffect(() => {
		if (locations) {
			setDrafts(trainingLocationsToDrafts(locations, weightUnitRef.current))
			setFormError(null)
		}
	}, [locations])

	useEffect(() => {
		const previousUnit = weightUnitRef.current
		if (previousUnit === weightUnit) return
		setDrafts(current =>
			convertTrainingLocationDrafts(current, previousUnit, weightUnit),
		)
		weightUnitRef.current = weightUnit
	}, [weightUnit])

	const updateLocation = (
		key: string,
		update: (location: TrainingLocationDraft) => TrainingLocationDraft,
	) => {
		setDrafts(current =>
			current.map(location =>
				location.key === key ? update(location) : location,
			),
		)
		setFormError(null)
	}

	const addLocation = () => {
		setDrafts(current => [
			...current,
			createTrainingLocationDraft(weightUnit, current.length, t),
		])
		setFormError(null)
	}

	const removeLocation = (key: string) => {
		setDrafts(current => {
			const remaining = current.filter(location => location.key !== key)
			if (
				remaining.length > 0 &&
				!remaining.some(location => location.isDefault)
			) {
				return remaining.map((location, index) => ({
					...location,
					isDefault: index === 0,
				}))
			}
			return remaining
		})
		setFormError(null)
	}

	const makeDefault = (key: string) => {
		setDrafts(current =>
			current.map(location => ({
				...location,
				isDefault: location.key === key,
			})),
		)
		setFormError(null)
	}

	const save = () => {
		try {
			const request = buildTrainingLocationsRequest(drafts, weightUnit, t)
			setFormError(null)
			replaceLocations.mutate(request, {
				onSuccess: () => {
					push({
						title: t('savedTitle'),
						description: t('savedDescription'),
						variant: 'success',
					})
				},
				onError: mutationError => {
					setFormError(errorText(mutationError, tError('fallbackMessage')))
				},
			})
		} catch (validationError) {
			setFormError(
				validationError instanceof Error
					? validationError.message
					: t('error.fallback'),
			)
		}
	}

	return (
		<Card>
			<CardHeader className="gap-3 sm:flex-row sm:items-start sm:justify-between">
				<div className="space-y-1.5">
					<CardTitle className="flex items-center gap-2">
						<MapPin className="h-4 w-4 text-ink-3" aria-hidden />
						{t('title')}
					</CardTitle>
					<Explanation summary={t('descriptionSummary')}>
						<p>{t('description')}</p>
					</Explanation>
				</div>
				<Button
					type="button"
					variant="outline"
					onClick={addLocation}
					disabled={isLoading || drafts.length >= maxLocations}
				>
					<Plus aria-hidden className="mr-2 h-4 w-4" />
					{t('add')}
				</Button>
			</CardHeader>
			<CardContent className="space-y-4">
				{locationLimit != null && drafts.length >= locationLimit ? (
					<PlanLimitNote>{tBilling('TRAINING_LOCATIONS')}</PlanLimitNote>
				) : null}
				{isLoading ? (
					// ui-pass lote 11 (component 18): the loading takes the height of
					// the empty state, which is what a member with no locations sees
					// next. Two rows were 122px against its 126-146 (lote 10), and no
					// one height fits every width and language, so the empty state
					// itself, out of sight and out of the accessibility tree, holds
					// the space under the rows. One column the card's width
					// (`grid-cols-1`): an auto column grew to the rows' 288px bars,
					// so at 320 they ran 56px past the card.
					<div className="grid grid-cols-1">
						<div
							aria-hidden
							className="invisible col-start-1 row-start-1 space-y-4"
						>
							<EmptyModule
								title={t('emptyTitle')}
								description={t('emptyBody')}
							/>
							<div className="flex justify-end">
								<Button asChild className="min-w-40">
									<span>{t('save')}</span>
								</Button>
							</div>
						</div>
						<LoadingRows
							rows={2}
							label={t('loading')}
							className="col-start-1 row-start-1 self-start"
						/>
					</div>
				) : error ? (
					<InlineError
						title={t('loadFailed')}
						onRetry={() => void refetch()}
						retrying={isFetching}
					/>
				) : (
					<>
						{drafts.length === 0 ? (
							// ui-pass lote 10 (component 11): the design system's empty state
							// (§28.6), not a dashed box of its own.
							<EmptyModule
								title={t('emptyTitle')}
								description={t('emptyBody')}
							/>
						) : null}

						{drafts.map((location, locationIndex) => (
							<section
								key={location.key}
								className="space-y-4 rounded-none border border-rule-faint bg-surface-sunk p-4"
							>
								<div className="flex flex-wrap items-end gap-3">
									<div className="min-w-48 flex-1 space-y-2">
										<Label htmlFor={`location-${location.key}`}>
											{t('locationName')}
										</Label>
										<Input
											id={`location-${location.key}`}
											value={location.name}
											maxLength={80}
											onChange={event =>
												updateLocation(location.key, current => ({
													...current,
													name: event.target.value,
												}))
											}
										/>
									</div>
									<div className="space-y-2">
										<Label htmlFor={`bar-${location.key}`}>
											{t('barWeight', { unit: getWeightUnitLabel(weightUnit) })}
										</Label>
										<Input
											id={`bar-${location.key}`}
											className="max-w-[var(--field-max)]"
											type="text"
											inputMode="decimal"
											autoComplete="off"
											value={location.barWeight}
											onChange={event =>
												updateLocation(location.key, current => ({
													...current,
													barWeight: sanitizeDecimalInput(event.target.value),
												}))
											}
										/>
									</div>
									<label className="type-body-sm flex h-11 items-center gap-2 rounded-sm border border-rule bg-surface px-3 text-foreground md:h-10">
										<input
											type="radio"
											className="accent-[color:var(--primary)]"
											name="default-training-location"
											checked={location.isDefault}
											onChange={() => makeDefault(location.key)}
										/>
										{t('default')}
									</label>
									<Button
										type="button"
										variant="ghost"
										size="icon"
										aria-label={t('removeLocation', {
											name:
												location.name ||
												t('locationFallback', { number: locationIndex + 1 }),
										})}
										onClick={() => removeLocation(location.key)}
									>
										<Trash2 aria-hidden className="h-4 w-4 text-destructive" />
									</Button>
								</div>

								<div className="space-y-2">
									<Label htmlFor={`equipment-${location.key}`}>
										{t('equipment')}
									</Label>
									<Input
										id={`equipment-${location.key}`}
										value={location.equipment}
										placeholder={t('equipmentPlaceholder')}
										onChange={event =>
											updateLocation(location.key, current => ({
												...current,
												equipment: event.target.value,
											}))
										}
									/>
									<p className="type-body-sm text-ink-3">
										{t('equipmentHint')}
									</p>
								</div>

								<div className="space-y-3">
									<div className="flex items-center justify-between gap-3">
										<div>
											<p className="type-panel text-foreground">
												{t('platePairs')}
											</p>
											<p className="type-body-sm text-ink-3">
												{t('platePairsHint')}
											</p>
										</div>
										<Button
											type="button"
											variant="outline"
											size="sm"
											disabled={location.availablePlatePairs.length >= 20}
											onClick={() =>
												updateLocation(location.key, current => ({
													...current,
													availablePlatePairs: [
														...current.availablePlatePairs,
														createPlatePairDraft(weightUnit),
													],
												}))
											}
										>
											<Plus aria-hidden className="mr-2 h-4 w-4" />
											{t('addPlate')}
										</Button>
									</div>

									{location.availablePlatePairs.map(plate => (
										<div
											key={plate.key}
											className="flex flex-wrap items-end gap-3"
										>
											<div className="space-y-2">
												<Label htmlFor={`plate-weight-${plate.key}`}>
													{t('plate', { unit: getWeightUnitLabel(weightUnit) })}
												</Label>
												<Input
													id={`plate-weight-${plate.key}`}
													className="max-w-[var(--field-max)]"
													type="text"
													inputMode="decimal"
													autoComplete="off"
													value={plate.weight}
													onChange={event =>
														updateLocation(location.key, current => ({
															...current,
															availablePlatePairs:
																current.availablePlatePairs.map(currentPlate =>
																	currentPlate.key === plate.key
																		? {
																				...currentPlate,
																				weight: sanitizeDecimalInput(
																					event.target.value,
																				),
																			}
																		: currentPlate,
																),
														}))
													}
												/>
											</div>
											<div className="space-y-2">
												<Label htmlFor={`plate-count-${plate.key}`}>
													{t('pairs')}
												</Label>
												<Input
													id={`plate-count-${plate.key}`}
													className="max-w-[var(--field-max)]"
													type="number"
													min="1"
													max="20"
													step="1"
													value={plate.pairCount}
													onChange={event =>
														updateLocation(location.key, current => ({
															...current,
															availablePlatePairs:
																current.availablePlatePairs.map(currentPlate =>
																	currentPlate.key === plate.key
																		? {
																				...currentPlate,
																				pairCount: event.target.value,
																			}
																		: currentPlate,
																),
														}))
													}
												/>
											</div>
											<Button
												type="button"
												variant="ghost"
												size="icon"
												aria-label={t('removePlate')}
												onClick={() =>
													updateLocation(location.key, current => ({
														...current,
														availablePlatePairs:
															current.availablePlatePairs.filter(
																currentPlate => currentPlate.key !== plate.key,
															),
													}))
												}
											>
												<Trash2
													aria-hidden
													className="h-4 w-4 text-destructive"
												/>
											</Button>
										</div>
									))}
								</div>
							</section>
						))}

						{formError ? (
							<p className="type-body-sm text-destructive" role="alert">
								{formError}
							</p>
						) : null}

						<div className="flex justify-end">
							<Button
								type="button"
								onClick={save}
								disabled={replaceLocations.isPending}
								className="min-w-40"
							>
								{replaceLocations.isPending ? (
									<Loader2 aria-hidden className="mr-2 h-4 w-4 animate-spin" />
								) : null}
								{t('save')}
							</Button>
						</div>
					</>
				)}
			</CardContent>
		</Card>
	)
}
