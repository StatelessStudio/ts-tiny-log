import { LogWriter } from '../writers/log-writer';
import { LogLevel } from '../levels/log-level';

/**
 * Settings for the log
 */
export interface LogSettingsInterface {
	// Log level
	level: LogLevel;

	// Should timestamps be prepended to the line?
	shouldWriteTimestamp: boolean;

	// Should the log level be prepended to the line?
	shouldWriteLogLevel: boolean;

	// Should the thread ID be prepended to the line?
	shouldWriteThreadId?: boolean;
	threadId?: number | string;

	// Format of metadata that will be prepended to the line
	metadataFormat: (str: string) => string;

	// Standard error stream function
	standardError: LogWriter;

	// Standard output stream function
	standardOut: LogWriter;
}
