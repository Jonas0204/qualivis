import type { Unit } from '../model/analysis';
import { graphSettings } from '../model/graphSettings';
import { type MetricId, sizeConstant } from '../model/qualityMetrics';
import { previewWidth } from './previewGeometry';
import { resolveThreshold } from './thresholds';

/** App view (`app`) or component view (`component`); several visual rules depend on it. */
export type View = 'app' | 'component';

export type VisualOptions = { view: View; sizeMetric: MetricId };

/** Size of a node whose size metric has no threshold (2 × circleRadius = 48). */
const fixedSize = graphSettings.circleRadius * 2;

/** Size of a node without metrics. */
const unknownSize = 20;

/**
 * Diameter of a unit's node: its circle area grows with the value of the size metric (not the
 * radius), app view nodes add room for the preview circles.
 */
export const nodeSize = (unit: Unit, { view, sizeMetric }: VisualOptions): number => {
    if (!unit.metrics) {
        console.error('Report not found:', unit.id);
        return unknownSize;
    }
    const threshold = resolveThreshold(sizeMetric, unit);
    // A component-only size metric has no threshold for functions.
    if (threshold === undefined) {
        return fixedSize;
    }
    const value = unit.metrics[sizeMetric] ?? Number.NaN;
    const size = Math.sqrt(((sizeConstant / threshold) * value) / Math.PI);
    return view === 'app' ? size + previewWidth : size;
};
