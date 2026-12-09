import { useTranslations } from 'next-intl'

import { EmptyModule } from '@/components/layout/empty-module'
import { StarterTemplates } from '@/features/routines/components/StarterTemplates'

/**
 * The routines list with nothing to show (§28.6): an `EmptyModule` on the
 * ruled ground, never a centred dashed box (ui-pass lote 2). Its Create
 * Routine is outline because the page's one filled Create Routine is in the
 * pinned row above (§4.3 rule 1). ROUT-03: the starter templates sit beneath
 * it, each opening the wizard as a draft.
 */
export function EmptyRoutinesState({
	filtered = false,
}: {
	filtered?: boolean
}) {
	const t = useTranslations('routines.listing')
	// A filter that matches nothing is not an account without routines, so it
	// neither says so nor offers the templates.
	if (filtered) {
		return (
			<EmptyModule
				title={t('filterEmptyTitle')}
				description={t('filterEmptyBody')}
			/>
		)
	}
	return (
		<div className="space-y-6">
			<EmptyModule
				title={t('noRoutines')}
				description={t('startFromTemplate')}
				action={{
					kind: 'link',
					href: '/routines/new',
					label: t('createRoutine'),
				}}
			/>
			<StarterTemplates />
		</div>
	)
}
