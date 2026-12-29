/**
 * Standard error stream
 *
 * @param data
 */
export function standardError(...data: unknown[]): void {
	// eslint-disable-next-line no-console
	console.error(...data);
}
