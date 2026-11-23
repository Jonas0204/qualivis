import { isColliding, type Rect } from '../../../lib/isColliding';

/** Where the label of a node is drawn. */
export type LabelRect = { id: string; rect: Rect };

/**
 * Ids of the labels to hide (legacy hideOverlappingLabels, graph.component.ts:952-982): every
 * label is compared with all labels before it in document order, and of two overlapping labels the
 * earlier one is hidden.
 */
export const hiddenLabels = (labels: readonly LabelRect[]): Set<string> => {
    const hidden = new Set<string>();
    for (const label of labels) {
        for (const earlier of labels) {
            if (earlier === label) {
                break;
            }
            if (isColliding(label.rect, earlier.rect)) {
                hidden.add(earlier.id);
            }
        }
    }
    return hidden;
};
