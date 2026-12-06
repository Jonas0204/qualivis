import type { Unit, VisualNode } from '@qualivis/core';
import type { ComponentProps } from 'react';
import { describe, expect, it } from 'vitest';
import { renderWithState } from '../../../../test/renderWithState';
import { component, fn, visualNode } from '../../../../test/units';
import { GraphNode } from '../GraphNode';

const app = (extra: Parameters<typeof component>[1] = {}) =>
    component('/app/src/App.js#App', { label: 'App', ...extra });

/** Width 62 gives a main radius of 24 in the app view. */
const visual = (unit: Unit = app(), extra: Partial<VisualNode> = {}): VisualNode =>
    visualNode(unit.id, { width: 62, height: 62, x: 10, y: 20, ...extra }, unit);

type Props = Partial<ComponentProps<typeof GraphNode>>;

const ui = (props: Props = {}) => (
    <svg role="img" aria-label="Test graph">
        <GraphNode node={visual()} view="app" selected={false} labelHidden={false} {...props} />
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
            node: visual(
                app({
                    functions: [
                        fn('render', { returnsJSX: true, special: true }),
                        fn('handleClick'),
                    ],
                }),
                { icons: [{ icon: 'warning', class: 'warn', description: { text: 'Too big.' } }] }
            ),
        });

        expect(container.querySelector('g.node')).toMatchInlineSnapshot(`
          <g
            class="node css-9va8bw"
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
              class="css-1vyrm9p"
            >
              <tspan>
                App
              </tspan>
              <tspan
                dy="1.2em"
                x="0"
              >
                <tspan
                  class="css-1yxgmi1"
                  style="fill: var(--qv-warn);"
                >
                  warning
                </tspan>
              </tspan>
            </text>
          </g>
        `);
    });

    it('colours by type, selection and cluster', () => {
        const stroke = (props: Props) => draw(props).overlay?.style.stroke;
        // The fill the main circle has unless the fading sets one (--qv-node-fill).
        const fill = (props: Props) =>
            draw(props).main?.style.fill.replace(/^var\(--qv-node-fill, (.*)\)$/, '$1');

        expect(fill({ selected: true })).toBe('var(--qv-graph-component-selected)');
        expect(fill({ node: visual(fn('f', { special: true })) })).toBe(
            'var(--qv-graph-special-fill)'
        );
        expect(stroke({ node: visual() })).toBe('var(--qv-graph-component)');
        expect(stroke({ stroke: 'red' })).toBe('red');
        expect(fill({ selected: true, fill: 'blue' })).toBe('blue');
    });

    it('draws an inner ring for a function that returns JSX', () => {
        const rings = (unit: Unit) =>
            draw({ node: visual(unit) }).container.querySelectorAll('g.node > circle[fill="none"]');

        expect(rings(fn('renderItem', { returnsJSX: true }))).toHaveLength(1);
        expect(rings(fn('handleClick'))).toHaveLength(0);
    });

    it('hatches class components', () => {
        const { overlay } = draw({ node: visual(app({ kind: 'ClassComponent' })) });

        expect(overlay?.getAttribute('fill')).toBe('url(#diagonalHatch)');
    });

    it('hides preview circles that do not fit and adds "...", only in the app view', () => {
        // Width 20: preview circles from index 5 on no longer fit.
        const node = visual(app({ functions: Array.from({ length: 8 }, (_, i) => fn(`f${i}`)) }), {
            width: 20,
        });
        const { container } = draw({ node });
        const previews = Array.from(
            container.querySelectorAll<SVGCircleElement>('g.node > circle:nth-of-type(n + 3)')
        );

        expect(previews.map(circle => circle.style.display === 'none')).toEqual([
            ...Array(5).fill(false),
            ...Array(3).fill(true),
        ]);
        const dots = container.querySelector<SVGTextElement>('g.node > text:not(:has(tspan))');
        expect(dots && getComputedStyle(dots).fill).toBe('var(--qv-graph-function-preview)');
        expect(
            draw({ node, view: 'component' }).container.querySelectorAll('g.node > circle')
        ).toHaveLength(2);
    });

    it('shows a hidden label as tooltip', () => {
        const { container } = draw({ labelHidden: true });
        const label = container.querySelector<SVGTSpanElement>('text > tspan');

        expect(label?.style.display).toBe('none');
        expect(container.querySelector('g.node > title')?.textContent).toBe('App');
    });
});
