import type { LinkEnds } from '@qualivis/core';
import { describe, expect, it, vi } from 'vitest';
import { Fading, fadeGraph } from '../fade';

const link = (source: string, target: string): LinkEnds => ({
    source: { id: source },
    target: { id: target },
});

// a → b → c → d, plus e → c.
const links = [link('a', 'b'), link('b', 'c'), link('c', 'd'), link('e', 'c')];

describe('fadeGraph', () => {
    it('keeps the node, its neighbours and the nodes reached from it', () => {
        const faded = fadeGraph('b', links);

        expect([...faded.opaqueNodes].sort()).toEqual(['a', 'b', 'c', 'd']);
        expect([...faded.indirectNodes]).toEqual(['d']);
        expect([...faded.opaqueLinks]).toEqual([links[0], links[1], links[2]]);
    });
});

describe('Fading', () => {
    it('shows a fade once per node', () => {
        const show = vi.fn();
        const fading = new Fading(links, show);

        fading.fadeTo('b');
        fading.fadeTo('b');
        expect(show).toHaveBeenCalledTimes(1);
    });

    it('neither fades nor shows everything while a node is dragged', () => {
        const show = vi.fn();
        const fading = new Fading(links, show);
        fading.fadeTo('b');

        fading.setDragging(true);
        fading.fadeTo('d');
        fading.fadeIn();
        expect(show).toHaveBeenCalledTimes(1);

        fading.setDragging(false);
        fading.fadeIn();
        expect(show).toHaveBeenLastCalledWith(undefined);
    });
});
