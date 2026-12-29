import { describe, it, expect, vi } from 'vitest';
import { standardOut } from '../../../src/writers';

describe('writers/standardOut', () => {
	it('calls console.log', () => {
		const consoleOut = vi
			.spyOn(console, 'log')
			.mockImplementation(() => {});

		try {
			expect(standardOut('a', 'b')).toBeUndefined();
			expect(consoleOut).toHaveBeenCalledExactlyOnceWith('a', 'b');
		}
		finally {
			consoleOut.mockRestore();
		}
	});
});
