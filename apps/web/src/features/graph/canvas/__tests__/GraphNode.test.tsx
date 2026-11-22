import type { Node, VisualNode } from '@qualivis/core';
import type { ComponentProps } from 'react';
import { describe, expect, it } from 'vitest';
import { renderWithState } from '../../../../test/renderWithState';
import { GraphNode } from '../GraphNode';

/** Width 62 gives a main radius of 24 in the app view. */
const visual = (extra: Partial<VisualNode> = {}): VisualNode => ({
    id: '/app/src/App.js#App',
    label: 'App',
    type: 'component',
    kind: 'FunctionComponent',
    width: 62,
    height: 62,
    warn: false,
    error: false,
    x: 10,
    y: 20,
    ...extra,
});

const fn = (id: string, extra: Partial<Node> = {}): Node => ({
    id,
    type: 'innerFunction',
    ...extra,
});

type Props = Partial<ComponentProps<typeof GraphNode>>;

const ui = (props: Props = {}) => (
    <svg role="img" aria-label="Test graph">
        <GraphNode
            node={visual()}
            view="app"
            text
            currentSizeMetricErrorHighlighting={false}
            selected={false}
            labelHidden={false}
            {...props}
        />
    </svg>
);

const draw = (props?: Props) => {
    const { container } = renderWithState(ui(props));
    const [main, overlay] = container.querySelectorAll<SVGCircleElement>('g.node > circle');
    return { container, main, overlay };
};

describe('GraphNode', () => {
    it('draws circles, preview circles and label with icons', () => {
        const { container } = draw({
            node: visual({
                returnsJSX: true,
                icons: [{ icon: 'warning', class: 'warn', description: { text: 'Too big.' } }],
                functions: [fn('render', { returnsJSX: true, special: true }), fn('handleClick')],
            }),
        });

        expect(container.querySelector('g.node')).toMatchInlineSnapshot(`
          <g
            class="node"
            style="cursor: pointer; outline: none; transition: opacity 250ms cubic-bezier(0.65, 0, 0.35, 1);"
          >
            <circle
              r="24"
              style="fill: var(--qv-node-fill, var(--qv-graph-component-fill));"
            />
            <circle
              data-part="overlay"
              fill="transparent"
              r="24"
              stroke-width="1"
              style="stroke: var(--qv-graph-component);"
            />
            <circle
              fill="none"
              r="21"
              stroke-width="1"
              style="stroke: var(--qv-graph-component);"
            />
            <circle
              cx="1.7145055188062944e-15"
              cy="-28"
              data-function="0"
              opacity="0.5"
              r="3"
              stroke-width="1"
              style="fill: var(--qv-graph-special-preview-jsx); stroke: var(--qv-graph-special);"
            >
              <title>
                render
              </title>
            </circle>
            <circle
              cx="6.927310859126644"
              cy="-27.129547807898053"
              data-function="1"
              opacity="0.5"
              r="3"
              stroke-width="1"
              style="fill: var(--qv-graph-function-preview); stroke: var(--qv-graph-function);"
            >
              <title>
                handleClick
              </title>
            </circle>
            <text
              style="font-size: var(--qv-label-font-size, 14px); dominant-baseline: central; text-anchor: middle; pointer-events: none; fill: var(--colorText);"
            >
              <tspan>
                App
              </tspan>
              <tspan
                dy="1.2em"
                x="0"
              >
                <tspan
                  style="font-family: var(--qv-font-icons), monospace; text-anchor: middle; dominant-baseline: central; fill: var(--qv-warn);"
                >
                  warning
                </tspan>
              </tspan>
            </text>
          </g>
        `);
    });

    it('colours by type, selection, warning and cluster', () => {
        const stroke = (props: Props) => draw(props).overlay?.style.stroke;
        // The fill the main circle has unless the fading sets one (--qv-node-fill).
        const fill = (props: Props) =>
            draw(props).main?.style.fill.replace(/^var\(--qv-node-fill, (.*)\)$/, '$1');
        const highlight = { currentSizeMetricErrorHighlighting: true };

        expect(fill({ selected: true })).toBe('var(--qv-graph-component-selected)');
        expect(fill({ node: visual({ type: 'innerFunction', special: true }) })).toBe(
            'var(--qv-graph-special-fill)'
        );
        expect(fill({ node: visual({ special: true }) })).toBe('var(--qv-graph-component-fill)');
        expect(stroke({ node: visual({ warn: true }) })).toBe('var(--qv-graph-component)');
        expect(stroke({ node: visual({ warn: true }), ...highlight })).toBe('var(--qv-warn)');
        expect(stroke({ node: visual({ error: true }), ...highlight })).toBe('var(--qv-error)');
        expect(stroke({ node: visual({ error: true }), ...highlight, stroke: 'red' })).toBe('red');
        expect(fill({ selected: true, fill: 'blue' })).toBe('blue');
    });

    it('hatches class components', () => {
        const { overlay } = draw({ node: visual({ kind: 'ClassComponent' }) });

        expect(overlay?.getAttribute('fill')).toBe('url(#diagonalHatch)');
    });

    it('hides preview circles that do not fit and adds "...", only in the app view', () => {
        // Width 20: preview circles from index 5 on no longer fit.
        const node = visual({
            width: 20,
            functions: Array.from({ length: 8 }, (_, i) => fn(`f${i}`)),
        });
        const { container } = draw({ node });
        const previews = Array.from(
            container.querySelectorAll<SVGCircleElement>('g.node > circle:nth-of-type(n + 3)')
        );

        expect(previews.map(circle => circle.style.display === 'none')).toEqual([
            ...Array(5).fill(false),
            ...Array(3).fill(true),
        ]);
        expect(
            container.querySelector<SVGTextElement>('g.node > text:not(:has(tspan))')?.style.fill
        ).toBe('var(--qv-graph-function-preview)');
        expect(
            draw({ node, view: 'component' }).container.querySelectorAll('g.node > circle')
        ).toHaveLength(2);
    });

    it('shows a hidden label as tooltip, but only with the text setting on', () => {
        const { container } = draw({ labelHidden: true });
        const label = container.querySelector<SVGTSpanElement>('text > tspan');

        expect(label?.style.display).toBe('none');
        expect(container.querySelector('g.node > title')?.textContent).toBe('App');

        const textOff = draw({ labelHidden: true, text: false });
        expect(textOff.container.querySelector('text, title')).toBeNull();
    });
});
