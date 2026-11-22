import { readdirSync, readFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { describe, expect, it } from 'vitest';
import { buildModel, fixtureRoot, generateProject, presets } from './generate-fixture.mjs';

const filesIn = (root, dir = root) =>
    readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
        const path = join(dir, entry.name);
        return entry.isDirectory()
            ? filesIn(root, path)
            : [relative(root, path).split(sep).join('/')];
    });

describe.each(Object.values(presets))('generate-fixture $name', preset => {
    it('plans the number of components, each rendered component known', () => {
        const { model } = buildModel(preset);

        expect(model.components).toHaveLength(preset.componentCount);
        const known = new Set(model.components);
        expect(
            model.components.flatMap(component => component.deps).every(dep => known.has(dep))
        ).toBe(true);
    });

    it('gives the same files on every run', () => {
        expect(generateProject(preset)).toEqual(generateProject(preset));
    });

    // The fixture is generated, not written by hand: a change goes into the generator.
    it('matches the fixture folder byte for byte', () => {
        const root = fixtureRoot(preset);
        const generated = generateProject(preset);

        expect(filesIn(root).sort()).toEqual(generated.map(file => file.path));
        for (const { path, code } of generated) {
            expect(readFileSync(join(root, path), 'utf8'), path).toBe(code);
        }
    });
});
