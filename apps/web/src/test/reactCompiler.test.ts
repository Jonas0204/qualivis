import { readdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join, relative, sep } from 'node:path';
import type { LoggerEvent } from 'babel-plugin-react-compiler';
import { describe, expect, it } from 'vitest';

// The app has no types of Babel itself; its transform is all this test needs.
const require = createRequire(import.meta.url);
const babel = require('@babel/core') as {
    transformSync: (code: string, options: Record<string, unknown>) => unknown;
};
const compilerPlugin = require.resolve('babel-plugin-react-compiler');

const src = join(import.meta.dirname, '..');
const commonComponents = join(src, '../../../common-components');

/** The sources of a folder: no tests and no test helpers. */
const sources = (dir: string): string[] =>
    readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
        const path = join(dir, entry.name);
        if (entry.isDirectory()) {
            const tests = entry.name === '__tests__' || path === import.meta.dirname;
            return tests ? [] : sources(path);
        }
        return /\.tsx?$/.test(entry.name) ? [path] : [];
    });

/** Relative to the app; files of common-components start with `../../../common-components/`. */
const name = (file: string) => relative(src, file).split(sep).join('/');

type Detail = { reason?: unknown; options?: { reason?: unknown } };

/** Why the compiler did not compile a function, as far as the event tells. */
const reasonOf = (event: LoggerEvent): unknown => {
    if (event.kind === 'CompileSkip') {
        return event.reason;
    }
    if (event.kind === 'PipelineError') {
        return event.data;
    }
    const detail = ('detail' in event ? event.detail : {}) as Detail;
    return detail.reason ?? detail.options?.reason;
};

/** What the compiler reports for a file: whether it compiled a function, and the problems. */
const compile = (file: string) => {
    const compiled: string[] = [];
    const found: string[] = [];
    const logEvent = (_file: string, event: LoggerEvent) => {
        // Arrow functions have no name here (fnName null), so the file stands for them.
        if (event.kind === 'CompileSuccess') {
            compiled.push(name(file));
        }
        if (['CompileError', 'CompileSkip', 'PipelineError'].includes(event.kind)) {
            const line = 'fnLoc' in event ? event.fnLoc?.start.line : undefined;
            found.push(`${name(file)}:${line ?? '?'} ${event.kind}: ${reasonOf(event)}`);
        }
    };
    babel.transformSync(readFileSync(file, 'utf8'), {
        filename: file,
        babelrc: false,
        configFile: false,
        parserOpts: { plugins: ['typescript', 'jsx'] },
        plugins: [[compilerPlugin, { logger: { logEvent } }]],
    });
    return { compiled, found };
};

describe('React Compiler', () => {
    // ADR-020, ADR-021: a component or hook it skips runs without memoization, silently.
    it('compiles every component and hook of the app and of common-components', () => {
        const results = [...sources(src), ...sources(join(commonComponents, 'components'))].map(
            compile
        );

        // These two hand a ref to the trigger they draw; they keep their useCallback.
        expect(results.flatMap(({ found }) => found)).toEqual([
            expect.stringContaining('common-components/components/Popover/Popover.tsx'),
            expect.stringContaining('common-components/components/Tooltip/Tooltip.tsx'),
        ]);
        // It compiles at all: a setup that compiles nothing reports no problem either.
        expect(results.flatMap(({ compiled }) => compiled)).toEqual(
            expect.arrayContaining([
                'features/graph/GraphView.tsx',
                'features/graph/canvas/GraphNodes.tsx',
                'features/graph/model/useGraphModel.ts',
                'features/graph/scene/useGraphScene.ts',
                '../../../common-components/components/Accordion/Accordion.tsx',
            ])
        );
    });
});
