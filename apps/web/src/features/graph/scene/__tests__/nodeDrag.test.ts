import { fireEvent } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { LayoutEngine, LayoutNode } from '../../layout/types';
import { NodeDrag, type NodeDragContext } from '../nodeDrag';

/** Records the drag calls of the engine. */
const fakeEngine = () => {
    const calls: string[] = [];
    const engine = {
        drag: (node, { x, y }) => calls.push(`drag ${node.id} ${x} ${y}`),
        dragEnd: (node, { pin }) => calls.push(`dragEnd ${node.id} ${pin}`),
    } as Pick<LayoutEngine, 'drag' | 'dragEnd'> as LayoutEngine;
    return { calls, engine };
};

const setup = (context: Partial<NodeDragContext> = {}) => {
    const { calls, engine } = fakeEngine();
    const node: LayoutNode = { id: 'a', width: 20, x: 5, y: 5 };
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    svg.append(group);
    document.body.append(svg);
    const dragging = vi.fn();
    const onSvgPointerDown = vi.fn();
    const drag = new NodeDrag({
        engine: () => engine,
        // Zoomed in twice and moved by (10, 20); the SVG sits at the top left (jsdom).
        transform: () => ({ k: 2, x: 10, y: 20 }),
        dragging,
        ...context,
    });
    // As the scene does: the node layer starts the drag, the SVG pans.
    group.addEventListener('pointerdown', event => drag.start(node, svg, event));
    svg.addEventListener('pointerdown', onSvgPointerDown);
    return { calls, group, dragging, onSvgPointerDown, drag };
};

const down = (group: Element, init: PointerEventInit = {}) =>
    fireEvent.pointerDown(group, { pointerId: 1, clientX: 30, clientY: 60, ...init });
const move = (clientX: number, clientY: number) =>
    fireEvent.pointerMove(window, { pointerId: 1, clientX, clientY });
const up = (init: PointerEventInit = {}) =>
    fireEvent.pointerUp(window, { pointerId: 1, clientX: 70, clientY: 100, ...init });

describe('NodeDrag', () => {
    // A drag swallows the next click until the next task (suppressNextClick); let that pass.
    afterEach(async () => {
        await new Promise(resolve => setTimeout(resolve, 0));
        document.body.replaceChildren();
    });

    it('calls drag for every move and dragEnd, keeping the offset to the pointer', () => {
        const { calls, group, dragging } = setup();

        // Pointer (30, 60) is graph point (10, 20); the node at (5, 5) keeps the offset (-5, -15).
        down(group);
        move(50, 100);
        move(70, 100);
        up();

        expect(calls).toEqual(['drag a 15 25', 'drag a 25 25', 'dragEnd a false']);
        expect(dragging.mock.calls).toEqual([[true], [false]]);
    });

    it('pins the node when Shift is held on release, not on cancel', () => {
        const pinned = setup();
        down(pinned.group);
        move(50, 100);
        up({ shiftKey: true });
        expect(pinned.calls.at(-1)).toBe('dragEnd a true');

        const cancelled = setup();
        down(cancelled.group);
        move(50, 100);
        fireEvent.pointerCancel(window, { pointerId: 1, shiftKey: true });
        expect(cancelled.calls.at(-1)).toBe('dragEnd a false');
    });

    it('treats a pointer down without a move as a click, and swallows the click after a drag', () => {
        const { calls, group, dragging } = setup();
        const onClick = vi.fn();
        group.addEventListener('click', onClick);

        down(group);
        move(30, 60);
        up({ clientX: 30, clientY: 60 });
        fireEvent.click(group);
        expect(calls).toEqual([]);
        expect(dragging).not.toHaveBeenCalled();
        expect(onClick).toHaveBeenCalledTimes(1);

        down(group);
        move(50, 100);
        up();
        fireEvent.click(group);
        expect(onClick).toHaveBeenCalledTimes(1);
    });

    it('keeps the pointer down from the background, except with another button or Ctrl', () => {
        const { calls, group, onSvgPointerDown } = setup();

        down(group);
        up();
        expect(onSvgPointerDown).not.toHaveBeenCalled();

        down(group, { button: 2 });
        move(50, 100);
        up();
        down(group, { ctrlKey: true });
        move(50, 100);
        up();
        expect(calls).toEqual([]);
        expect(onSvgPointerDown).toHaveBeenCalledTimes(2);
    });

    it('ends the running drag without pinning when a second pointer grabs a node', () => {
        const { calls, group, dragging } = setup();

        down(group);
        move(50, 100);
        // A second finger touches a node while the first one still drags.
        down(group, { pointerId: 2, clientX: 40, clientY: 80, shiftKey: true });
        expect(calls).toEqual(['drag a 15 25', 'dragEnd a false']);

        // The first finger is no longer followed; the second one drags.
        move(70, 100);
        fireEvent.pointerMove(window, { pointerId: 2, clientX: 60, clientY: 80 });
        fireEvent.pointerUp(window, { pointerId: 2, clientX: 60, clientY: 80 });
        up();

        // Pointer (40, 80) is graph point (15, 30); the node at (5, 5) keeps the offset (-10, -25).
        expect(calls.slice(2)).toEqual(['drag a 15 5', 'dragEnd a false']);
        expect(dragging.mock.calls).toEqual([[true], [false], [true], [false]]);
    });

    it('does nothing without a running engine, and ends a drag without pin on cancel', () => {
        const idle = setup({ engine: () => undefined });
        down(idle.group);
        move(50, 100);
        up();
        expect(idle.dragging).not.toHaveBeenCalled();

        // E.g. the layout run ends while a node is held: it must not stay pinned.
        const cancelled = setup();
        down(cancelled.group);
        move(50, 100);
        cancelled.drag.cancel();
        move(70, 100);
        up({ shiftKey: true });
        expect(cancelled.calls).toEqual(['drag a 15 25', 'dragEnd a false']);
        expect(cancelled.dragging.mock.calls).toEqual([[true], [false]]);
    });
});
