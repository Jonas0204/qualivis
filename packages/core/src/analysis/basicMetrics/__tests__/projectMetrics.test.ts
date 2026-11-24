import { describe, expect, it } from 'vitest';
import { loadFixture } from '../../../../test/golden/loadFixture';
import { isComponentFile } from '../../../legacy/isComponentFile';
import { parse } from '../../../legacy/parser';
import { analyzeModules } from '../../escomplex';
import { stripTypeWrappers } from '../../stripTypeWrappers';
import type { ProjectReport } from '../projectMetrics';

type Files = Record<string, string>;

const analyze = (files: Files) =>
    analyzeModules(
        Object.entries(files).map(([srcPath, code]) => ({
            ast: stripTypeWrappers(parse(code, srcPath)),
            srcPath,
        }))
    ) as ProjectReport;

/** The files that `file` imports. */
const importsOf = (file: string, files: Files) => {
    const { modules, adjacencyList } = analyze(files);
    const row = modules.findIndex(({ srcPath }) => srcPath === file);
    const cols = adjacencyList?.find(entry => entry.row === row)?.cols ?? [];
    return cols.map(col => modules[col]?.srcPath);
};

describe('imports between modules', () => {
    const files: Files = {
        '/p/src/main.js': '',
        '/p/src/same.js': '',
        '/p/src/same.jsx': '',
        '/p/src/same.ts': '',
        '/p/src/same.tsx': '',
        '/p/src/page.js': '',
        '/p/src/user.service.ts': '',
        '/p/src/folder/index.tsx': '',
        '/p/src/folder/page.js': '',
        '/p/src/index.js': '',
        '/p/src/.js': '',
        '/p/src/plain': '',
        '/p/src/react.ts': '',
        '/p/src.js': '',
        '/p/up.js': '',
        '/root.js': '',
    };
    const main = '/p/src/main.js';

    it.each<[string, string[]]>([
        // Extensions
        ['./page', ['/p/src/page.js']],
        ['./page.js', ['/p/src/page.js']],
        ['./page.ts', []],
        ['./PAGE', []],
        ['./same', ['/p/src/same.js', '/p/src/same.jsx', '/p/src/same.ts', '/p/src/same.tsx']],
        ['./same.jsx', ['/p/src/same.jsx']],
        ['./user.service', []], // '.service' counts as extension
        ['./user.service.ts', ['/p/src/user.service.ts']],
        ['./plain', ['/p/src/plain']],
        // Folders
        ['./folder/page', ['/p/src/folder/page.js']],
        ['./folder/index', ['/p/src/folder/index.tsx']],
        ['./folder', []], // not its index file
        ['./folder/', []],
        ['./folder/../page', ['/p/src/page.js']],
        ['.//page', ['/p/src/page.js']],
        ['../up', ['/p/up.js']],
        ['../src/page', ['/p/src/page.js']],
        ['../src', ['/p/src.js']],
        ['../../root', ['/root.js']],
        ['../../../root', ['/root.js']], // nothing is above the root
        // Absolute and bare paths
        ['/p/up', ['/p/up.js']],
        ['/p/up.js', ['/p/up.js']],
        ['/', []],
        ['react', ['/p/src/react.ts']], // like './react'
        ['react-dom', []],
        // Only dots, and the hidden file '.js', which has no extension
        ['', []],
        ['.', []],
        ['./', []],
        ['..', []],
        ['./.js', ['/p/src/.js']],
        // Itself or nothing
        ['./main', []],
        ['./main.js', []],
        ['./missing', []],
        ['./missing.js', []],
    ])("import '%s' finds %j", (path, expected) => {
        expect(importsOf(main, { ...files, [main]: `import '${path}';` })).toEqual(expected);
    });

    it.each<[string, string[]]>([
        ["import page from './page';", ['/p/src/page.js']],
        ["import { a, b as c } from './page';", ['/p/src/page.js']],
        ["import * as page from './page';", ['/p/src/page.js']],
        ["import './page'; import './page.js'; import '../src/page';", ['/p/src/page.js']],
        ["import './same.ts'; import './page';", ['/p/src/page.js', '/p/src/same.ts']],
        // Only import declarations count
        ["export * from './page';", []],
        ["export { a } from './page';", []],
        ["const page = require('./page');", []],
        ["import('./page');", []],
    ])('%s finds %j', (code, expected) => {
        expect(importsOf(main, { ...files, [main]: code })).toEqual(expected);
    });

    it('only take the extensions of the project', () => {
        expect(importsOf('/a.js', { '/a.js': "import './b';", '/b.mjs': '' })).toEqual(['/b.mjs']);
        expect(importsOf('/a.js', { '/a.js': "import './b';", '/b': '' })).toEqual(['/b']);
    });
});

describe('project metrics', () => {
    it('follow chains of imports', () => {
        // a → b → c ← d
        const report = analyze({
            '/a.js': "import './b';",
            '/b.js': "import './c';",
            '/c.js': '',
            '/d.js': "import './c';",
        });
        expect(report).toMatchObject({
            adjacencyList: [
                { row: 0, cols: [1] },
                { row: 1, cols: [2] },
                { row: 3, cols: [2] },
            ],
            visibilityList: [
                { row: 0, cols: [0, 1, 2] },
                { row: 1, cols: [1, 2] },
                { row: 2, cols: [2] },
                { row: 3, cols: [2, 3] },
            ],
            firstOrderDensity: 18.75, // 3 of 16 cells
            changeCost: 50, // 8 of 16 cells
            coreSize: 25, // b
        });
    });

    it('follow cycles of imports', () => {
        // a → b ⇄ c → d, e
        const report = analyze({
            '/a.js': "import './b';",
            '/b.js': "import './c';",
            '/c.js': "import './b'; import './d';",
            '/d.js': '',
            '/e.js': "import 'react';",
        });
        expect(report).toMatchObject({
            adjacencyList: [
                { row: 0, cols: [1] },
                { row: 1, cols: [2] },
                { row: 2, cols: [1, 3] },
            ],
            visibilityList: [
                { row: 0, cols: [0, 1, 2, 3] },
                { row: 1, cols: [1, 2, 3] },
                { row: 2, cols: [1, 2, 3] },
                { row: 3, cols: [3] },
                { row: 4, cols: [4] },
            ],
            firstOrderDensity: 16, // 4 of 25 cells
            changeCost: 48, // 12 of 25 cells
            coreSize: 40, // b and c
        });
    });

    it('list the modules in ascending order, not as text', () => {
        const files: Files = {
            '/10.js': "import './21'; import './20'; import './19'; import './12';",
        };
        for (let i = 11; i <= 21; i++) files[`/${i}.js`] = '';
        const report = analyze(files);
        expect(report.adjacencyList).toEqual([{ row: 0, cols: [2, 9, 10, 11] }]);
        expect(report.visibilityList?.[0]).toEqual({ row: 0, cols: [0, 2, 9, 10, 11] });
    });

    it('have no core without imports', () => {
        expect(analyze({ '/a.js': '', '/b.js': '' })).toMatchObject({
            adjacencyList: [],
            visibilityList: [
                { row: 0, cols: [0] },
                { row: 1, cols: [1] },
            ],
            firstOrderDensity: 0,
            changeCost: 50,
            coreSize: 0,
        });
    });

    it('have no core for a module that only imports itself', () => {
        expect(analyze({ '/a.js': "import './a';" })).toMatchObject({
            adjacencyList: [],
            visibilityList: [{ row: 0, cols: [0] }],
            firstOrderDensity: 0,
            changeCost: 100,
            coreSize: 0,
        });
    });

    it('have a core even if the density is rounded to 0', () => {
        const files: Files = { '/0.js': "import './1';" };
        for (let i = 1; i < 500; i++) files[`/${i}.js`] = '';
        expect(analyze(files)).toMatchObject({ firstOrderDensity: 0, coreSize: 100 });
    });

    it('are rounded to three decimals', () => {
        const report = analyze({ '/a.js': "import './b';", '/b.js': '', '/c.js': '' });
        expect(report).toMatchObject({
            firstOrderDensity: 11.111, // 1 of 9 cells
            changeCost: 44.444, // 4 of 9 cells
        });
    });

    it('contain the averages of the modules', () => {
        const report = analyze({
            '/a.js': 'export const a = (x, y) => (x && y ? 1 : 2);',
            '/b.js': 'export class B {\n    b(x) {\n        return x;\n    }\n}',
            '/c.js': '',
        });
        expect(structuredClone(report.moduleAverage)).toMatchSnapshot();
    });

    it('are empty or 0 without modules', () => {
        const { settings, ...metrics } = analyze({});
        expect(structuredClone(metrics)).toMatchSnapshot();
    });

    it('cover the medium fixture', () => {
        const files = loadFixture('medium').filter(isComponentFile);
        const { firstOrderDensity, changeCost, coreSize, moduleAverage } = analyze(
            Object.fromEntries(files.map(({ path, code }) => [path, code]))
        );
        expect(
            structuredClone({ firstOrderDensity, changeCost, coreSize, moduleAverage })
        ).toMatchSnapshot();
    }, 60_000);
});
