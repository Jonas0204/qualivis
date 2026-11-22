import { graphSettings, qualityMetrics, type View } from '@qualivis/core';
import { useState } from 'react';
import type { SelectOption } from '../../../../../common-components';

export const sizeMetricOptions = (view: View): SelectOption[] =>
    Object.entries(qualityMetrics)
        .filter(([, metric]) => view === 'app' || !metric.componentOnly)
        .map(([value, metric]) => ({ value, label: metric.name }));

/** Component-only metrics make no sense in the component view, so they reset to the default. */
export const useSizeMetric = (view: View | undefined) => {
    const [sizeMetric, setSizeMetric] = useState(graphSettings.defaultSizeMetric);
    if (view === 'component' && qualityMetrics[sizeMetric]?.componentOnly) {
        setSizeMetric(graphSettings.defaultSizeMetric);
    }
    return [sizeMetric, setSizeMetric] as const;
};
