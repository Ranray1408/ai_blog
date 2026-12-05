export function logAndThrow(error: unknown, errorText: string): never {
	const msg = error instanceof Error ? error.message : 'Unknown error';

	console.error(`Error in ${errorText}`, msg);
	throw error;
}
