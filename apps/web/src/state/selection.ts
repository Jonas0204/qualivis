// Selections of graph nodes and files; the file map and the report are parameters.
import {
    type EscomplexReport,
    type FileMap,
    findReport,
    type Node,
    type VisualIcon,
    type VisualNode,
} from '@qualivis/core';

/** A selected node: the fields it takes from the node. */
export type NodeSelection = Pick<VisualNode, 'id' | 'label' | 'type' | 'report' | 'icons'>;

/** What a click selects: a drawn node, or a function of a preview circle (raw graph node). */
export type SelectableNode = Pick<Node, 'id' | 'label' | 'type' | 'report'> & {
    icons?: VisualIcon[];
};

/** The selection of a clicked node. */
export const createNodeSelection = ({
    id,
    label,
    type,
    report,
    icons,
}: SelectableNode): NodeSelection => ({ id, label, type, report, icons });

/** True if this node alone is selected, with the same report and icons. */
export const isSelectionOf = (
    selection: readonly NodeSelection[] | null,
    { id, report, icons }: SelectableNode
): boolean => {
    const [selected, ...others] = selection ?? [];
    return (
        others.length === 0 &&
        selected?.id === id &&
        selected.report === report &&
        selected.icons === icons
    );
};

/**
 * All components of a file, with the icons of the node with the same id in the app graph.
 */
export const createFileSelection = (
    fileMap: FileMap,
    report: EscomplexReport,
    fileName: string,
    iconsById: ReadonlyMap<string, VisualIcon[]>
): NodeSelection[] => {
    const file = fileMap[fileName];
    const components = file?.components;
    if (!file || !components) {
        return [];
    }

    return Object.keys(components).map(componentName => {
        const id = `${fileName}#${componentName}`;
        return {
            id,
            label: componentName,
            type: 'component',
            report: findReport(report, fileMap, fileName, componentName),
            icons: iconsById.get(id) ?? [],
        };
    });
};
