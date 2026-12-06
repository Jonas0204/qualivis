import type { Metrics } from './analysis';

/** The metrics with thresholds; the key order is the order of the icons and of the panel. */
export type MetricId = Exclude<keyof Metrics, 'logicalLoc'>;

export type QualityMetric = {
    name: string;
    description: string;
    /** `render`: inner functions named render; without it they take `innerFunction`. */
    thresholds: { component: number; innerFunction?: number; render?: number };
    /** Only components have the metric. */
    componentOnly?: boolean;
};

export const qualityMetrics: Record<MetricId, QualityMetric> = {
    loc: {
        name: 'Lines of Code',
        description: 'The number of lines of code including comments.',
        thresholds: { component: 200, innerFunction: 40, render: 60 },
    },
    jsxLoc: {
        name: 'Lines of JSX Code',
        description: 'The line count of root level JSX elements.',
        thresholds: { component: 65 },
        componentOnly: true,
    },
    jsxDepth: {
        name: 'Maximum JSX nesting',
        description:
            'JSX nesting is counted by the number of nested JSX children or JSX elements in JSX ' +
            'expressions starting with 1 for the top level.',
        thresholds: { component: 8 },
        componentOnly: true,
    },
    cyclomatic: {
        name: 'Cyclomatic Complexity',
        description: 'The number of distinct paths through a block of code.',
        thresholds: { component: 30, innerFunction: 8, render: 12 },
    },
    halsteadDifficulty: {
        name: 'Halstead Difficulty',
        description:
            'The difficulty to write or understand the program, e.g. when doing code review.',
        thresholds: { component: 50, innerFunction: 15, render: 22.5 },
    },
    halsteadBugs: {
        name: 'Halstead Bugs',
        description: 'An estimate for the number of errors in the implementation.',
        thresholds: { component: 1, innerFunction: 0.4, render: 0.6 },
    },
    params: {
        name: 'Parameter Count',
        description:
            'The number of parameters, analysed statically from the function signature. ' +
            '(ignoring the arguments object)',
        thresholds: { component: 20, innerFunction: 6, render: 1 },
    },
};

export const metricIds = Object.keys(qualityMetrics) as MetricId[];

export const warningThreshold = 0.8;
export const sizeConstant = 16000; // circle area if metric = threshold
