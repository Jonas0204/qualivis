import pathBrowserify from 'path-browserify';
import type { EscomplexReport } from '../../model/report';
import { mean, median, percent, round } from './mathUtils';

/** A matrix of 0 and 1 as the columns with 1 in each row; rows without any are left out. */
type CompactMatrix = Array<{ row: number; cols: number[] }>;

/** Numbers, nested in groups: `{ maintainability, methodAverage: { cyclomatic, halstead: … } }`. */
type Averages = { [key: string]: number | Averages };

type ProjectModule = EscomplexReport['modules'][number];

/** Adds the part of the report that the project plugin of the library reads and writes. */
export type ProjectReport = EscomplexReport & {
    adjacencyList?: CompactMatrix;
    visibilityList?: CompactMatrix;
    firstOrderDensity: number;
    changeCost: number;
    coreSize: number;
    /** Zeros until `calculateProjectMetrics` ran. */
    moduleAverage: Averages;
};

/**
 * The modules each module imports, in ascending order. The library asks for every pair of modules
 * whether one imports the other; here each import is looked up by its path. Every `srcPath` has to
 * be absolute and normalized.
 */
const importedModules = (modules: readonly ProjectModule[]): number[][] => {
    const indexByFile = new Map(modules.map(({ srcPath }, index) => [srcPath, index]));
    const extensions = new Set(modules.map(({ srcPath }) => pathBrowserify.extname(srcPath)));

    return modules.map(({ srcPath, dependencies }, ownIndex) => {
        const directory = pathBrowserify.dirname(srcPath);
        const importedIndexes = new Set<number>();
        const addImport = (importPath: string, addedExtension?: string) => {
            const file = pathBrowserify.resolve(directory, importPath);
            const index = indexByFile.get(file);
            if (index === undefined || index === ownIndex) return;
            // An import without extension takes that of the module it is compared with. That of
            // '/p/.js', e.g. for `./`, is empty.
            if (addedExtension !== undefined && pathBrowserify.extname(file) !== addedExtension) {
                return;
            }
            importedIndexes.add(index);
        };
        for (const { path: importPath } of dependencies) {
            if (pathBrowserify.extname(importPath) !== '') {
                addImport(importPath);
                continue;
            }
            for (const extension of extensions) {
                addImport(importPath + extension, extension);
            }
        }
        return [...importedIndexes].sort((a, b) => a - b);
    });
};

/** The module itself and all it reaches through any number of imports, in ascending order. */
const reachableFrom = (start: number, importsOf: readonly number[][]): number[] => {
    const reachable = new Set([start]);
    // Also visits the modules added meanwhile.
    for (const module of reachable) {
        for (const imported of importsOf[module] ?? []) {
            reachable.add(imported);
        }
    }
    return [...reachable].sort((a, b) => a - b);
};

const reachableModules = (importsOf: readonly number[][]): number[][] =>
    importsOf.map((_, module) => reachableFrom(module, importsOf));

const toCompactMatrix = (rows: readonly number[][]): CompactMatrix =>
    rows.map((cols, row) => ({ row, cols })).filter(({ cols }) => cols.length > 0);

const countCells = (rows: readonly number[][]) => rows.reduce((sum, { length }) => sum + length, 0);

/** Percentage of the modules that see and are seen by at least as many modules as the median. */
const calculateCoreSize = (visible: readonly number[][]): number => {
    const seen = visible.map(cols => cols.length);
    const seenBy = visible.map(() => 0);
    for (const to of visible.flat()) {
        seenBy[to] = (seenBy[to] ?? 0) + 1;
    }
    const medianSeen = median(seen);
    const medianSeenBy = median(seenBy);
    const core = seen.filter(
        (count, index) => count >= medianSeen && (seenBy[index] ?? 0) >= medianSeenBy
    );
    return percent(core.length, visible.length);
};

/** Replaces each number by the average of the numbers in the same place of `values`. */
const average = (averages: Averages, values: readonly unknown[]): void => {
    for (const [key, current] of Object.entries(averages)) {
        const inner = values.map(value => (value as Averages | undefined)?.[key]);
        if (typeof current === 'number') {
            averages[key] = round(mean(inner.map(value => (value as number | undefined) ?? 0)));
        } else {
            average(current, inner);
        }
    }
};

/**
 * Same as the project plugin of typhonjs-escomplex (escomplex-plugin-metrics-project), which needs
 * n² path calculations and n³ steps for n modules: about 25 s for 1,600.
 */
export const calculateProjectMetrics = (report: ProjectReport): void => {
    const { modules } = report;
    const pairs = modules.length * modules.length;
    const imported = importedModules(modules);
    const reachable = reachableModules(imported);
    const imports = countCells(imported);

    report.adjacencyList = toCompactMatrix(imported);
    report.firstOrderDensity = percent(imports, pairs);
    report.visibilityList = toCompactMatrix(reachable);
    report.changeCost = percent(countCells(reachable), pairs);
    report.coreSize = imports === 0 ? 0 : calculateCoreSize(reachable);
    average(report.moduleAverage, modules);
};
