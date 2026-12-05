import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import type { SourceFile } from '@qualivis/core';

// Copy of packages/core/test/loadFixture.ts: the web app may only import the core's public entry,
// not its test files.

const repoRoot = resolve(import.meta.dirname, '../../../..');

const walk = (dir: string): string[] =>
    readdirSync(dir).flatMap(name => {
        const full = join(dir, name);
        return statSync(full).isDirectory() ? walk(full) : [full];
    });

/** Files of `testdata/fixtures/<fixture>` as '/<fixture>/<relative path>', sorted. */
export const loadFixture = (fixture: string): SourceFile[] => {
    const root = join(repoRoot, 'testdata', 'fixtures', fixture);
    return (
        walk(root)
            // Windows paths → POSIX paths (no-op on macOS and Linux).
            .map(full => relative(root, full).split('\\').join('/'))
            .sort()
            .map(rel => ({
                path: `/${fixture}/${rel}`,
                code: readFileSync(join(root, rel), 'utf8'),
            }))
    );
};

/** Path of a snapshot file, `testdata/snapshots/<fixture>/<file>`. */
export const snapshotPath = (fixture: string, file: string): string =>
    join(repoRoot, 'testdata', 'snapshots', fixture, file);

/** A value as the text of a snapshot file. */
export const toSnapshotJson = (value: unknown): string => `${JSON.stringify(value, null, 2)}\n`;
