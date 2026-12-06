// The shape the traversal builds (traverse*.ts, generateAppGraph.ts). Internal: buildResult.ts
// turns it into the AnalysisResult.
import type { File as BabelFile } from '@babel/types';
import type { NodeKind } from '../model/analysis';

export type RawNode = {
    id: string;
    label?: string;
    lineStart?: number;
    lineEnd?: number;
    type?: 'component' | 'innerFunction';
    kind?: NodeKind;
    special?: boolean;
    returnsJSX?: boolean;
    isUsingThis?: boolean;
};

export type RawLink = { source: string; target: string; inherits?: boolean };

export type RawGraph = { nodes: RawNode[]; links: RawLink[] };

export type Import = { name: string; source: string };

export type RawComponent = {
    graph?: RawGraph;
    extends?: Import;
    dependencies?: Import[];
    lineStart?: number;
    lineEnd?: number;
    kind?: NodeKind;
    /** Lines of the root level JSX elements and the deepest JSX nesting. */
    jsxLoc?: number;
    jsxDepth?: number;
};

export type ComponentMap = { [componentName: string]: RawComponent };

export type FileMap = {
    [fileName: string]: { components?: ComponentMap; defaultExport?: string };
};

export type AstWithPath = { ast: BabelFile; srcPath: string };
