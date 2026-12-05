import type { SourceFile } from './analyzeProject';

/** Plain code-unit comparison, like Array.prototype.sort(). */
export const compareCodeUnits = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);

/** Canonical input order: the result does not depend on the order of the upload. */
export const sortFiles = (files: readonly SourceFile[]): SourceFile[] =>
    [...files].sort((a, b) => compareCodeUnits(a.path, b.path));
