import type { Unit } from '../model/analysis';
import { type MetricId, qualityMetrics, warningThreshold } from '../model/qualityMetrics';

/**
 * Threshold of a quality metric for a unit: inner functions named render have their own where
 * there is one; undefined when the unit has none (component-only metrics for functions).
 */
export const resolveThreshold = (
    metricId: MetricId,
    unit: Pick<Unit, 'type' | 'label'>
): number | undefined => {
    const { thresholds } = qualityMetrics[metricId];
    if (unit.type === 'component') {
        return thresholds.component;
    }
    return (unit.label === 'render' ? thresholds.render : undefined) ?? thresholds.innerFunction;
};

export type ThresholdLevel = 'ok' | 'warn' | 'error';

/**
 * Level of a metric value against its threshold: `error` from the threshold on, `warn` from
 * `warningThreshold` (80 %) of it. NaN is `ok`.
 */
export const thresholdLevel = (value: number, threshold: number): ThresholdLevel =>
    value >= threshold ? 'error' : value >= threshold * warningThreshold ? 'warn' : 'ok';
