// Units for the tests of the rules.
import type { ComponentUnit, FunctionUnit, Metrics } from '../src/model/analysis';

/** Metrics far below every threshold; `logicalLoc` is not 0. */
export const metrics = (values: Partial<Metrics> = {}): Metrics => ({
    loc: 10,
    logicalLoc: 5,
    jsxLoc: 2,
    jsxDepth: 1,
    cyclomatic: 1,
    halsteadDifficulty: 1,
    halsteadBugs: 0.01,
    params: 0,
    ...values,
});

export const fn = (id: string, extra: Partial<FunctionUnit> = {}): FunctionUnit => ({
    id,
    label: id,
    type: 'innerFunction',
    kind: 'FunctionComponent',
    metrics: metrics(),
    special: false,
    returnsJSX: false,
    isUsingThis: false,
    ...extra,
});

export const component = (id: string, extra: Partial<ComponentUnit> = {}): ComponentUnit => ({
    id,
    label: id,
    type: 'component',
    kind: 'FunctionComponent',
    metrics: metrics(),
    extends: false,
    functions: [],
    ...extra,
});
