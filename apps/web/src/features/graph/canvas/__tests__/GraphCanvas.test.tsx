import type { VisualNode } from '@qualivis/core';
import { act } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { NodeSelection } from '../../../../state/selection';
import { selectionAtom } from '../../../../state/selectionAtoms';
import { renderWithState } from '../../../../test/renderWithState';
import { svgMarkup } from '../../../../test/svgSnapshot';
import { initial } from '../../../../test/TestProvider';
import { createStore } from '../../scene/store';
import { GraphCanvas } from '../GraphCanvas';

const placed = (id: string, extra: Partial<VisualNode> = {}): VisualNode => ({
    id,
    width: 48,
    height: 48,
    warn: false,
    error: false,
    type: 'component',
    ...extra,
});

const nodes = [
    placed('/app/src/App.js#App', { label: 'App', kind: 'ClassComponent' }),
    placed('/app/src/Footer.js#Footer'),
];

/** A scene that binds nothing: the canvas draws only the structure. */
const sceneStub = () => ({
    bindSvg: () => undefined,
    bindZoomGroup: () => undefined,
    bindLinks: () => undefined,
    bindNodes: () => undefined,
    hiddenLabels: createStore<ReadonlySet<string>>(new Set()),
});

const draw = ({
    scene = sceneStub(),
    shown = nodes,
    showCluster = false,
    selected = null,
}: {
    scene?: ReturnType<typeof sceneStub>;
    shown?: VisualNode[];
    showCluster?: boolean;
    selected?: NodeSelection[] | null;
} = {}) =>
    renderWithState(
        <GraphCanvas
            scene={scene}
            nodes={shown}
            view="component"
            options={{ text: true, currentSizeMetricErrorHighlighting: false }}
            showCluster={showCluster}
        />,
        { initialValues: [initial(selectionAtom, selected)] }
    ).container;

describe('GraphCanvas', () => {
    it('draws defs, the empty link paths and one group per node, hatching class components', () => {
        const svg = draw({ selected: [{ id: '/app/src/Footer.js#Footer' }] }).querySelector('svg');
        const markup = svgMarkup(svg as Element).replace(/(qv-arrowhead|qv-hatch)-[\w-]+/g, '$1');

        expect(markup).toMatchInlineSnapshot(`
          "<svg aria-label="Component graph" class="qv-graph" role="img">
            <defs>
              <marker id="qv-arrowhead" markerHeight="8" markerWidth="8" orient="auto" refX="9" refY="0" viewBox="-0 -5 10 10">
                <path d="M 0,-5 L 10 ,0 L 0,5" fill="#999" stroke="none" />
              </marker>
              <pattern height="5" id="qv-hatch" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse" width="5">
                <line opacity="0.6" stroke-width="2" style="stroke: var(--qv-graph-component)" x1="0" x2="0" y1="0" y2="5" />
              </pattern>
            </defs>
            <g class="zoom-group">
              <g class="links" style="fill: none; stroke-opacity: 0.6; stroke-width: var(--qv-link-stroke-width, 0.8); stroke: rgb(153, 153, 153)">
                <g style="transition: opacity 250ms cubic-bezier(0.65, 0, 0.35, 1)">
                  <path />
                  <path stroke-dasharray="4 2" />
                  <path style="fill: rgb(153, 153, 153); stroke: none" />
                </g>
                <g style="transition: opacity 250ms cubic-bezier(0.65, 0, 0.35, 1)">
                  <path />
                  <path stroke-dasharray="4 2" />
                  <path style="fill: rgb(153, 153, 153); stroke: none" />
                </g>
              </g>
              <g class="nodes">
                <g class="node" style="cursor: pointer; outline: none; transition: opacity 250ms cubic-bezier(0.65, 0, 0.35, 1)">
                  <circle r="24" style="fill: var(--qv-node-fill, var(--qv-graph-component-fill))" />
                  <circle data-part="overlay" fill="url(#qv-hatch)" r="24" stroke-width="1" style="stroke: var(--qv-graph-component)" />
                  <text style="dominant-baseline: central; fill: var(--colorText); font-size: var(--qv-label-font-size, 14px); pointer-events: none; text-anchor: middle">
                    <tspan>
                      App
                    </tspan>
                    <tspan dy="1.2em" x="0" />
                  </text>
                </g>
                <g class="node" style="cursor: pointer; outline: none; transition: opacity 250ms cubic-bezier(0.65, 0, 0.35, 1)">
                  <circle r="24" style="fill: var(--qv-node-fill, var(--qv-graph-component-selected))" />
                  <circle data-part="overlay" fill="transparent" r="24" stroke-width="2" style="stroke: var(--qv-graph-component)" />
                  <text style="dominant-baseline: central; fill: var(--colorText); font-size: var(--qv-label-font-size, 14px); pointer-events: none; text-anchor: middle">
                    <tspan>
                      /app/src/Footer.js#Footer
                    </tspan>
                    <tspan dy="1.2em" x="0" />
                  </text>
                </g>
              </g>
            </g>
          </svg>
          "
        `);
    });

    it('gives two graphs in one document their own defs', () => {
        const first = draw().querySelector('marker')?.id;
        const second = draw().querySelector('marker')?.id;

        expect(first).toBeDefined();
        expect(second).not.toBe(first);
    });

    it('paints the clusters of the component view only with cluster colours on', () => {
        const clustered = [placed('a', { type: 'innerFunction', cluster: 0 }), placed('b')];
        const fills = (container: HTMLElement) =>
            Array.from(
                container.querySelectorAll<SVGCircleElement>('g.node > circle:first-of-type'),
                circle => circle.style.fill
            );

        // Cluster 0 as captured from the legacy app (testdata/golden/mini/legacy-cluster-colors.json).
        expect(fills(draw({ shown: clustered, showCluster: true }))).toEqual([
            'var(--qv-node-fill, rgb(224, 199, 246))',
            'var(--qv-node-fill, var(--qv-graph-component-fill))',
        ]);
        expect(fills(draw({ shown: clustered }))).toEqual([
            'var(--qv-node-fill, var(--qv-graph-function-fill))',
            'var(--qv-node-fill, var(--qv-graph-component-fill))',
        ]);
    });

    it('shows the labels the scene hides as tooltips', () => {
        const scene = sceneStub();
        const container = draw({ scene });

        act(() => scene.hiddenLabels.set(new Set(['/app/src/App.js#App'])));

        expect(
            Array.from(container.querySelectorAll('g.node > title'), t => t.textContent)
        ).toEqual(['App']);
    });
});
