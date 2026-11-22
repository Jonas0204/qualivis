import { act, fireEvent } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Camera, type CameraMeasure } from '../camera';

// jsdom has no layout; getBoundingClientRect of the SVG is all zeros, so screen = client point.
const measure: CameraMeasure = {
    bounds: () => ({ x: 0, y: 0, width: 200, height: 100 }),
    viewport: () => ({ width: 400, height: 400 }),
};

const setup = (measured = measure) => {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    svg.append(group);
    document.body.append(svg);
    const camera = new Camera(measured);
    const unbind = camera.bindSvg(svg);
    camera.bindGroup(group);
    const onZoom = vi.fn();
    const onLinkWidth = vi.fn();
    camera.onZoom(onZoom);
    camera.onLinkWidth(onLinkWidth);
    /** What the zoom group shows. */
    const shown = () => ({
        transform: group.getAttribute('transform'),
        label: group.style.getPropertyValue('--qv-label-font-size'),
        link: group.style.getPropertyValue('--qv-link-stroke-width'),
    });
    return { camera, svg, unbind, onZoom, onLinkWidth, shown };
};

const wheel = (svg: Element, init: WheelEventInit) => {
    const event = new WheelEvent('wheel', { bubbles: true, cancelable: true, ...init });
    svg.dispatchEvent(event);
    return event;
};

const pan = (svg: Element, from: [number, number], to: [number, number], init = {}) => {
    fireEvent.pointerDown(svg, { pointerId: 1, clientX: from[0], clientY: from[1], ...init });
    fireEvent.pointerMove(window, { pointerId: 1, clientX: to[0], clientY: to[1] });
    fireEvent.pointerUp(window, { pointerId: 1, clientX: to[0], clientY: to[1] });
};

const wait = (ms: number) => act(() => vi.advanceTimersByTime(ms));

describe('Camera', () => {
    beforeEach(() => {
        vi.useFakeTimers({
            toFake: ['requestAnimationFrame', 'cancelAnimationFrame', 'setTimeout', 'clearTimeout'],
        });
    });
    afterEach(() => {
        // A pan swallows the next click until the next task (suppressNextClick).
        vi.runOnlyPendingTimers();
        vi.useRealTimers();
        document.body.replaceChildren();
    });

    it('shows the current frame when the zoom group is bound', () => {
        expect(setup().shown()).toEqual({
            transform: 'translate(0,0) scale(1)',
            label: '14px',
            link: '0.8',
        });
    });

    it('zooms around the pointer on wheel, easing what is on screen for 100 ms', () => {
        const { camera, svg, onZoom, shown } = setup();

        const event = wheel(svg, { deltaY: -500, clientX: 100, clientY: 50 });

        // Factor 2; the point (100, 50) stays where it is. The transform is there at once.
        expect(camera.transform).toEqual({ k: 2, x: -100, y: -50 });
        expect(camera.percent.get()).toBe(200);
        expect(event.defaultPrevented).toBe(true);
        expect(onZoom.mock.calls).toEqual([[2]]);
        expect(shown().transform).toBe('translate(0,0) scale(1)');

        wait(50);
        const k = Number(/scale\((.*)\)/.exec(shown().transform ?? '')?.[1]);
        expect(k).toBeGreaterThan(1);
        expect(k).toBeLessThan(2);

        wait(100);
        expect(shown().transform).toBe('translate(-100,-50) scale(2)');
        expect(vi.getTimerCount()).toBe(0);
    });

    it('eases a second wheel step from what is on screen', () => {
        const { svg, shown } = setup();
        wheel(svg, { deltaY: -500 });
        wait(50);
        const between = shown().transform;

        wheel(svg, { deltaY: -500 });

        expect(shown().transform).toBe(between);
        wait(150);
        expect(shown().transform).toBe('translate(0,0) scale(4)');
    });

    it('zooms the graph instead of the page on Ctrl+wheel (pinch on the touchpad, A12)', () => {
        const { camera, svg } = setup();

        // Ten times the plain wheel: deltaY -50 gives factor 2, like -500 without Ctrl.
        const event = wheel(svg, { deltaY: -50, clientX: 100, clientY: 50, ctrlKey: true });

        expect(camera.transform).toEqual({ k: 2, x: -100, y: -50 });
        expect(event.defaultPrevented).toBe(true);
    });

    it('leaves wheels without a scale change to the browser', () => {
        const { camera, svg } = setup();

        expect(wheel(svg, { deltaX: 100, deltaY: 0 }).defaultPrevented).toBe(false);
        expect(camera.transform).toEqual({ k: 1, x: 0, y: 0 });
    });

    it('pans with the left button; the pointer down ends the wheel transition at its target', () => {
        const { camera, svg, shown } = setup();
        wheel(svg, { deltaY: -500 });

        fireEvent.pointerDown(svg, { pointerId: 1, clientX: 100, clientY: 100, button: 2 });
        expect(shown().transform).toBe('translate(0,0) scale(2)');

        pan(svg, [100, 100], [130, 90]);
        expect(camera.transform).toEqual({ k: 2, x: 30, y: -10 });
        expect(shown().transform).toBe('translate(30,-10) scale(2)');
    });

    it('swallows the click after a pan, but not after a pointer down without a move', () => {
        const { camera, svg } = setup();
        const onClick = vi.fn();
        svg.addEventListener('click', onClick);

        pan(svg, [100, 100], [130, 90]);
        fireEvent.click(svg);
        expect(onClick).not.toHaveBeenCalled();

        wait(0);
        pan(svg, [5, 5], [5, 5]);
        fireEvent.click(svg);
        expect(onClick).toHaveBeenCalledTimes(1);
        expect(camera.transform).toEqual({ k: 1, x: 30, y: -10 });
    });

    it('does not pan with another button or with Ctrl', () => {
        const { camera, svg } = setup();

        pan(svg, [100, 100], [130, 90], { button: 2 });
        pan(svg, [100, 100], [130, 90], { ctrlKey: true });

        expect(camera.transform).toEqual({ k: 1, x: 0, y: 0 });
    });

    it('zooms with two fingers around their midpoint and pans on with the finger left', () => {
        const { camera, svg } = setup();
        fireEvent.pointerDown(svg, { pointerId: 11, clientX: 100, clientY: 100 });
        fireEvent.pointerDown(svg, { pointerId: 12, clientX: 200, clientY: 100 });

        // Twice the distance: k = 2, the grabbed midpoint (150, 100) stays under the fingers (200, 100).
        fireEvent.pointerMove(window, { pointerId: 12, clientX: 300, clientY: 100 });
        expect(camera.transform).toEqual({ k: 2, x: -100, y: -100 });

        // No jump: the finger left grabs the graph point under it now.
        fireEvent.pointerUp(window, { pointerId: 12, clientX: 300, clientY: 100 });
        fireEvent.pointerMove(window, { pointerId: 11, clientX: 110, clientY: 100 });
        expect(camera.transform).toEqual({ k: 2, x: -90, y: -100 });
    });

    it('ignores a third finger and pans when two fingers move alike', () => {
        const { camera, svg } = setup();
        fireEvent.pointerDown(svg, { pointerId: 11, clientX: 100, clientY: 100 });
        fireEvent.pointerDown(svg, { pointerId: 12, clientX: 200, clientY: 100 });
        fireEvent.pointerDown(svg, { pointerId: 13, clientX: 300, clientY: 300 });

        fireEvent.pointerMove(window, { pointerId: 13, clientX: 0, clientY: 0 });
        expect(camera.transform).toEqual({ k: 1, x: 0, y: 0 });

        fireEvent.pointerMove(window, { pointerId: 11, clientX: 110, clientY: 120 });
        fireEvent.pointerMove(window, { pointerId: 12, clientX: 210, clientY: 120 });
        expect(camera.transform).toEqual({ k: 1, x: 10, y: 20 });
    });

    it('starts again on a pointer down whose pointer up got lost', () => {
        const { camera, svg } = setup();
        fireEvent.pointerDown(svg, { pointerId: 1, clientX: 100, clientY: 100 });
        fireEvent.pointerDown(svg, { pointerId: 1, clientX: 0, clientY: 0 });

        fireEvent.pointerMove(window, { pointerId: 1, clientX: 30, clientY: 40 });

        expect(camera.transform).toEqual({ k: 1, x: 30, y: 40 });
    });

    it('zooms to fit in 250 ms, with the zoom level on the way, and ends exactly there', () => {
        const { camera, shown } = setup();
        const target = { k: 1.9, x: 200 - 1.9 * 100, y: 200 - 1.9 * 50 };

        camera.zoomToFit();
        wait(100);
        expect(camera.percent.get()).toBeGreaterThan(100);
        expect(camera.percent.get()).toBeLessThan(190);
        expect(shown().transform).toBe(
            `translate(${camera.transform.x},${camera.transform.y}) scale(${camera.transform.k})`
        );

        wait(200);
        expect(camera.transform).toEqual(target);
        expect(vi.getTimerCount()).toBe(0);
    });

    it('zooms to 100 %, centred on the graph', () => {
        const { camera } = setup();

        camera.zoomTo100();
        wait(300);

        expect(camera.transform).toEqual({ k: 1, x: 100, y: 150 });
    });

    it('has nothing to fit without a drawn graph', () => {
        const { camera } = setup({
            ...measure,
            bounds: () => ({ x: 0, y: 0, width: 0, height: 0 }),
        });

        camera.zoomToFit();

        expect(vi.getTimerCount()).toBe(0);
    });

    it('stops a running zoom to fit on wheel and on a pan', () => {
        const { camera, svg } = setup();
        camera.zoomToFit();
        wait(100);

        wheel(svg, { deltaY: -500 });
        const zoomed = camera.transform;
        wait(300);
        expect(camera.transform).toBe(zoomed);

        camera.zoomToFit();
        wait(100);
        fireEvent.pointerDown(svg, { pointerId: 1, clientX: 0, clientY: 0 });
        const held = camera.transform;
        wait(300);
        expect(camera.transform).toBe(held);
    });

    it('caps label size and link width when zoomed in and keeps them when zoomed out (V5)', () => {
        const { camera, svg, shown, onLinkWidth } = setup();

        // k = 4: labels would be 56 px, links 3.2 on screen.
        wheel(svg, { deltaY: -1000 });
        wait(150);
        expect(shown()).toEqual({
            transform: 'translate(0,0) scale(4)',
            label: '5px',
            link: '0.4',
        });
        expect(onLinkWidth.mock.calls).toEqual([[0.4]]);

        // Zooming out keeps them (legacy quirk V5); a pan leaves the width alone.
        wheel(svg, { deltaY: 1000 });
        wait(150);
        pan(svg, [0, 0], [10, 10]);
        expect(shown().label).toBe('5px');
        expect(onLinkWidth).toHaveBeenCalledTimes(1);

        // A new layout run starts with the defaults.
        camera.resetStyle({});
        expect(shown()).toMatchObject({ label: '14px', link: '0.8' });
        expect(onLinkWidth.mock.calls).toEqual([[0.4], [0.8]]);
    });

    it('shows a restored transform at once', () => {
        const { camera, shown, onZoom } = setup();

        camera.restore({ k: 3, x: 10, y: 20 });

        expect(shown().transform).toBe('translate(10,20) scale(3)');
        expect(onZoom.mock.calls).toEqual([[3]]);
    });

    it('stops listening and animating when the SVG is unbound', () => {
        const { camera, svg, unbind, onZoom } = setup();
        camera.zoomToFit();

        unbind();
        wheel(svg, { deltaY: -500 });

        expect(onZoom).not.toHaveBeenCalled();
        expect(vi.getTimerCount()).toBe(0);
    });
});
