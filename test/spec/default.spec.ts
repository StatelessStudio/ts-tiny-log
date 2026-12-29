import { describe, it, expect } from 'vitest';
import { Log } from '../../src';
import { log } from '../../src/default';

describe('default', () => {
	it('exports a default log instance', () => {
		expect(log).toBeDefined();
		expect(log instanceof Log).toBe(true);
	});
});
