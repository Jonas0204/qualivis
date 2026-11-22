import type {
    LayoutFactory,
    LayoutKey,
    LayoutOptions,
} from '../features/graph/layout/createLayout';
import type { LayoutEngine, LayoutNode } from '../features/graph/layout/types';

/** A layout engine that ticks and ends when the test says so. */
export type FakeEngine = LayoutEngine & {
    method: LayoutKey;
    options: LayoutOptions;
    /** Moves the nodes and reports a tick, like a step of the layout. */
    tick: (move?: (node: LayoutNode, index: number) => void) => void;
    /** Reports the end of the layout. */
    end: () => void;
    readonly started: boolean;
    readonly stopped: boolean;
    readonly halts: number;
    /** The calls of `drag` and `dragEnd`, e.g. `drag a 10 20`, `dragEnd a false`. */
    readonly drags: string[];
};

type FakeLayoutOptions = {
    /** Ends at once when started, like an engine that has nothing to lay out. */
    endOnStart?: boolean;
};

/**
 * Engines that place unplaced nodes in a row (100 apart) when they are made, as the real engines
 * give new nodes their start positions; `engines` holds every engine made.
 */
export const fakeLayout = ({ endOnStart = false }: FakeLayoutOptions = {}) => {
    const engines: FakeEngine[] = [];
    const createLayout: LayoutFactory = (method, options) => {
        const ticks = new Set<() => void>();
        const ends = new Set<() => void>();
        options.nodes.forEach((node, index) => {
            node.x ??= index * 100;
            node.y ??= 0;
        });
        let started = false;
        let stopped = false;
        let halts = 0;
        const drags: string[] = [];
        const end = () => {
            for (const listener of ends) {
                listener();
            }
        };
        const engine: FakeEngine = {
            method,
            options,
            get started() {
                return started;
            },
            get stopped() {
                return stopped;
            },
            get halts() {
                return halts;
            },
            start: () => {
                started = true;
                if (endOnStart) {
                    end();
                }
            },
            stop: () => {
                stopped = true;
            },
            halt: () => {
                halts++;
                end();
            },
            onTick: listener => {
                ticks.add(listener);
                return () => ticks.delete(listener);
            },
            onEnd: listener => {
                ends.add(listener);
                return () => ends.delete(listener);
            },
            drags,
            drag: (node, { x, y }) => {
                drags.push(`drag ${node.id} ${x} ${y}`);
            },
            dragEnd: (node, { pin }) => {
                drags.push(`dragEnd ${node.id} ${pin}`);
            },
            tick: move => {
                if (move) {
                    options.nodes.forEach(move);
                }
                for (const listener of ticks) {
                    listener();
                }
            },
            end,
        };
        engines.push(engine);
        return engine;
    };
    const last = (): FakeEngine => {
        const engine = engines.at(-1);
        if (!engine) {
            throw new Error('no layout engine made');
        }
        return engine;
    };
    return { createLayout, engines, last };
};
