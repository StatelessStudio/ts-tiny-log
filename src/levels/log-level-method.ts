/**
 * LogLevelMethod describes the signature for all level methods,
 * 	e.g. `Log::fatal()`
 */
export type LogLevelMethod = (...data: unknown[]) => void;
