import { afterEach, describe, expect, it, vi } from 'vitest';
import { generateAppGraph } from '../../legacy/generateAppGraph';
import type { FileMap } from '../../model/fileMap';
import { findByPathStart } from '../findByPathStart';

describe('findByPathStart', () => {
    const find = (paths: readonly string[], start: string) =>
        findByPathStart(paths, start, path => path);
    const paths = [
        '/app/Button/index.ts',
        '/app/Button.js',
        '/app/Button.tsx',
        '/app/ButtonGroup.ts',
    ];

    it('finds the first item whose path starts with the text, also when asked again', () => {
        for (let i = 0; i < 2; i++) {
            expect(find(paths, '/app/Button.')).toBe('/app/Button.js');
            expect(find(paths, '/app/Button')).toBe('/app/Button/index.ts');
            expect(find(paths, '/app/ButtonGroup.')).toBe('/app/ButtonGroup.ts');
        }
    });

    it('finds nothing, also when asked again', () => {
        for (let i = 0; i < 2; i++) {
            expect(find(paths, '/app/Card.')).toBeUndefined();
            expect(find(paths, 'app/Button.')).toBeUndefined();
            expect(find(paths, '__proto__')).toBeUndefined();
        }
    });

    it('keeps the answers of each list apart', () => {
        expect(find(paths, '/app/Button.')).toBe('/app/Button.js');
        expect(find(['/app/Button.ts'], '/app/Button.')).toBe('/app/Button.ts');
        expect(find([], '/app/Button.')).toBeUndefined();
    });

    it('searches a list only once for the same text', () => {
        const pathOf = vi.fn((path: string) => path);
        const list = ['/a.js', '/b.js'];
        for (let i = 0; i < 3; i++) {
            findByPathStart(list, '/b.', pathOf);
            findByPathStart(list, '/c.', pathOf);
        }
        expect(pathOf).toHaveBeenCalledTimes(4);
    });
});

describe('generateAppGraph', () => {
    afterEach(() => {
        vi.restoreAllMocks();
    });

    it('reports a missing file for each file that imports it', () => {
        const error = vi.spyOn(console, 'error').mockImplementation(() => {});
        const component = () => ({
            components: { A: { dependencies: [{ name: 'B', source: '/app/Missing' }] } },
        });
        const fileMap = {
            '/app/a.js': component(),
            '/app/b.js': component(),
        } as unknown as FileMap;

        generateAppGraph(fileMap, [], { modules: [] });

        expect(error.mock.calls.flat().filter(text => /^File path/.test(text))).toEqual([
            'File path not found: /app/Missing (/app/a.js)',
            'File path not found: /app/Missing (/app/b.js)',
        ]);
    });
});
