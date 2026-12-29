import { describe, it, expect } from 'vitest';
import * as entries from '../../../src/entries';

describe('entries/index', () => {
	it('exports LogEntryInterface', () => {
		const entry: entries.LogEntryInterface | undefined = undefined;
		expect(entry).toBeUndefined();
	});

	it('exports LogEntry', () => {
		expect(entries.LogEntry).toBeDefined();
	});
});
