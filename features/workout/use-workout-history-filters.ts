import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import {
	useCallback,
	useEffect,
	useLayoutEffect,
	useMemo,
	useRef,
	useState,
} from 'react'

import { useDebounce } from '@/hooks/use-debounce'
import type {
	ListSessionsParams,
	WorkoutSessionListStatus,
} from '@/lib/api/types/workout.type'

export function useWorkoutHistoryFilters() {
	const router = useRouter()
	const pathname = usePathname()
	const search = useSearchParams()

	// Defaults to undefined ("All"), matching both the URL-sync effect below
	// (`setStatus(s ?? undefined)`) and what the Status select renders on a bare
	// URL. It used to default to 'COMPLETED', so the first render queried
	// status=COMPLETED, the sync effect immediately reset it to undefined, and
	// the page fired two requests with two different keys before showing
	// anything. See TD-10.
	const [status, setStatus] = useState<WorkoutSessionListStatus | undefined>(
		() =>
			(search.get('status') as WorkoutSessionListStatus | null) ?? undefined,
	)
	const [routineId, setRoutineId] = useState<string>(
		() => search.get('routineId') ?? '',
	)
	const [from, setFrom] = useState<string>(() => search.get('from') ?? '')
	const [to, setTo] = useState<string>(() => search.get('to') ?? '')
	const [q, setQ] = useState<string>(() => search.get('q') ?? '')
	const [sort, setSort] = useState<NonNullable<ListSessionsParams['sort']>>(
		() =>
			(search.get('sort') as NonNullable<ListSessionsParams['sort']>) ??
			'finishedAt:desc',
	)

	const debouncedQ = useDebounce(q, 250)

	const [isFiltersOpen, setIsFiltersOpen] = useState<boolean>(
		() => search.get('filters') === 'open',
	)
	const hasInitRef = useRef(false)
	const didMountRef = useRef(false)

	// Closed below 768 unless the address says otherwise. Read from the window,
	// not from `useSidebar`: its `isMobile` is false on the first render, and
	// this runs once, so it opened the panel on every phone and the filters
	// filled the first screen. A layout effect, so the panel is already open
	// on the first frame from `md`: opened after it, it pushed the list down.
	useLayoutEffect(() => {
		if (hasInitRef.current) return
		if (!search.has('filters')) {
			setIsFiltersOpen(!window.matchMedia('(max-width: 767px)').matches)
		}
		hasInitRef.current = true
	}, [search])

	useEffect(() => {
		if (!didMountRef.current) {
			didMountRef.current = true
			return
		}
		const s = search.get('status') as WorkoutSessionListStatus | null
		setStatus(s ?? undefined)
		setRoutineId(search.get('routineId') ?? '')
		setFrom(search.get('from') ?? '')
		setTo(search.get('to') ?? '')
		setQ(search.get('q') ?? '')
		setSort(
			(search.get('sort') as NonNullable<ListSessionsParams['sort']>) ??
				'finishedAt:desc',
		)
		setIsFiltersOpen(search.get('filters') === 'open')
	}, [search])

	const isDateInvalid = useMemo(
		() => Boolean(from && to && from > to),
		[from, to],
	)

	const buildParams = useCallback(
		(
			overrides: Partial<{
				status: WorkoutSessionListStatus | undefined
				routineId: string
				from: string
				to: string
				q: string
				sort: NonNullable<ListSessionsParams['sort']>
			}> = {},
		) => {
			const nextStatus = Object.prototype.hasOwnProperty.call(
				overrides,
				'status',
			)
				? overrides.status
				: status
			const nextRoutine = overrides.routineId ?? routineId
			const nextFrom = overrides.from ?? from
			const nextTo = overrides.to ?? to
			const nextQ = overrides.q ?? q
			const nextSort = overrides.sort ?? sort

			const datesValid = !(nextFrom && nextTo && nextFrom > nextTo)

			return {
				status: nextStatus,
				routineId: nextRoutine || undefined,
				from: datesValid ? nextFrom || undefined : undefined,
				to: datesValid ? nextTo || undefined : undefined,
				q: nextQ || undefined,
				sort: nextSort,
			} as Omit<ListSessionsParams, 'cursor' | 'limit'>
		},
		[status, routineId, from, to, q, sort],
	)

	const applyUrl = useCallback(
		(
			p: Omit<ListSessionsParams, 'cursor' | 'limit'>,
			filtersOpen?: boolean,
		) => {
			const usp = new URLSearchParams()
			if (p.status) usp.set('status', p.status)
			if (p.routineId) usp.set('routineId', p.routineId)
			if (p.from) usp.set('from', p.from)
			if (p.to) usp.set('to', p.to)
			if (p.q) usp.set('q', p.q)
			if (p.sort) usp.set('sort', p.sort)

			const shouldPersistFilters = filtersOpen ?? isFiltersOpen
			if (shouldPersistFilters) usp.set('filters', 'open')

			const qs = usp.toString()
			router.replace(`${pathname}${qs ? `?${qs}` : ''}`, { scroll: false })
		},
		[isFiltersOpen, pathname, router],
	)

	const params = useMemo(
		() =>
			({
				status,
				routineId: routineId || undefined,
				from: from || undefined,
				to: to || undefined,
				q: debouncedQ || undefined,
				sort,
			}) as Omit<ListSessionsParams, 'cursor' | 'limit'>,
		[status, routineId, from, to, debouncedQ, sort],
	)

	// Clearing returns to the same "All" default as a bare URL (TD-10). It used
	// to reset status to COMPLETED, which left a status chip behind and could
	// keep an empty result empty after "Clear filters" (DASH-10).
	const handleClearAll = useCallback(() => {
		setStatus(undefined)
		setRoutineId('')
		setFrom('')
		setTo('')
		setQ('')
		setSort('finishedAt:desc')
		const next = buildParams({
			status: undefined,
			routineId: '',
			from: '',
			to: '',
			q: '',
			sort: 'finishedAt:desc',
		})
		applyUrl(next)
	}, [buildParams, applyUrl])

	const handleToggleFilters = useCallback(() => {
		const newOpen = !isFiltersOpen
		setIsFiltersOpen(newOpen)
		const next = buildParams()
		applyUrl(next, newOpen)
	}, [isFiltersOpen, buildParams, applyUrl])

	return {
		// state
		status,
		setStatus,
		routineId,
		setRoutineId,
		from,
		setFrom,
		to,
		setTo,
		q,
		setQ,
		sort,
		setSort,
		isFiltersOpen,
		setIsFiltersOpen,
		debouncedQ,
		isDateInvalid,

		// queries
		params,

		// actions
		buildParams,
		applyUrl,
		handleClearAll,
		handleToggleFilters,
	}
}
