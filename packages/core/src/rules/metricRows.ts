import type { Unit } from '../model/analysis';
import { type MetricId, metricIds, qualityMetrics } from '../model/qualityMetrics';
import { resolveThreshold, type ThresholdLevel, thresholdLevel } from './thresholds';

/** One bar of the code quality panel. */
export type MetricRow = {
    id: MetricId;
    name: string;
    description: string;
    /** `undefined` when the unit lacks the metric. */
    value: number | undefined;
    threshold: number;
    /** `value / threshold`, not capped. */
    ratio: number;
    level: ThresholdLevel;
};

/**
 * The metric bars of the code quality panel for a unit: one row per metric with a threshold for
 * it, in the order of `qualityMetrics`. Without metrics there are no rows.
 */
export const metricRows = (unit: Pick<Unit, 'type' | 'label' | 'metrics'>): MetricRow[] => {
    const { metrics } = unit;
    if (!metrics) {
        return [];
    }
    return metricIds.flatMap(id => {
        const threshold = resolveThreshold(id, unit);
        if (threshold === undefined) {
            return [];
        }
        const value = metrics[id];
        const numeric = value ?? Number.NaN;
        const { name, description } = qualityMetrics[id];
        const level = thresholdLevel(numeric, threshold);
        return [{ id, name, description, value, threshold, ratio: numeric / threshold, level }];
    });
};
