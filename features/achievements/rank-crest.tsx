'use client'

import type { RankTitleStyle } from '@sunsteel/contracts'
import { useId } from 'react'

import { cn } from '@/lib/utils'
import { rankCrestColorClass, rankCrestTier } from '@/lib/utils/rank-identity'

/*
 * Crest geometry, design system §37.3 (which supersedes §19.3's shield). One
 * weight plate at a fixed place in a 24-unit box; each rank adds to it, so
 * the ladder reads from the silhouette alone, in its pigment or in ink-3:
 * Day One the plate as an outline, rank 2 a tinted plate with grip notches,
 * rank 3 a solid plate with a flexed arm cut out, rank 4 a bar and collars
 * behind it, rank 5 wings, rank 6 a coin with a classical profile and an
 * olive crown. Whatever sits behind the plate is cut back from it by a ring,
 * so the plate keeps its own edge. The wing is drawn once and mirrored.
 */
const CX = 12
const CY = 13
const ARM =
	'M8.2 9.2C8.1 8.2 8.9 7.4 9.9 7.4C10.9 7.4 11.6 8.1 11.5 9.1C11.4 9.8 11 10.3 10.6 10.5L10.6 12.6C11.2 11.3 12 10.6 13 10.6C14.2 10.6 15.1 11.5 15.4 12.6L15.5 13.3L15.5 15.9L9.2 15.9C8.6 15.9 8.1 15.4 8.2 14.8L8.5 10.4C8.3 10.1 8.2 9.7 8.2 9.2Z'
const PROFILE =
	'M8.3 18.2C8.4 16.9 9.3 16.1 10.4 15.6L10.6 14C9.7 13.4 9.2 12.4 9.2 11.2C9.2 9.4 10.5 8.1 12.2 8.1C13.7 8.1 14.7 9.1 14.8 10.4L15.6 12.5L14.7 12.8L14.6 13.9C14.5 14.5 14 14.8 13.4 14.7L12.7 14.6L12.7 15.4C14 15.8 15 16.8 15.4 18.2Z'
const WING =
	'M7.6 7.4C5.6 5.6 3.2 4.6 0.8 4.6C1.4 5.8 2.2 6.6 3.2 7L2.4 7.4C3.2 8.3 4.2 8.7 5.2 8.8L4.6 9.3C5.3 10 6 10.4 6.8 10.5Z'
/** The olive crown: five leaves on an arc over the rim, as [x, y, angle]. */
const LEAVES: Array<[number, number, number]> = [
	[8.9, 4.9, -38],
	[10.4, 3.7, -18],
	[12, 3.3, 0],
	[13.6, 3.7, 18],
	[15.1, 4.9, 38],
]

interface RankCrestProps {
	/** The contract's stable rank ID (`INITIATE` … `LAUREATE`). */
	rankId: string
	/**
	 * False for a rank the member does not hold yet (the next rank), which is
	 * drawn in ink-3 rather than its pigment (§19.2 rule 4).
	 */
	reached?: boolean
	/** §37.8: the holder's title style, which picks the palette (Neutral by default). */
	titleStyle?: RankTitleStyle
	className?: string
}

/**
 * The rank crest. Always decorative: every call site prints the rank name
 * beside it, so colour and silhouette never carry the rank alone (§19.2).
 * An ID the ladder does not know renders nothing.
 */
export function RankCrest({
	rankId,
	reached = true,
	titleStyle = 'NEUTRAL',
	className,
}: RankCrestProps) {
	const id = `rank-crest-${useId().replace(/:/g, '')}`
	const tier = rankCrestTier(rankId)
	if (tier < 0) return null

	const behind = tier >= 3

	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			aria-hidden="true"
			focusable="false"
			data-rank={rankId}
			className={cn(
				'size-6 shrink-0',
				rankCrestColorClass(rankId, reached, titleStyle),
				className,
			)}
		>
			<defs>
				{behind ? (
					<mask
						id={`${id}-behind`}
						maskUnits="userSpaceOnUse"
						x="0"
						y="0"
						width="24"
						height="24"
					>
						<rect width="24" height="24" fill="#fff" />
						<circle cx={CX} cy={CY} r="7.9" fill="#000" />
					</mask>
				) : null}
				{tier === 1 ? (
					<mask
						id={`${id}-rim`}
						maskUnits="userSpaceOnUse"
						x="0"
						y="0"
						width="24"
						height="24"
					>
						<rect width="24" height="24" fill="#fff" />
						<rect
							x="10.3"
							y="5.2"
							width="3.4"
							height="1.6"
							rx="0.8"
							fill="#000"
						/>
						<rect
							x="10.3"
							y="19.2"
							width="3.4"
							height="1.6"
							rx="0.8"
							fill="#000"
						/>
					</mask>
				) : null}
				{tier >= 2 ? (
					<mask
						id={`${id}-face`}
						maskUnits="userSpaceOnUse"
						x="0"
						y="0"
						width="24"
						height="24"
					>
						<circle cx={CX} cy={CY} r="7" fill="#fff" />
						<circle
							cx={CX}
							cy={CY}
							r={tier === 5 ? 6.25 : 5.9}
							stroke="#000"
							strokeWidth={0.75}
						/>
						{tier === 5 ? (
							<>
								<path d={PROFILE} fill="#000" />
								<path d="M9.6 10.6L14.4 9.7" stroke="#fff" strokeWidth={0.55} />
							</>
						) : (
							<path d={ARM} fill="#000" transform="translate(0.3 0.8)" />
						)}
					</mask>
				) : null}
			</defs>
			{behind ? (
				<g mask={`url(#${id}-behind)`} fill="currentColor">
					<rect x="1" y="12.2" width="22" height="1.6" rx="0.4" />
					<rect x="2.9" y="10.6" width="1.6" height="4.8" rx="0.3" />
					<rect x="19.5" y="10.6" width="1.6" height="4.8" rx="0.3" />
					{tier >= 4 ? (
						<>
							<path d={WING} />
							<path d={WING} transform="matrix(-1 0 0 1 24 0)" />
						</>
					) : null}
					{tier === 5
						? LEAVES.map(([x, y, angle]) => (
								<ellipse
									key={`${x}-${y}`}
									cx={x}
									cy={y}
									rx="1.15"
									ry="0.55"
									transform={`rotate(${angle} ${x} ${y})`}
								/>
							))
						: null}
				</g>
			) : null}
			{tier === 0 ? (
				<>
					<circle
						cx={CX}
						cy={CY}
						r="6.2"
						stroke="currentColor"
						strokeWidth={1.6}
					/>
					<circle
						cx={CX}
						cy={CY}
						r="1.5"
						stroke="currentColor"
						strokeWidth={1.2}
					/>
				</>
			) : tier === 1 ? (
				<>
					<circle
						cx={CX}
						cy={CY}
						r="5.8"
						fill="currentColor"
						fillOpacity={0.22}
					/>
					<circle
						cx={CX}
						cy={CY}
						r="5.8"
						stroke="currentColor"
						strokeWidth={2.4}
						mask={`url(#${id}-rim)`}
					/>
					<circle cx={CX} cy={CY} r="1.3" fill="currentColor" />
				</>
			) : (
				<circle
					cx={CX}
					cy={CY}
					r="7"
					fill="currentColor"
					mask={`url(#${id}-face)`}
				/>
			)}
		</svg>
	)
}
