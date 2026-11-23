import type { SourceFile } from './analyzeProject';

/** Plain code-unit comparison, like Array.prototype.sort() (ADR-006). */
export const compareCodeUnits = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);

/** Canonical input order (ADR-006). */
export const sortFiles = (files: readonly SourceFile[]): SourceFile[] =>
    [...files].sort((a, b) => compareCodeUnits(a.path, b.path));
