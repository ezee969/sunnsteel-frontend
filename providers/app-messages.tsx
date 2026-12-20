import { getMessages, setRequestLocale } from 'next-intl/server'
import type { ReactNode } from 'react'

import type { Locale } from '@/i18n/config'
import { type AppArea, groupMessages, type Messages } from '@/messages'

import { IntlProvider } from './intl-provider'

/**
 * SITE-01: the app's messages for one route group (`(auth)`, `(public)`,
 * `(protected)`), under the root's provider, which this one replaces for
 * everything inside it. The root layout hands the browser only `core`, so
 * the public site's payload never carries the app's vocabulary, and each
 * group puts back only the areas its pages read (`AUTH_AREAS`,
 * `PUBLIC_AREAS`, `APP_AREAS`; messages/group-areas.test.ts holds them).
 */
export async function AppMessages({
	locale,
	areas,
	children,
}: {
	locale: Locale
	areas: readonly AppArea[]
	children: ReactNode
}) {
	setRequestLocale(locale)
	const messages = (await getMessages({ locale })) as Messages
	return (
		<IntlProvider locale={locale} messages={groupMessages(messages, areas)}>
			{children}
		</IntlProvider>
	)
}
