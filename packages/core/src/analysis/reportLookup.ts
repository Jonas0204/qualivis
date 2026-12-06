// Finds the escomplex report of a component or function. escomplex and the traversal look at the
// code separately, so a function is found by its name (class methods) or by its first line.
import type { EscomplexReport, MetricReport } from './escomplexReport';
import type { RawGraph } from './traversalTypes';

export type ModuleReport = EscomplexReport['modules'][number];

/** The first line of a function component node or of one of its functions: `<name>#<line>`. */
const lineOf = (id: string): number => Number.parseInt(id.split('#')[1] ?? '', 10);

/**
 * The report of a component (without `nodeId`, or with the id of a class component) or of one of
 * its functions (`nodeId` of its component graph). A class method without a report of its name is
 * found by its first line. Function components and their functions are found by the line of
 * their name, which escomplex may count one line later (e.g. `const a = \n () => …`).
 */
export const findMetricReport = (
    module: ModuleReport,
    componentName: string,
    graph: RawGraph | undefined,
    nodeId?: string
): MetricReport | undefined => {
    const classReport = module.classes.find(report => report.name === componentName);
    if (classReport) {
        if (!nodeId || nodeId === componentName) {
            return classReport;
        }
        const byName = classReport.methods.find(method => method.name === nodeId);
        if (byName) {
            return byName;
        }
        const node = graph?.nodes.find(each => each.id === nodeId);
        return node && classReport.methods.find(method => method.lineStart === node.lineStart);
    }

    const id = nodeId ?? graph?.nodes.find(node => node.label === componentName)?.id;
    if (!id?.includes('#')) {
        return undefined;
    }
    const line = lineOf(id);
    return module.methods.find(
        method => method.lineStart === line || method.lineStart === line + 1
    );
};
