import {
	type RankTitleStyle,
	rankTitleStyleFor,
	type UserProfile,
} from '@sunsteel/contracts'
import { useMutation, useQueryClient } from '@tanstack/react-query'

import { useUser } from '@/lib/api/hooks/useUser'
import { userService } from '@/lib/api/services/userService'

/**
 * ACH-13: the style the signed-in member reads their own rank titles in --
 * their choice, else the one their sex suggests (contracts'
 * `rankTitleStyleFor` as the owner). Neutral until the profile has arrived.
 */
export function useOwnRankTitleStyle(): RankTitleStyle {
	const { user } = useUser()
	return ownRankTitleStyle(user)
}

export function ownRankTitleStyle(
	user: Pick<UserProfile, 'rankTitleStyle' | 'sex'> | undefined,
): RankTitleStyle {
	if (!user) return 'NEUTRAL'
	return rankTitleStyleFor({
		stored: user.rankTitleStyle,
		sex: user.sex,
		sexShownToEveryone: false,
		viewerIsOwner: true,
	})
}

/**
 * ACH-13: store the account's rank title style. Profiles carry the style
 * other viewers read, so the member's own profile reads are refreshed too.
 */
export function useUpdateRankTitleStyle() {
	const queryClient = useQueryClient()
	return useMutation<UserProfile, Error, RankTitleStyle>({
		mutationFn: rankTitleStyle =>
			userService.updateRankTitleStyle({ rankTitleStyle }),
		onSuccess: profile => {
			queryClient.setQueryData(['user'], profile)
			void queryClient.invalidateQueries({ queryKey: ['users', 'public'] })
		},
	})
}
