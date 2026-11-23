/** The message of a caught value. */
export const errorText = (error: unknown): string =>
    error instanceof Error ? error.message : String(error);
