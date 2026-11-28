import { describe, expect, it } from 'vitest'

import { runningHeadKey } from './running-head'

describe('runningHeadKey', () => {
	it.each([
		'/dashboard',
		'/workouts',
		'/workouts/history',
		'/routines',
		'/routines/discover',
		'/exercises',
		'/schedule',
		'/achievements',
		'/notifications',
		'/messages',
		'/activity',
		'/moderation',
		'/search',
		'/plans',
		'/welcome',
		'/dashboard/',
	])('shows none on the section page %s, whose masthead names it', path => {
		expect(runningHeadKey(path)).toBeNull()
	})

	it.each([
		'/progress',
		'/progress/strength',
		'/progress/body',
		'/settings',
		'/settings/account',
		'/settings/privacy',
	])('shows none on %s, a tab under one masthead', path => {
		expect(runningHeadKey(path)).toBeNull()
	})

	it.each([
		['/workouts/sessions/abc', 'activeSession'],
		['/workouts/history/abc', 'workoutHistory'],
		['/routines/new', 'newRoutine'],
		['/routines/edit/abc', 'editRoutine'],
		['/routines/abc', 'routines'],
		['/exercises/abc', 'exercises'],
		['/messages/abc', 'messages'],
		['/messages/new', 'messages'],
		['/messages/abc/routines/def', 'messages'],
		['/profile', 'profile'],
		['/profile/ana/followers', 'profile'],
	])('names the section %s belongs to', (path, key) => {
		expect(runningHeadKey(path)).toBe(key)
	})

	it('never matches a section by a shared prefix alone', () => {
		expect(runningHeadKey('/routinesx')).toBeNull()
		expect(runningHeadKey('/settingsx/a')).toBeNull()
	})

	it('shows none on a route it does not know', () => {
		expect(runningHeadKey('/unknown/page')).toBeNull()
	})
})
