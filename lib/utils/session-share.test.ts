import type { SharedSessionRecap, SharedWorkout } from '@sunsteel/contracts'
import { describe, expect, it } from 'vitest'

import { translatorFor } from '@/i18n/translator'
import {
	describeShareFields,
	getSharedSessionPath,
	getSharedSessionUrl,
	messageWorkoutToRecapView,
	sharedRecapToRecapView,
	toggleShareField,
} from '@/lib/utils/session-share'

const en = translatorFor('en', 'workout.share')
const es = translatorFor('es', 'workout.share')

describe('session share links', () => {
	it('builds a public route outside the authenticated shell', () => {
		expect(getSharedSessionPath('abc_DEF-123')).toBe(
			'/shared/sessions/abc_DEF-123',
		)
		expect(
			getSharedSessionUrl('abc_DEF-123', 'https://sunnsteel.example/app'),
		).toBe('https://sunnsteel.example/shared/sessions/abc_DEF-123')
	})

	it('toggles fields while keeping the canonical order', () => {
		expect(toggleShareField(['notes', 'duration'], 'records', true)).toEqual([
			'duration',
			'records',
			'notes',
		])
		expect(
			toggleShareField(['duration', 'records'], 'duration', false),
		).toEqual(['records'])
		expect(describeShareFields(['duration', 'records'], en)).toBe(
			'Duration · Personal records',
		)
	})

	it('says the same in Spanish (I18N-04)', () => {
		expect(describeShareFields(['duration', 'records'], es)).toBe(
			'Duración · Récords personales',
		)
	})
})

describe('shared recap view', () => {
	const shared: SharedSessionRecap = {
		fields: ['volume', 'notes'],
		owner: { username: 'atlas', name: 'Ana' },
		weightUnit: 'LB',
		routineName: 'Upper / Lower',
		dayName: 'Monday',
		endedAt: '2026-09-01T11:00:00.000Z',
		totalVolumeKg: 5400,
		notes: 'Felt strong.',
	}

	it('shows only the regions the owner selected and never the comparison', () => {
		const { sections, recap } = sharedRecapToRecapView(shared)
		expect(sections).toEqual({
			duration: false,
			volume: true,
			completedSets: false,
			comparison: false,
			records: false,
			progression: false,
			notes: true,
			linearBlock: false,
		})
		expect(recap.linearBlockChanges).toEqual([])
		expect(recap.routineId).toBeNull()
		expect(recap.totalVolumeKg).toBe(5400)
		expect(recap.previousSession).toBeNull()
		expect(recap.records).toEqual([])
	})
})

describe('a workout shared in a message (ui-pass lote 16)', () => {
	const workout: SharedWorkout = {
		sessionId: 'session-1',
		routineName: 'Upper / Lower',
		dayName: 'Upper B',
		endedAt: '2026-11-27T11:00:00.000Z',
		durationSec: 4200,
		totalVolumeKg: 5977.4,
		completedSets: 17,
		owner: { username: 'ken', name: 'Ken' },
		weightUnit: 'KG',
		records: [
			{
				kind: 'ESTIMATED_1RM',
				exerciseId: 'bench',
				exerciseName: 'Bench Press',
				value: 116.7,
				previousBest: 112.5,
				setNumber: 2,
				achievedAt: '2026-11-27T10:40:00.000Z',
			},
		],
		exercises: [],
	}

	it('shows its figures and records, as a link sharing those, and nothing else', () => {
		const { sections, recap } = messageWorkoutToRecapView(workout)
		expect(sections).toEqual({
			duration: true,
			volume: true,
			completedSets: true,
			comparison: false,
			records: true,
			progression: false,
			notes: false,
			linearBlock: false,
		})
		expect(recap.durationSec).toBe(4200)
		expect(recap.totalVolumeKg).toBe(5977.4)
		expect(recap.completedSets).toBe(17)
		expect(recap.records).toEqual(workout.records)
		expect(recap.notes).toBeNull()
		expect(recap.exerciseNotes).toEqual([])
		expect(recap.progressionChanges).toEqual([])
		expect(recap.previousSession).toBeNull()
	})
})
