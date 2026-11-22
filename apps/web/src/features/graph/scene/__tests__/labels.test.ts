import type { VisualNode } from '@qualivis/core';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { LabelScheduler } from '../labels';

const svgElement = (name: string) => document.createElementNS('http://www.w3.org/2000/svg', name);

const node = (id: string): VisualNode => ({ id, width: 20, height: 20, warn: false, error: false });

/** Three node groups with a label each, as GraphNode draws them. */
const setup = (xs = [0, 10, 100]) => {
    const layer = svgElement('g') as SVGGElement;
    const nodes = xs.map((_, index) => node(`n${index}`));
    for (const _ of nodes) {
        const group = svgElement('g');
        const text = svgElement('text');
        text.append(svgElement('tspan'));
        group.append(text);
        layer.append(group);
    }
    const labels = Array.from(layer.querySelectorAll('tspan'));
    const shownWhileMeasured: string[] = [];
    const scheduler = new LabelScheduler(
        () => ({ layer, nodes }),
        label => {
            shownWhileMeasured.push(label.style.display);
            return { x: xs[labels.indexOf(label)] ?? 0, y: 0, width: 40, height: 14 };
        }
    );
    const changes = vi.fn();
    scheduler.hidden.subscribe(changes);
    return { scheduler, labels, changes, shownWhileMeasured };
};

describe('LabelScheduler', () => {
    beforeEach(() => {
        vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    });
    afterEach(() => {
        vi.useRealTimers();
    });

    it('hides the earlier of two overlapping labels 250 ms after the last call (G18)', () => {
        const { scheduler } = setup();

        scheduler.schedule();
        vi.advanceTimersByTime(200);
        scheduler.schedule();
        vi.advanceTimersByTime(249);
        expect(scheduler.hidden.get().size).toBe(0);

        vi.advanceTimersByTime(1);
        expect([...scheduler.hidden.get()]).toEqual(['n0']);
    });

    it('measures every label shown and gives it its display back afterwards', () => {
        const { scheduler, labels, shownWhileMeasured } = setup();
        (labels[0] as SVGTSpanElement).style.display = 'none';

        scheduler.schedule();
        vi.runAllTimers();

        expect(shownWhileMeasured).toEqual(['', '', '']);
        expect((labels[0] as SVGTSpanElement).style.display).toBe('none');
    });

    it('keeps the set when nothing changed, so that the nodes do not render', () => {
        const { scheduler, changes } = setup();

        scheduler.schedule();
        vi.runAllTimers();
        scheduler.schedule();
        vi.runAllTimers();

        expect(changes).toHaveBeenCalledTimes(1);
    });

    it('shows all labels on a reset and hides none while switched off', () => {
        const { scheduler } = setup();
        scheduler.schedule();
        vi.runAllTimers();

        scheduler.reset();
        expect(scheduler.hidden.get().size).toBe(0);

        scheduler.configure(false);
        scheduler.schedule();
        vi.runAllTimers();
        expect(scheduler.hidden.get().size).toBe(0);
    });
});
