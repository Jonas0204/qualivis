import type { Node } from '../model/graph';
import { graphSettings } from '../model/graphSettings';
import { sizeConstant } from '../model/qualityMetrics';
import type { MetricReport } from '../model/report';
import { getNodeIcons, type VisualIcon } from './icons';
import { previewWidth } from './previewGeometry';
import { metricValue, resolveThreshold, thresholdLevel } from './thresholds';

/** App view (`app`) or component view (`component`); several visual rules depend on it. */
export type View = 'app' | 'component';

export type VisualOptions = { view: View; sizeMetric: string; nodeSizesBasedOnMetrics: boolean };

export type NodeVisual = {
    width: number;
    height: number;
    warn: boolean;
    error: boolean;
    icons: VisualIcon[] | undefined;
};

/** Size when node sizes are not based on metrics (2 × circleRadius = 48). */
const fixedSize = graphSettings.circleRadius * 2;

/**
 * Size, warning level and icons of a graph node; the node itself stays unchanged.
 */
export const computeNodeVisual = (node: Node, options: VisualOptions): NodeVisual => {
    const report: MetricReport | undefined = node.report?.aggregate || node.report;

    if (!report) {
        console.error('Report not found:', node.id);
        // Without a report the node is 20 wide (48 with fixed sizes) and keeps its own fields, which
        // are undefined on a fresh node copy, so it gets no icons.
        const size = options.nodeSizesBasedOnMetrics ? 20 : fixedSize;
        return {
            width: size,
            height: size,
            warn: !!node.warn,
            error: !!node.error,
            icons: undefined,
        };
    }

    const icons = getNodeIcons(node, report, options.view);
    const threshold = resolveThreshold(options.sizeMetric, node);

    if (threshold === undefined) {
        // A component-only size metric has no threshold for functions: the node gets the fixed size
        // and no warning level.
        return { width: fixedSize, height: fixedSize, warn: false, error: false, icons };
    }

    const value = metricValue(report, options.sizeMetric);
    const level = thresholdLevel(value, threshold);
    const warn = level === 'warn';
    const error = level === 'error';

    if (!options.nodeSizesBasedOnMetrics) {
        // The size is fixed, icons and levels are computed anyway.
        return { width: fixedSize, height: fixedSize, warn, error, icons };
    }

    // The circle area grows with the metric value (not the radius).
    let size = Math.sqrt(((sizeConstant / threshold) * value) / Math.PI);
    if (options.view === 'app') {
        size += previewWidth;
    }
    return { width: size, height: size, warn, error, icons };
};
