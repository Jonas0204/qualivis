import type { VisualLink, VisualNode } from '@qualivis/core';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { renderWithState } from '../../../../test/renderWithState';
import { GraphLinks, type PositionWriter } from '../GraphLinks';
import type { GraphFade } from '../useFade';

const node = (id: string, x: number, y: number): VisualNode => ({
    id,
    x,
    y,
    width: 48,
    height: 48,
    warn: false,
    error: false,
});

const a = node('a', 0, 0);
const b = node('b', 100, 0);
const c = node('c', 0, 200);
const composition: VisualLink = { source: a, target: b };
const inheritance: VisualLink = { source: a, target: c, inherits: true };
const links = [composition, inheritance];

const fadeTo = (...opaqueLinks: VisualLink[]): GraphFade<VisualLink> => ({
    opaqueNodes: new Set(),
    indirectNodes: new Set(),
    opaqueLinks: new Set(opaqueLinks),
});

const draw = (fade?: GraphFade<VisualLink>) => {
    const writer = createRef<PositionWriter>();
    const ui = (shownFade?: GraphFade<VisualLink>) => (
        <svg role="img" aria-label="Test graph">
            <GraphLinks
                links={links}
                view="component"
                fade={shownFade}
                strokeWidth={0.8}
                writerRef={writer}
            />
        </svg>
    );
    const { container, rerender } = renderWithState(ui(fade));
    /** Opacity and the lines (solid, dashed) of the kept and the faded group. */
    const groups = () =>
        Array.from(container.querySelectorAll<SVGGElement>('g.links > g'), group => ({
            opacity: group.style.opacity,
            lines: Array.from(group.children, path => path.getAttribute('d')).slice(0, 2),
        }));
    return {
        container,
        groups,
        writer,
        show: (next?: GraphFade<VisualLink>) => rerender(ui(next)),
    };
};

describe('GraphLinks', () => {
    it('draws all links as paths of solid lines, dashed lines and heads', () => {
        const { container } = draw();

        expect(container.querySelector('g.links')).toMatchInlineSnapshot(`
          <g
            class="links"
            style="stroke: rgb(153, 153, 153); stroke-opacity: 0.6; stroke-width: var(--qv-link-stroke-width, 0.8); fill: none;"
          >
            <g
              style="transition: opacity 250ms cubic-bezier(0.65, 0, 0.35, 1);"
            >
              <path
                d="M0,0L75.5,0"
              />
              <path
                d="M0,0L0,175.5"
                stroke-dasharray="4 2"
              />
              <path
                d="M69.74,3.2L76.14,0L69.74,-3.2ZM-3.2,169.74L0,176.14L3.2,169.74Z"
                style="fill: rgb(153, 153, 153); stroke: none;"
              />
            </g>
            <g
              style="transition: opacity 250ms cubic-bezier(0.65, 0, 0.35, 1);"
            >
              <path
                d=""
              />
              <path
                d=""
                stroke-dasharray="4 2"
              />
              <path
                d=""
                style="fill: rgb(153, 153, 153); stroke: none;"
              />
            </g>
          </g>
        `);
    });

    it('fades the links that do not stay visible as a group, which eases back afterwards', () => {
        const { groups, show } = draw(fadeTo(inheritance));

        expect(groups()).toEqual([
            { opacity: '', lines: ['', 'M0,0L0,175.5'] },
            { opacity: '0.1', lines: ['M0,0L75.5,0', ''] },
        ]);

        show(undefined);
        expect(groups()).toEqual([
            { opacity: '', lines: ['', 'M0,0L0,175.5'] },
            { opacity: '', lines: ['M0,0L75.5,0', ''] },
        ]);
    });

    it('moves the lines with the writer, with an area only those inside it', () => {
        const { groups, writer } = draw();

        b.y = 100;
        // The dashed link lies left of the area.
        writer.current?.({ x: 10, y: -10, width: 150, height: 150 });
        expect(groups()[0]?.lines).toEqual(['M0,0L82.68,82.68', '']);

        b.y = 0;
        writer.current?.();
        expect(groups()[0]?.lines).toEqual(['M0,0L75.5,0', 'M0,0L0,175.5']);
    });
});
