// The result of the analysis: components, their functions and the graphs between them. Plain
// data, read-only for its users; nothing here knows the metric library.

export type NodeKind = 'FunctionComponent' | 'ClassComponent';

/** The metrics of a component or function; `jsxLoc` and `jsxDepth` only for components. */
export type Metrics = {
    /** Lines including comments. */
    loc: number;
    /** Imperative statements; 0 means the function is empty. */
    logicalLoc: number;
    /** Lines of the root level JSX elements. */
    jsxLoc?: number;
    /** Deepest JSX nesting, the top level counts 1. */
    jsxDepth?: number;
    cyclomatic: number;
    halsteadDifficulty: number;
    halsteadBugs: number;
    params: number;
};

type UnitBase = {
    /** Unique in its graph: `<file>#<name>` in the app graph, the function name (class) or `<name>#<line>` (function component) in a component graph. */
    id: string;
    label: string;
    /** Undefined when the metric library has no report for it. */
    metrics: Metrics | undefined;
};

/** A component: a node of the app graph, or the first node of its component graph. */
export type ComponentUnit = UnitBase & {
    type: 'component';
    /** Undefined for a component made by `connect()`. */
    kind: NodeKind | undefined;
    /** Extends another component (app graph only). */
    extends: boolean;
    /** Its functions in the order of the preview circles (app graph only). */
    functions: readonly FunctionUnit[];
};

/** A function or method inside a component. */
export type FunctionUnit = UnitBase & {
    type: 'innerFunction';
    kind: NodeKind;
    /** A React lifecycle method or `render`. */
    special: boolean;
    returnsJSX: boolean;
    /** Reads `this` (class components). */
    isUsingThis: boolean;
};

export type Unit = ComponentUnit | FunctionUnit;

export type Link = { source: string; target: string; inherits?: boolean };

export type Graph = { nodes: readonly Unit[]; links: readonly Link[] };

export type Component = {
    /** `<file>#<name>`, as in the app graph and in `?id=`. */
    id: string;
    file: string;
    name: string;
    /** The node of the app graph. */
    unit: ComponentUnit;
    /** The component graph; undefined for a component made by `connect()`. */
    graph: Graph | undefined;
};

export type AnalysisResult = {
    /** Every component by id, in file order. */
    components: ReadonlyMap<string, Component>;
    /** Empty (no nodes) when the project has a single component. */
    appGraph: Graph;
};
