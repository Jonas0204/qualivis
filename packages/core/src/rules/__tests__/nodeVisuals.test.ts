import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { component, fn, metrics } from '../../../test/units';
import { nodeSize, type VisualOptions } from '../nodeVisuals';

const componentView: VisualOptions = { view: 'component', sizeMetric: 'loc' };
const appView: VisualOptions = { ...componentView, view: 'app' };

const app = (loc: number) => component('App', { metrics: metrics({ loc }) });

describe('nodeSize', () => {
    // A missing report is logged; keep the test output clean.
    beforeEach(() => {
        vi.spyOn(console, 'error').mockImplementation(() => {});
    });
    afterEach(() => {
        vi.restoreAllMocks();
    });

    it('sizes the circle area by the metric (component view)', () => {
        // sqrt((16000 / 200) * 200 / π) = sqrt(5092.96…) = 71.36…
        expect(nodeSize(app(200), componentView)).toBeCloseTo(71.365, 3);
    });

    it('adds the preview width of 14 in the app view', () => {
        expect(nodeSize(app(200), appView)).toBeCloseTo(nodeSize(app(200), componentView) + 14, 12);
    });

    it('uses the custom threshold of the render function', () => {
        // sqrt((16000 / 60) * 60 / π): at the threshold every node has the same size
        const render = fn('render', { metrics: metrics({ loc: 60 }) });
        expect(nodeSize(render, componentView)).toBeCloseTo(71.365, 3);
    });

    it('makes a node without metrics 20 wide and logs it', () => {
        expect(nodeSize(component('App', { metrics: undefined }), appView)).toBe(20);
        expect(console.error).toHaveBeenCalledWith('Report not found:', 'App');
    });

    it('gives the fixed size 48 when the size metric has no threshold for the unit', () => {
        // jsxLoc only has a threshold for components
        expect(nodeSize(fn('handleClick'), { ...componentView, sizeMetric: 'jsxLoc' })).toBe(48);
    });
});
