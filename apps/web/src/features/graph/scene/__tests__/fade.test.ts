import type { LinkEnds } from '@qualivis/core';
import { describe, expect, it, vi } from 'vitest';
import { Fading, fadeGraph } from '../fade';

const link = (source: string, target: string): LinkEnds => ({
    source: { id: source },
    target: { id: target },
});

// a → b → c → d, plus e → c.
const links = [link('a', 'b'), link('b', 'c'), link('c', 'd'), link('e', 'c')];
const on = { fade: true, highlightIndirectNodes: true };

describe('fadeGraph', () => {
    it('keeps the node, its neighbours and the nodes reached from it (§12)', () => {
        const faded = fadeGraph('b', links, true);

        expect([...faded.opaqueNodes].sort()).toEqual(['a', 'b', 'c', 'd']);
        expect([...faded.indirectNodes]).toEqual(['d']);
        expect([...faded.opaqueLinks]).toEqual([links[0], links[1], links[2]]);
    });

    it('fades the indirect nodes too without "highlight indirect nodes"', () => {
        const faded = fadeGraph('b', links, false);

        expect([...faded.opaqueNodes].sort()).toEqual(['a', 'b', 'c']);
        expect(faded.indirectNodes.size).toBe(0);
        expect([...faded.opaqueLinks]).toEqual([links[0], links[1]]);
    });
});

describe('Fading', () => {
    it('fades nothing without the setting "fade" and shows all when it goes off', () => {
        const show = vi.fn();
        const fading = new Fading(links, show);

        fading.fadeTo('b', { ...on, fade: false });
        expect(show).not.toHaveBeenCalled();

        fading.fadeTo('b', on);
        fading.configure({ ...on, fade: false });
        expect(show).toHaveBeenLastCalledWith(undefined);
    });

    it('neither fades nor shows everything while a node is dragged', () => {
        const show = vi.fn();
        const fading = new Fading(links, show);
        fading.fadeTo('b', on);

        fading.setDragging(true);
        fading.fadeTo('d', on);
        fading.fadeIn();
        expect(show).toHaveBeenCalledTimes(1);

        fading.setDragging(false);
        fading.fadeIn();
        expect(show).toHaveBeenLastCalledWith(undefined);
    });
});
