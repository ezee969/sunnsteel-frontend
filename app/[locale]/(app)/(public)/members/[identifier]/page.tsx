'use client'

import { useParams } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { useEffect, useState } from 'react'

import { LoadingRows } from '@/components/layout/loading-rows'
import { RouteError } from '@/components/layout/RouteError'
import { Button } from '@/components/ui/button'
import { ProfileView } from '@/features/profile/profile-view'
import { ProfileBodyProgress } from '@/features/progress/body-progress'
import { useSharedProfile } from '@/lib/api/hooks/useSharedProfile'
import { HttpError } from '@/lib/api/services/httpClient'
import { visitorUnits } from '@/lib/utils/visitor-units'

export default function SharedProfilePage() {
	const t = useTranslations('core.memberProfile')
	const tTitles = useTranslations('shell.titles')

	const params = useParams<{ identifier: string }>()
	const identifier = params?.identifier || ''
	const {
		data: profile,
		error,
		isLoading,
		refetch,
	} = useSharedProfile(identifier)
	// UX-26: a signed-out visitor's units come from their browser's region,
	// read after mount so the static page and the first render agree.
	const [units, setUnits] = useState(() => visitorUnits([]))
	useEffect(() => {
		setUnits(visitorUnits(navigator.languages ?? [navigator.language]))
	}, [])

	if (isLoading) {
		// The visible title is the member's name, which is what loads, so the
		// page's h1 is the section's name, for screen readers only (ui-pass
		// lote 11).
		return (
			<>
				<h1 className="sr-only">{tTitles('profile')}</h1>
				<LoadingRows label={tTitles('profile')} />
			</>
		)
	}

	if (!profile) {
		const isNotFound = error instanceof HttpError && error.status === 404
		return (
			// §27.6: a whole page that fails is RouteError, not a centred stack.
			// The public layout holds the first screen (ui-pass lote 15), so the
			// footer does not move when the error replaces the loading state.
			<RouteError
				title={isNotFound ? t('notFoundTitle') : t('loadErrorTitle')}
				description={
					isNotFound ? t('notFoundDescription') : t('loadErrorDescription')
				}
			>
				{!isNotFound ? (
					<Button onClick={() => refetch()}>{t('tryAgain')}</Button>
				) : null}
			</RouteError>
		)
	}

	return (
		<ProfileView
			variant="member"
			profile={profile}
			weightUnit={units.weightUnit}
			lengthUnit={units.lengthUnit}
			bodyProgress={
				<ProfileBodyProgress
					source={{ kind: 'public', identifier: profile.username }}
					weightUnit={units.weightUnit}
					lengthUnit={units.lengthUnit}
				/>
			}
		/>
	)
}
