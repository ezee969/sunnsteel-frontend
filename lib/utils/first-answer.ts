/** What a page reads of a query to know whether it has answered yet. */
export interface ReadProgress {
	/** The first read is in flight: no data and fetching (TanStack Query). */
	isLoading: boolean
	/** It has answered at least once, with data or with an error. */
	isFetched: boolean
	/** Failed attempts of the read in flight, retries included. */
	failureCount: number
}

/**
 * ui-pass lote 14 (and Exercises in lote 4): whether a page still waits for a
 * read's first answer, so it appears once instead of growing when the read
 * arrives. The answer is its data or its first failure: a read that failed is
 * not waited for through its retries, and the page shows without it, saying
 * so, while it retries. A read that is not being made (a disabled query) or
 * has answered once, a refetch the member asks for included, is never waited
 * for.
 */
export function awaitsFirstAnswer(read: ReadProgress): boolean {
	return read.isLoading && !read.isFetched && read.failureCount === 0
}
