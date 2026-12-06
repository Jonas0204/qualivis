import type { VisualLink, VisualNode } from '@qualivis/core';
import { describe, expect, it } from 'vitest';
import { visualNode } from '../../../../test/units';
import { LinkWriter } from '../linkWriter';

const node = (id: string, x: number, y: number): VisualNode =>
    visualNode(id, { x, y, width: 48, height: 48 });

const svgElement = (name: string) => document.createElementNS('http://www.w3.org/2000/svg', name);

/** The layer as GraphLinks draws it: two groups of three empty paths. */
const drawLayer = () => {
    const layer = svgElement('g') as SVGGElement;
    for (let group = 0; group < 2; group++) {
        const g = svgElement('g');
        g.append(svgElement('path'), svgElement('path'), svgElement('path'));
        layer.append(g);
    }
    return layer;
};

const setup = () => {
    const a = node('a', 0, 0);
    const b = node('b', 100, 0);
    const c = node('c', 0, 200);
    const composition: VisualLink = { source: a, target: b };
    const inheritance: VisualLink = { source: a, target: c, inherits: true };
    const layer = drawLayer();
    const writer = new LinkWriter();
    writer.bind(layer);
    writer.setLinks([composition, inheritance], 'component');
    /** Opacity and the paths (solid, dashed, heads) of the kept and the faded group. */
    const groups = () =>
        Array.from(layer.children as HTMLCollectionOf<SVGGElement>, group => ({
            opacity: group.style.opacity,
            paths: Array.from(group.children, path => path.getAttribute('d')),
        }));
    return { a, b, composition, inheritance, writer, groups };
};

describe('LinkWriter', () => {
    it('writes all links as paths of solid lines, dashed lines and arrow heads', () => {
        const { writer, groups } = setup();

        writer.write();

        expect(groups()).toMatchInlineSnapshot(`
          [
            {
              "opacity": "",
              "paths": [
                "M0,0L75.5,0",
                "M0,0L0,175.5",
                "M69.74,3.2L76.14,0L69.74,-3.2ZM-3.2,169.74L0,176.14L3.2,169.74Z",
              ],
            },
            {
              "opacity": "",
              "paths": [
                "",
                "",
                "",
              ],
            },
          ]
        `);
    });

    it('fades the links that do not stay visible as a group, which eases back afterwards', () => {
        const { writer, groups, inheritance } = setup();
        writer.write();

        // At the positions of the last write.
        writer.setFade(new Set([inheritance]));
        expect(groups().map(({ opacity, paths }) => [opacity, paths[0], paths[1]])).toEqual([
            ['', '', 'M0,0L0,175.5'],
            ['0.1', 'M0,0L75.5,0', ''],
        ]);

        // The split stays until new links come, so that the faded group eases back.
        writer.setFade(undefined);
        expect(groups().map(({ opacity, paths }) => [opacity, paths[0]])).toEqual([
            ['', ''],
            ['', 'M0,0L75.5,0'],
        ]);
    });

    it('writes with an area only the links inside it, and arrow heads by the line width', () => {
        const { writer, groups, b } = setup();

        b.y = 100;
        // The dashed link lies left of the area.
        writer.write({ x: 10, y: -10, width: 150, height: 150 });
        expect(groups()[0]?.paths.slice(0, 2)).toEqual(['M0,0L82.68,82.68', '']);

        writer.setStrokeWidth(0.4);
        writer.write();
        expect(groups()[0]?.paths[2]).toBe(
            'M79.51,81.77L82.9,82.9L81.77,79.51ZM-1.6,172.62L0,175.82L1.6,172.62Z'
        );
    });

    it('writes only the arrow heads for a new line width, also of links left out', () => {
        const { writer, groups, b } = setup();
        writer.writeHeads();
        expect(groups()[0]?.paths).toEqual(['', '', '']);
        // The dashed link lies left of the area.
        writer.write({ x: 10, y: -10, width: 150, height: 150 });

        // Where the lines were written last, not where the node is now.
        b.y = 100;
        writer.setStrokeWidth(0.4);
        writer.writeHeads();

        expect(groups()[0]?.paths).toEqual(['M0,0L75.5,0', '', 'M72.62,1.6L75.82,0L72.62,-1.6Z']);
    });

    // StrictMode detaches and attaches the layer of a new canvas after the links are set.
    it('keeps the links without a layer and gives a new layer the last paths and fading', () => {
        const { writer, inheritance } = setup();
        writer.write();
        writer.setFade(new Set([inheritance]));

        writer.bind(null);
        const layer = drawLayer();
        writer.bind(layer);

        const [kept, rest] = Array.from(layer.children as HTMLCollectionOf<SVGGElement>);
        expect(kept?.children[1]?.getAttribute('d')).toBe('M0,0L0,175.5');
        expect(rest?.children[0]?.getAttribute('d')).toBe('M0,0L75.5,0');
        expect(rest?.style.opacity).toBe('0.1');
    });
});
