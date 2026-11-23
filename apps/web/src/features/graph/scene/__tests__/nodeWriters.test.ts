import type { VisualNode } from '@qualivis/core';
import { describe, expect, it, vi } from 'vitest';
import { writeNodeFade, writeNodePositions } from '../nodeWriters';

const svgElement = <K extends keyof SVGElementTagNameMap>(name: K) =>
    document.createElementNS('http://www.w3.org/2000/svg', name);

const node = (id: string, x?: number, y?: number): VisualNode => ({
    id,
    x,
    y,
    width: 20,
    height: 20,
    warn: false,
    error: false,
});

const setup = (nodes: VisualNode[]) => {
    const layer = svgElement('g');
    for (const _ of nodes) {
        layer.append(svgElement('g'));
    }
    const groups = Array.from(layer.children) as SVGGElement[];
    return {
        layer,
        groups,
        state: () =>
            groups.map(group => ({
                transform: group.getAttribute('transform'),
                display: group.style.display,
            })),
    };
};

describe('writeNodePositions', () => {
    it('moves the groups, hides nodes without position and, with an area, those outside', () => {
        const nodes = [node('a', 0, 0), node('b', 100, 0), node('c')];
        const { layer, state } = setup(nodes);

        writeNodePositions(layer, nodes);
        expect(state()).toEqual([
            { transform: 'translate(0, 0)', display: '' },
            { transform: 'translate(100, 0)', display: '' },
            { transform: null, display: 'none' },
        ]);

        // Outside the area: hidden where it was.
        Object.assign(nodes[1] as VisualNode, { x: 900 });
        Object.assign(nodes[2] as VisualNode, { x: 10, y: 10 });
        writeNodePositions(layer, nodes, { x: -50, y: -50, width: 100, height: 100 });
        expect(state()).toEqual([
            { transform: 'translate(0, 0)', display: '' },
            { transform: 'translate(100, 0)', display: 'none' },
            { transform: 'translate(10, 10)', display: '' },
        ]);

        Object.assign(nodes[1] as VisualNode, { y: 1 / 3 });
        writeNodePositions(layer, nodes);
        expect(state()[1]).toEqual({ transform: 'translate(900, 0.33)', display: '' });
    });

    it('writes only what changed', () => {
        const nodes = [node('a', 0, 0)];
        const { layer, groups } = setup(nodes);
        writeNodePositions(layer, nodes);
        const setAttribute = vi.spyOn(groups[0] as SVGGElement, 'setAttribute');

        writeNodePositions(layer, nodes);

        expect(setAttribute).not.toHaveBeenCalled();
    });
});

describe('writeNodeFade', () => {
    it('fades the other nodes, fills the indirect ones lightly and shows all again', () => {
        const nodes = [node('a'), node('b'), node('c')];
        const { layer, groups } = setup(nodes);
        const fade = () =>
            groups.map(group => [
                group.style.opacity,
                group.style.getPropertyValue('--qv-node-fill'),
            ]);

        writeNodeFade(layer, nodes, {
            opaqueNodes: new Set(['a', 'c']),
            indirectNodes: new Set(['c']),
        });
        expect(fade()).toEqual([
            ['', ''],
            ['0.1', ''],
            ['', 'var(--qv-graph-indirect-fill)'],
        ]);

        writeNodeFade(layer, nodes, undefined);
        expect(fade()).toEqual([
            ['', ''],
            ['', ''],
            ['', ''],
        ]);
    });
});
