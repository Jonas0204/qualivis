import type { VisualNode } from '@qualivis/core';
import { debounce } from '../../../lib/debounce';
import type { Rect } from '../../../lib/isColliding';
import { timed } from '../../../lib/perfStats';
import { hiddenLabels, type LabelRect } from './labelCollision';
import { forEachNodeGroup, labelOf } from './sceneIndex';
import { createStore } from './store';

/** Measures a label text; jsdom has no layout, so tests pass fixed values. */
export type LabelMeasure = (label: SVGTSpanElement) => Rect;

const browserLabelMeasure: LabelMeasure = label => label.getBoundingClientRect();

/** Wait of the legacy debouncedHideOverlappingLabels (graph.component.ts:72). */
const wait = 250;

const noIds: ReadonlySet<string> = new Set();

const sameIds = (a: ReadonlySet<string>, b: ReadonlySet<string>) =>
    a.size === b.size && [...a].every(id => b.has(id));

/** The drawn nodes: the layer of GraphNodes and the nodes it draws. */
export type DrawnNodes = { layer: SVGGElement; nodes: readonly VisualNode[] };

/**
 * Overlapping labels (G18, §13): 250 ms after the last call of `schedule` it hides the earlier of
 * two overlapping labels; the node then shows its label as tooltip (GraphNode).
 */
export class LabelScheduler {
    readonly hidden = createStore(noIds);
    private readonly drawn: () => DrawnNodes | undefined;
    private readonly measure: LabelMeasure;
    private readonly measureSoon = debounce(() => this.measureNow(), wait);
    private enabled = true;

    constructor(drawn: () => DrawnNodes | undefined, measure = browserLabelMeasure) {
        this.drawn = drawn;
        this.measure = measure;
    }

    /** Settings "text" and "hide overlapping labels": without either nothing is hidden. */
    configure(enabled: boolean): void {
        this.enabled = enabled;
        if (!enabled) {
            this.reset();
        }
    }

    /** At every end of the layout (also after dragging) and when the zoom level changes. */
    schedule(): void {
        if (this.enabled) {
            this.measureSoon();
        }
    }

    /** A new layout run shows every label, as the legacy restartGraph drew new ones. */
    reset(): void {
        this.measureSoon.cancel();
        this.hidden.set(noIds);
    }

    cancel(): void {
        this.measureSoon.cancel();
    }

    private measureNow(): void {
        const drawn = this.drawn();
        if (!drawn) {
            return;
        }
        const labels: { id: string; label: SVGTSpanElement }[] = [];
        forEachNodeGroup(drawn.layer, drawn.nodes, (group, node) => {
            const label = labelOf(group);
            if (label) {
                labels.push({ id: node.id, label });
            }
        });
        // As in the legacy app, every label is shown before it is measured, so a label hidden at
        // the last zoom level can come back. Afterwards each label gets the display React gave it,
        // until React draws the new result.
        const displays = labels.map(({ label }) => label.style.display);
        for (const { label } of labels) {
            label.style.display = '';
        }
        const rects: LabelRect[] = timed('labels.measure', () =>
            labels.map(({ id, label }) => ({ id, rect: this.measure(label) }))
        );
        labels.forEach(({ label }, index) => {
            label.style.display = displays[index] ?? '';
        });
        const ids = hiddenLabels(rects);
        // The same set when nothing changed, so that the graph does not render after every zoom.
        if (!sameIds(this.hidden.get(), ids)) {
            this.hidden.set(ids);
        }
    }
}
