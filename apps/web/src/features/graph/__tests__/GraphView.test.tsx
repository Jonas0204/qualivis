import { analyzeProject } from '@qualivis/core';
import { act } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { perfSnapshot, resetPerfStats } from '../../../lib/perfStats';
import { analysisAtom, initialAnalysisState } from '../../../state/analysisAtoms';
import { loadFixture } from '../../../test/fixtures';
import { renderWithState } from '../../../test/renderWithState';
import { initial } from '../../../test/TestProvider';
import { GraphView } from '../GraphView';
import type { LayoutFactory } from '../layout/createLayout';
import type { LayoutNode } from '../layout/types';

const done = initial(analysisAtom, {
    ...initialAnalysisState,
    status: 'done',
    result: analyzeProject(loadFixture('mini')),
});

const measure = {
    bounds: () => ({ x: 0, y: 0, width: 100, height: 100 }),
    viewport: () => ({ width: 400, height: 300 }),
};

/** Fake engine that places the nodes in a row and ticks when the test says so. */
const tickingLayout = () => {
    const ticks = new Set<() => void>();
    let laidOut: LayoutNode[] = [];
    const createLayout: LayoutFactory = (_flowLayout, { nodes }) => {
        laidOut = nodes;
        return {
            start: () => {
                nodes.forEach((node, index) => {
                    node.x = index * 100;
                    node.y = 0;
                });
                for (const tick of ticks) {
                    tick();
                }
            },
            stop: () => {},
            halt: () => {},
            onTick: listener => {
                ticks.add(listener);
                return () => ticks.delete(listener);
            },
            onEnd: () => () => undefined,
            drag: () => {},
            dragEnd: () => {},
        };
    };
    const tick = () => {
        for (const listener of ticks) {
            listener();
        }
    };
    return { createLayout, tick, nodes: () => laidOut };
};

describe('GraphView', () => {
    beforeEach(() => {
        vi.useFakeTimers({ toFake: ['requestAnimationFrame', 'cancelAnimationFrame'] });
        vi.spyOn(console, 'log').mockImplementation(() => {});
        vi.spyOn(console, 'error').mockImplementation(() => {});
    });
    afterEach(() => {
        vi.useRealTimers();
        vi.restoreAllMocks();
    });

    it('moves the drawn nodes in a layout frame without rendering them', () => {
        const layout = tickingLayout();
        const { container } = renderWithState(
            <GraphView createLayout={layout.createLayout} measure={measure} />,
            { initialValues: [done] }
        );
        act(() => vi.advanceTimersToNextFrame());
        const first = layout.nodes()[0];
        const group = container.querySelector('g.node');
        expect(group?.getAttribute('transform')).toBe('translate(0, 0)');

        resetPerfStats();
        if (first) {
            first.x = 42;
            first.y = 7;
        }
        act(() => {
            layout.tick();
            vi.advanceTimersToNextFrame();
        });

        expect(group?.getAttribute('transform')).toBe('translate(42, 7)');
        expect(perfSnapshot().counts['render.GraphNodes']).toBeUndefined();
    });
});
