/**
 * Standard output stream
 *
 * @param data
 */
export function standardOut(...data: unknown[]): void {
	// eslint-disable-next-line no-console
	console.log(...data);
}
