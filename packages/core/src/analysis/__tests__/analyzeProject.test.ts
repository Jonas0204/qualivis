import { describe, expect, it, vi } from 'vitest';
import { analyzeProject, analyzeProjectAsync, type SourceFile } from '../analyzeProject';

const app: SourceFile = {
    path: '/p/src/App.js',
    code: [
        "import React from 'react';",
        "import Child from './Child';",
        '',
        'export default function App() {',
        '  return <Child />;',
        '}',
        '',
    ].join('\n'),
};
const child: SourceFile = {
    path: '/p/src/Child.js',
    code: [
        "import React from 'react';",
        '',
        'export default function Child() {',
        '  return <div>child</div>;',
        '}',
        '',
    ].join('\n'),
};
const nonComponentFiles: SourceFile[] = [
    { path: '/p/README.md', code: '# Readme' },
    { path: '/p/src/a.test.js', code: 'export default () => <div />;' },
    { path: '/p/node_modules/x/index.js', code: 'export default () => <div />;' },
    { path: '/p/src/util.js', code: 'export const add = (a, b) => a + b;' },
];

describe('analyzeProject', () => {
    it('returns an empty result for an empty project', () => {
        const result = analyzeProject([]);
        expect(result.fileMap).toEqual({});
        expect(result.appGraph).toEqual({ nodes: [], links: [] });
    });

    it('leaves out files without components', () => {
        expect(Object.keys(analyzeProject([...nonComponentFiles, child]).fileMap)).toEqual([
            '/p/src/Child.js',
        ]);
    });

    it('skips the app graph for a single component but builds its component graph', () => {
        const { fileMap, appGraph } = analyzeProject([child]);
        expect(appGraph).toEqual({ nodes: [], links: [] });
        expect(Object.keys(fileMap)).toEqual(['/p/src/Child.js']);
        expect(fileMap['/p/src/Child.js']?.components?.Child?.graph?.nodes.length).toBeGreaterThan(
            0
        );
    });

    it('links a component to the component it renders in the app graph', () => {
        const { appGraph } = analyzeProject([app, child]);
        expect(appGraph.nodes.map(n => n.id)).toEqual([
            '/p/src/App.js#App',
            '/p/src/Child.js#Child',
        ]);
        expect(appGraph.links.map(l => [l.source, l.target])).toEqual([
            ['/p/src/App.js#App', '/p/src/Child.js#Child'],
        ]);
    });

    // ADR-011 A26: the legacy app stopped the whole analysis at these.
    describe('a component without a name', () => {
        const importer: SourceFile = {
            path: '/p/src/App.js',
            code: "import Card from './Card';\nexport default function App() { return <Card />; }",
        };
        const analyzeCard = (code: string) => {
            const { fileMap, appGraph } = analyzeProject([
                importer,
                { path: '/p/src/Card.js', code },
            ]);
            return {
                components: Object.keys(fileMap['/p/src/Card.js']?.components ?? {}),
                links: appGraph.links.map(link => link.target),
                graph: fileMap['/p/src/Card.js']?.components?.default?.graph,
            };
        };

        it.each([
            ['an exported function', 'export default function () { return <div />; }'],
            ['a function given to memo', 'export default memo(() => <div />);'],
            [
                'a function given to forwardRef in memo',
                'export default memo(forwardRef((props, ref) => { return <div ref={ref} />; }));',
            ],
        ])('is called default: %s', (_case, code) => {
            const { components, links } = analyzeCard(code);
            expect(components).toEqual(['default']);
            expect(links).toEqual(['/p/src/Card.js#default']);
        });

        it('keeps the name of the function given to memo, also with a comparison', () => {
            const code = 'export default memo(function Card() { return <div />; }, areEqual);';
            const { components, links } = analyzeCard(code);
            expect(components).toEqual(['Card']);
            expect(links).toEqual(['/p/src/Card.js#Card']);
        });

        it('has its inner functions and reports in the component graph', () => {
            const { graph } = analyzeCard(
                'export default function () {\n  const open = () => 1;\n  return <a onClick={open} />;\n}'
            );
            expect(graph?.nodes.map(node => [node.id, Boolean(node.report)])).toEqual([
                ['default#1', true],
                ['open#2', true],
            ]);
            expect(graph?.links).toEqual([{ source: 'default#1', target: 'open#2' }]);
        });

        it('is no component if it is not exported', () => {
            expect(analyzeCard('render(() => <div />);').components).toEqual([]);
        });
    });

    it('gives the same result for any input order', () => {
        const files = [...nonComponentFiles, app, child];
        expect(analyzeProject([...files].reverse())).toEqual(analyzeProject(files));
    });

    it('throws on a syntax error like the legacy app and logs the file path', () => {
        const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});

        try {
            expect(() =>
                analyzeProject([{ path: '/p/src/Broken.js', code: 'const = ;' }])
            ).toThrow();
            expect(consoleError).toHaveBeenCalledWith(
                'Parsing failed:',
                '/p/src/Broken.js',
                expect.any(SyntaxError)
            );
        } finally {
            consoleError.mockRestore();
        }
    });
});

describe('analyzeProjectAsync', () => {
    it('gives the same result as the sync variant and reports the progress like the legacy app', async () => {
        const files = [...nonComponentFiles, app, child];
        const progress: number[] = [];
        const result = await analyzeProjectAsync(files, { onProgress: p => progress.push(p) });

        expect(result).toEqual(analyzeProject(files));
        // 3 component files (App.js, Child.js, util.js): one call after parsing, one after traversing.
        expect(progress).toHaveLength(6);
        expect(progress.every((p, i) => i === 0 || p > (progress[i - 1] ?? 0))).toBe(true);
        expect(progress.at(-1)).toBeCloseTo(100, 9);
    });

    it('stops at the next file and rejects when its signal is aborted', async () => {
        const controller = new AbortController();
        const progress: number[] = [];
        const analysis = analyzeProjectAsync([...nonComponentFiles, app, child], {
            signal: controller.signal,
            onProgress: p => progress.push(p),
        });
        controller.abort();

        await expect(analysis).rejects.toThrow('Analysis aborted');
        expect(progress).toEqual([]);
    });

    it('rejects on a syntax error', async () => {
        await expect(
            analyzeProjectAsync([{ path: '/p/src/Broken.js', code: 'const = ;' }])
        ).rejects.toThrow();
    });
});
