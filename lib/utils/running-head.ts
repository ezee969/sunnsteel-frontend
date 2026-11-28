/**
 * The topbar's running head (design system §26.2, narrowed by §36).
 *
 * A page whose masthead already names its section -- every page the sidebar
 * or a page tab names -- shows no running head: it said the same word a
 * second time, a third with the sidebar's active row. A page inside a
 * section (a routine, a workout, an exercise, a conversation, a member, the
 * routine builder) keeps it, because there the masthead names the thing and
 * the running head names where it belongs.
 *
 * No fallback: a route missing from this list shows none rather than another
 * page's.
 */
export type RunningHeadKey =
	| 'activeSession'
	| 'workoutHistory'
	| 'workouts'
	| 'newRoutine'
	| 'editRoutine'
	| 'routines'
	| 'exercises'
	| 'messages'
	| 'profile'

/** Section pages: the masthead names the section. Exact paths. */
const SECTION_PAGES = new Set([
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
])

/** Sections whose page tabs share one masthead (§21). Every path under them. */
const TABBED_SECTIONS = ['/progress', '/settings']

const within = (path: string, prefix: string) =>
	path === prefix || path.startsWith(`${prefix}/`)

export function runningHeadKey(pathname: string): RunningHeadKey | null {
	const path =
		pathname.length > 1 && pathname.endsWith('/')
			? pathname.slice(0, -1)
			: pathname
	if (SECTION_PAGES.has(path)) return null
	if (TABBED_SECTIONS.some(section => within(path, section))) return null
	if (within(path, '/workouts/sessions')) return 'activeSession'
	if (within(path, '/workouts/history')) return 'workoutHistory'
	if (within(path, '/workouts')) return 'workouts'
	if (within(path, '/routines/new')) return 'newRoutine'
	if (within(path, '/routines/edit')) return 'editRoutine'
	if (within(path, '/routines')) return 'routines'
	if (within(path, '/exercises')) return 'exercises'
	if (within(path, '/messages')) return 'messages'
	if (within(path, '/profile')) return 'profile'
	return null
}
