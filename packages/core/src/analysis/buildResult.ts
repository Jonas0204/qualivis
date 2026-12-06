// Turns what the traversal found and the escomplex report into the AnalysisResult.
import type {
    AnalysisResult,
    Component,
    ComponentUnit,
    FunctionUnit,
    Graph,
    Metrics,
    Unit,
} from '../model/analysis';
import type { EscomplexReport, MetricReport } from './escomplexReport';
import { findMetricReport, type ModuleReport } from './reportLookup';
import type { FileMap, RawComponent, RawGraph, RawNode } from './traversalTypes';

const toMetrics = (
    report: MetricReport | undefined,
    jsx?: Pick<Metrics, 'jsxLoc' | 'jsxDepth'>
) => {
    if (!report) {
        return undefined;
    }
    // A class component counts the whole class.
    const { sloc, cyclomatic, halstead, paramCount } = report.aggregate ?? report;
    const metrics: Metrics = {
        loc: sloc.physical,
        logicalLoc: sloc.logical,
        ...jsx,
        cyclomatic,
        halsteadDifficulty: halstead.difficulty,
        halsteadBugs: halstead.bugs,
        params: paramCount,
    };
    return metrics;
};

/**
 * Order of the preview circles: special functions without JSX, special ones with JSX, the
 * others with JSX, then the rest; otherwise the order of the graph.
 */
const previewRank = (fn: FunctionUnit): number =>
    fn.special ? (fn.returnsJSX ? 1 : 0) : fn.returnsJSX ? 2 : 3;

const toFunction = (node: RawNode, metrics: Metrics | undefined): FunctionUnit => ({
    id: node.id,
    label: node.label || node.id,
    type: 'innerFunction',
    // Every function node of a component graph has the kind of its component.
    kind: node.kind ?? 'FunctionComponent',
    metrics,
    special: !!node.special,
    returnsJSX: !!node.returnsJSX,
    isUsingThis: !!node.isUsingThis,
});

/** The component graph: the component first, then its functions, each with its metrics. */
const toGraph = (
    raw: RawGraph,
    component: RawComponent,
    componentMetrics: Metrics | undefined,
    lookup: (nodeId: string) => MetricReport | undefined
): Graph => {
    const [first, ...functions] = raw.nodes;
    const nodes: Unit[] = functions.map(node => toFunction(node, toMetrics(lookup(node.id))));
    if (first) {
        nodes.unshift({
            id: first.id,
            label: first.label || first.id,
            type: 'component',
            kind: component.kind,
            metrics: componentMetrics,
            extends: false,
            functions: [],
        });
    }
    return { nodes, links: raw.links };
};

const emptyGraph: Graph = { nodes: [], links: [] };

/**
 * Components with their graphs and metrics, and the app graph made of the component units.
 * `appGraph` has the ids of the app graph (generateAppGraph); undefined for a single component.
 */
export const buildResult = (
    fileMap: FileMap,
    report: EscomplexReport,
    appGraph: RawGraph | undefined
): AnalysisResult => {
    const modules = new Map<string, ModuleReport>(report.modules.map(m => [m.srcPath, m]));
    const components = new Map<string, Component>();

    for (const [file, { components: raw = {} }] of Object.entries(fileMap)) {
        const module = modules.get(file);
        if (!module) {
            console.error('File report not found', file);
        }
        for (const [name, component] of Object.entries(raw)) {
            const lookup = (nodeId?: string) =>
                module && findMetricReport(module, name, component.graph, nodeId);
            const jsx = { jsxLoc: component.jsxLoc, jsxDepth: component.jsxDepth };
            const metrics = toMetrics(lookup(), component.graph && jsx);
            const graph = component.graph && toGraph(component.graph, component, metrics, lookup);
            const functions = (graph?.nodes.slice(1) ?? []) as FunctionUnit[];
            const id = `${file}#${name}`;
            const unit: ComponentUnit = {
                id,
                label: name,
                type: 'component',
                kind: component.kind,
                metrics,
                extends: !!component.extends,
                // A stable sort: equal ranks keep the order of the graph.
                functions: functions.toSorted((a, b) => previewRank(a) - previewRank(b)),
            };
            components.set(id, { id, file, name, unit, graph });
        }
    }

    return {
        components,
        appGraph: appGraph
            ? {
                  nodes: appGraph.nodes.flatMap(node => components.get(node.id)?.unit ?? []),
                  links: appGraph.links,
              }
            : emptyGraph,
    };
};
