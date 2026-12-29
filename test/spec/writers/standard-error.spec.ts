import { describe, it, expect, vi } from 'vitest';
import { standardError } from '../../../src/writers';

describe('writers/standardError', () => {
	it('calls console.error', () => {
		const consoleError = vi
			.spyOn(console, 'error')
			.mockImplementation(() => {});

		try {
			expect(standardError('a', 'b')).toBeUndefined();
			expect(consoleError).toHaveBeenCalledExactlyOnceWith('a', 'b');
		}
		finally {
			consoleError.mockRestore();
		}
	});
});
