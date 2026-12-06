import pathBrowserify from 'path-browserify';
import _ESComplexProject from 'typhonjs-escomplex-project/dist/ESComplexProject';
import { calculateProjectMetrics, type ProjectReport } from './basicMetrics/projectMetrics';
import type { EscomplexReport } from './escomplexReport';
import { cjsDefault } from './interop';

const ESComplexProject = cjsDefault(_ESComplexProject);

/**
 * Runs typhonjs-escomplex-project with a POSIX path module (path-browserify). Node's win32 `path`
 * would change project-level metrics (adjacencyList, visibilityList, coreSize, ...) and does not
 * exist in the browser.
 * The library only analyses the modules: its own project-level metrics take far too long.
 */
export const analyzeModules = (
    modules: Array<{ ast: unknown; srcPath: string }>
): EscomplexReport => {
    const report = new ESComplexProject(pathBrowserify).analyze(modules, {
        skipCalculation: true,
    }) as ProjectReport;
    calculateProjectMetrics(report);
    return report;
};
