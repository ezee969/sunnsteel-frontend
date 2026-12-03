import { describe, expect, it } from 'vitest'

import { translatorFor } from '@/i18n/translator'
import type { Exercise } from '@/lib/api/types/exercise.type'

import {
	catalogExercises,
	customExerciseDraftProblem,
	customExerciseInput,
	describeCustomExerciseError,
	draftFromExercise,
	emptyCustomExerciseDraft,
	offersCustomExercise,
	pickableExercises,
	toggleMuscle,
} from './custom-exercises'
import {
	EMPTY_CATALOG_FILTERS,
	filterCatalog,
	getCatalogEmptyState,
} from './exercise-catalog'

const exercise = (over: Partial<Exercise> = {}): Exercise => ({
	id: 'e1',
	name: 'Bench Press',
	primaryMuscles: ['PECTORAL'],
	secondaryMuscles: ['TRICEPS'],
	equipment: 'barbell',
	movementPattern: 'HORIZONTAL_PUSH',
	mechanic: 'COMPOUND',
	equipmentRequired: ['barbell', 'bench'],
	substitutionGroup: null,
	instructions: [],
	mediaUrl: null,
	createdAt: '2026-09-25T00:00:00.000Z',
	updatedAt: '2026-09-25T00:00:00.000Z',
	...over,
})

const bench = exercise()
const landmine = exercise({
	id: 'c1',
	name: 'Landmine Press',
	isCustom: true,
	note: 'Elbows in.',
	archivedAt: null,
	inUse: true,
})
const oldOne = exercise({
	id: 'c2',
	name: 'Old Press',
	isCustom: true,
	archivedAt: '2026-09-20T00:00:00.000Z',
})
const all = [bench, landmine, oldOne]
const en = translatorFor('en', 'routines.customExercise')
const es = translatorFor('es', 'routines.customExercise')

const valid = () => ({
	...emptyCustomExerciseDraft('Zercher Squat'),
	primaryMuscles: ['QUADRICEPS' as const],
	equipmentRequired: ['barbell' as const],
})

describe('custom exercises in lists (EXER-06)', () => {
	it('keeps an archived exercise out of pickers but in the cache', () => {
		expect(pickableExercises(all).map(e => e.id)).toEqual(['e1', 'c1'])
		expect(all).toHaveLength(3)
	})

	it('keeps public favorites to the catalog', () => {
		expect(catalogExercises(all).map(e => e.id)).toEqual(['e1'])
	})

	it('shows archived ones only under Yours, and only the member own there', () => {
		const context = {
			trainedIds: null,
			listedEquipment: null,
			starredIds: null,
		}
		expect(
			filterCatalog(all, EMPTY_CATALOG_FILTERS, context).map(e => e.id),
		).toEqual(['e1', 'c1'])
		expect(
			filterCatalog(all, { ...EMPTY_CATALOG_FILTERS, mine: true }, context).map(
				e => e.id,
			),
		).toEqual(['c1', 'c2'])
	})

	it('says so when the member has none of their own', () => {
		expect(
			getCatalogEmptyState({
				t: translatorFor('en', 'catalog.exercisesUi'),
				catalogSize: 1,
				filters: { ...EMPTY_CATALOG_FILTERS, mine: true },
				hasTrainedExercises: null,
				hasCustomExercises: false,
			}).title,
		).toBe('No exercises of your own yet')
	})
})

describe('offering to create from a picker search (EXER-06)', () => {
	it('offers a name no match carries, and nothing for an empty search', () => {
		expect(offersCustomExercise('zerc', [])).toBe(true)
		expect(offersCustomExercise('Zercher', [bench, landmine])).toBe(true)
		expect(offersCustomExercise('   ', [])).toBe(false)
	})

	it('does not offer a name a match already has, ignoring case and spacing', () => {
		expect(offersCustomExercise('  bench   PRESS ', [bench])).toBe(false)
		expect(offersCustomExercise('landmine press', [landmine])).toBe(false)
	})

	it('does not offer the name a match is shown by in the app language', () => {
		const es = (name: string) =>
			name === 'Bench Press' ? 'Press de banca' : name
		expect(offersCustomExercise('press de banca', [bench], es)).toBe(false)
		expect(offersCustomExercise('press de banca', [bench])).toBe(true)
	})
})

describe('the custom exercise draft (EXER-06)', () => {
	it('never holds a muscle as primary and secondary at once', () => {
		let draft = toggleMuscle(valid(), 'secondary', 'GLUTES')
		draft = toggleMuscle(draft, 'primary', 'GLUTES')
		expect(draft.primaryMuscles).toEqual(['QUADRICEPS', 'GLUTES'])
		expect(draft.secondaryMuscles).toEqual([])
		draft = toggleMuscle(draft, 'secondary', 'QUADRICEPS')
		expect(draft.primaryMuscles).toEqual(['GLUTES'])
		expect(draft.secondaryMuscles).toEqual(['QUADRICEPS'])
	})

	it('names the field of the first problem', () => {
		expect(
			customExerciseDraftProblem({ ...valid(), name: ' ' }, all, en)?.field,
		).toBe('name')
		expect(
			customExerciseDraftProblem({ ...valid(), primaryMuscles: [] }, all, en)
				?.field,
		).toBe('primaryMuscles')
		expect(
			customExerciseDraftProblem({ ...valid(), equipmentRequired: [] }, all, en)
				?.field,
		).toBe('equipmentRequired')
		expect(customExerciseDraftProblem(valid(), all, en)).toBeNull()
	})

	it('refuses a name the catalog or the member already has, but not its own', () => {
		expect(
			customExerciseDraftProblem({ ...valid(), name: 'bench  press' }, all, en),
		).toEqual({
			field: 'name',
			message:
				'You already have an exercise by that name, or the catalog does.',
		})
		expect(
			customExerciseDraftProblem({ ...valid(), name: 'old press' }, all, en)
				?.field,
		).toBe('name')
		expect(
			customExerciseDraftProblem(draftFromExercise(landmine), all, en, 'c1'),
		).toBeNull()
	})

	it('words the problems in Spanish (I18N-03)', () => {
		expect(
			customExerciseDraftProblem({ ...valid(), name: ' ' }, all, es)?.message,
		).toBe('Ponle un nombre al ejercicio.')
		expect(describeCustomExerciseError('', es)).toBe(
			'No se guardó el ejercicio. Inténtalo de nuevo en un momento.',
		)
	})

	it('sends an empty note as none', () => {
		expect(customExerciseInput({ ...valid(), note: '   ' }).note).toBeNull()
		expect(draftFromExercise(landmine).note).toBe('Elbows in.')
	})

	it('words a refusal without its code', () => {
		expect(
			describeCustomExerciseError(
				'NAME_TAKEN: you already have an exercise by that name, or the catalog does',
				en,
			),
		).toBe('You already have an exercise by that name, or the catalog does.')
		expect(describeCustomExerciseError('', en)).toBe(
			'The exercise was not saved. Try again in a moment.',
		)
	})
})
