/** A value of the scene that React reads with `useSyncExternalStore(store.subscribe, store.get)`. */
export type Store<T> = {
    get: () => T;
    subscribe: (listener: () => void) => () => void;
};

export type WritableStore<T> = Store<T> & {
    /** Tells the listeners only when the value changes (`Object.is`). */
    set: (value: T) => void;
};

export const createStore = <T>(initial: T): WritableStore<T> => {
    let value = initial;
    const listeners = new Set<() => void>();
    return {
        get: () => value,
        set: next => {
            if (Object.is(next, value)) {
                return;
            }
            value = next;
            for (const listener of listeners) {
                listener();
            }
        },
        subscribe: listener => {
            listeners.add(listener);
            return () => listeners.delete(listener);
        },
    };
};
