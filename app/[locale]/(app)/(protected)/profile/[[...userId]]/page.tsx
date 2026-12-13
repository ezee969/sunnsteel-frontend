'use client'

import { useParams, useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { type ReactNode, useEffect } from 'react'

import { LoadingRows } from '@/components/layout/loading-rows'
import { RouteError } from '@/components/layout/RouteError'
import { Button } from '@/components/ui/button'
import { MemberActivity } from '@/features/profile/member-activity'
import { ProfileView } from '@/features/profile/profile-view'
import { RelationshipListsView } from '@/features/profile/relationship-lists-view'
import { TrainingPartnerAction } from '@/features/profile/training-partner-action'
import { TrainingPartnerSharedSections } from '@/features/profile/training-partner-shared-sections'
import { ProfileBodyProgress } from '@/features/progress/body-progress'
import { MemberRoutineView } from '@/features/routines/components/MemberRoutineView'
import { useFollowUser } from '@/lib/api/hooks/useFollowUser'
import { usePublicUser } from '@/lib/api/hooks/usePublicUser'
import { useTrainingPartners } from '@/lib/api/hooks/useTrainingPartners'
import { useUnfollowUser } from '@/lib/api/hooks/useUnfollowUser'
import { useUser } from '@/lib/api/hooks/useUser'
import {
	useWorkoutProgress,
	useWorkoutStats,
} from '@/lib/api/hooks/useWorkoutSession'
import { HttpError } from '@/lib/api/services/http-error'
import { awaitsFirstAnswer } from '@/lib/utils/first-answer'
import {
	getRelationshipListHref,
	parseRelationshipListKind,
} from '@/lib/utils/relationships'
import { parseProfileRoutineId } from '@/lib/utils/routine-sharing'
import { normalizeUsername } from '@/lib/utils/username'

function getRelationshipHrefs(username: string) {
	return {
		followers: getRelationshipListHref(username, 'followers'),
		following: getRelationshipListHref(username, 'following'),
	}
}

export default function ProfilePage() {
	const t = useTranslations('social.profilePage')
	const tMember = useTranslations('core.memberProfile')
	const params = useParams<{ userId?: string[] }>()
	const segments = Array.isArray(params?.userId) ? params.userId : []
	const routeIdentifier = segments[0]
	// `/profile/<identifier>/<followers|following|mutuals>` (SOC-02). Any other
	// sub-path is not a page, rather than a silent alias of the profile.
	const relationshipKind = parseRelationshipListKind(segments[1])
	// `/profile/<identifier>/routines/<routineId>` (PROF-08/ROUT-05): one of
	// that member's routines, read under the same ROUT-04 rule as anywhere else.
	const profileRoutineId = parseProfileRoutineId(segments)
	const isUnknownSubpath =
		segments.length > 3 ||
		(segments.length === 3 && !profileRoutineId) ||
		(segments.length === 2 && !relationshipKind)
	const { user: viewer, isLoading: isViewerLoading } = useUser()
	const isOwnByRoute =
		!routeIdentifier ||
		Boolean(
			viewer &&
			(routeIdentifier === viewer.id ||
				normalizeUsername(routeIdentifier) === viewer.username),
		)
	const publicProfileIdentifier = isUnknownSubpath
		? ''
		: isOwnByRoute
			? viewer?.username || ''
			: routeIdentifier || ''
	const {
		data: publicUser,
		isLoading: isPublicLoading,
		isError: isPublicError,
		error: publicError,
		isFetching: isPublicFetching,
		refetch: refetchPublic,
	} = usePublicUser(publicProfileIdentifier)
	// Both are viewer-scoped endpoints, so the numbers they return only ever
	// describe the signed-in user -- they are rendered on your own profile only.
	const { data: progress } = useWorkoutProgress()
	const { data: stats } = useWorkoutStats()
	const targetUserId = publicUser?.id || ''
	const followMutation = useFollowUser(targetUserId, routeIdentifier || '')
	const unfollowMutation = useUnfollowUser(targetUserId, routeIdentifier || '')

	if (isUnknownSubpath) {
		return <ProfileNotFound title={t('pageNotFound')} />
	}

	if (isViewerLoading || isPublicLoading) {
		return <ProfileLoading />
	}

	if (!viewer) {
		return (
			<div className="flex h-full items-center justify-center">
				<p className="text-muted-foreground">{t('notAuthenticated')}</p>
			</div>
		)
	}

	if (isOwnByRoute) {
		// Your own routine already has a page, with its editing and sharing
		// controls; the shared view would be a worse copy of it.
		if (profileRoutineId) {
			return <OwnRoutineRedirect routineId={profileRoutineId} />
		}
		if (relationshipKind) {
			return (
				<RelationshipListsView
					profile={viewer}
					kind={relationshipKind}
					viewerId={viewer.id}
					isOwn
					profileHref="/profile"
				/>
			)
		}
		return (
			<ProfileView
				variant="owner"
				profile={viewer}
				progress={progress}
				stats={stats}
				featuredItems={publicUser?.featuredItems}
				achievements={publicUser?.achievements}
				// A background re-read that fails keeps what was read; only a profile
				// read that never answered says it failed.
				publicReadFailed={
					isPublicError && !publicUser
						? {
								onRetry: () => void refetchPublic(),
								retrying: isPublicFetching,
							}
						: undefined
				}
				weightUnit={viewer.weightUnit}
				lengthUnit={viewer.lengthUnit ?? 'CM'}
				relationshipHrefs={getRelationshipHrefs(viewer.username)}
				bodyProgress={
					<ProfileBodyProgress
						source={{ kind: 'own' }}
						weightUnit={viewer.weightUnit}
						lengthUnit={viewer.lengthUnit ?? 'CM'}
					/>
				}
			/>
		)
	}

	if (!publicUser) {
		// ui-pass lote 15: as the public profile says it, a member who does not
		// exist apart from a read that failed, which offers Try again (§27.6).
		const isNotFound =
			publicError instanceof HttpError && publicError.status === 404
		return (
			<RouteError
				title={
					isNotFound ? tMember('notFoundTitle') : tMember('loadErrorTitle')
				}
				description={
					isNotFound
						? tMember('notFoundDescription')
						: tMember('loadErrorDescription')
				}
			>
				{!isNotFound ? (
					<Button onClick={() => void refetchPublic()}>
						{tMember('tryAgain')}
					</Button>
				) : null}
			</RouteError>
		)
	}

	if (profileRoutineId) {
		return (
			<MemberRoutineView
				identifier={publicUser.username}
				routineId={profileRoutineId}
				profileHref={`/profile/${encodeURIComponent(publicUser.username)}`}
			/>
		)
	}

	if (relationshipKind) {
		return (
			<RelationshipListsView
				profile={publicUser}
				kind={relationshipKind}
				viewerId={viewer.id}
				isOwn={false}
				profileHref={`/profile/${encodeURIComponent(publicUser.username)}`}
			/>
		)
	}

	const onFollowToggle = () => {
		if (publicUser.isFollowedByMe) {
			unfollowMutation.mutate()
			return
		}
		followMutation.mutate()
	}

	return (
		<AfterPartnerships>
			<ProfileView
				variant="member"
				profile={publicUser}
				weightUnit={viewer.weightUnit}
				lengthUnit={viewer.lengthUnit ?? 'CM'}
				isMutating={followMutation.isPending || unfollowMutation.isPending}
				onFollowToggle={onFollowToggle}
				relationshipHrefs={getRelationshipHrefs(publicUser.username)}
				trainingPartnerAction={<TrainingPartnerAction member={publicUser} />}
				bodyProgress={
					<ProfileBodyProgress
						source={{ kind: 'member', identifier: publicUser.username }}
						weightUnit={viewer.weightUnit}
						lengthUnit={viewer.lengthUnit ?? 'CM'}
					/>
				}
				trainingPartnerContent={
					<TrainingPartnerSharedSections
						memberId={publicUser.id}
						identifier={publicUser.username}
					/>
				}
				activity={
					<MemberActivity
						identifier={publicUser.username}
						weightUnit={viewer.weightUnit}
					/>
				}
			/>
		</AfterPartnerships>
	)
}

/**
 * The visible title is the member's name, which is what loads, so the page's
 * h1 is the section's name, for screen readers only (ui-pass lote 11).
 */
function ProfileLoading() {
	const tTitles = useTranslations('shell.titles')
	return (
		<>
			<h1 className="sr-only">{tTitles('profile')}</h1>
			<LoadingRows label={tTitles('profile')} />
		</>
	)
}

/**
 * ui-pass lote 15: another member's profile appears once the partnership read
 * its action reads has answered (lote 14's rule; the same query, so no new
 * read). The action used to arrive as two buttons where one waited, and the
 * row they wrapped into pushed the page (CLS 0.064 at 390, 0.061 at 1440).
 */
function AfterPartnerships({ children }: { children: ReactNode }) {
	const partnerships = useTrainingPartners()
	if (awaitsFirstAnswer(partnerships)) return <ProfileLoading />
	return children
}

function OwnRoutineRedirect({ routineId }: { routineId: string }) {
	const tTitles = useTranslations('shell.titles')
	const router = useRouter()
	useEffect(() => {
		router.replace(`/routines/${routineId}`)
	}, [router, routineId])
	return <LoadingRows label={tTitles('profile')} />
}

function ProfileNotFound({ title }: { title: string }) {
	const t = useTranslations('social.profilePage')
	// §27.6: a whole page that fails is RouteError, not a centred stack.
	return (
		<RouteError title={title} description={t('checkUsername')}>
			{null}
		</RouteError>
	)
}
