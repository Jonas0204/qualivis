import { atom } from 'jotai';

/** The search parameter that holds the component of the component view. */
const componentParam = 'id';

/** Changes whenever the URL may have changed: a write below, or back and forward. */
const urlVersionAtom = atom(0);
urlVersionAtom.onMount = setVersion => {
    const bump = () => setVersion(version => version + 1);
    // The URL may have changed while nothing read the atom.
    bump();
    window.addEventListener('popstate', bump);
    return () => window.removeEventListener('popstate', bump);
};

const readComponentId = () =>
    new URLSearchParams(window.location.search).get(componentParam) ?? undefined;

/**
 * The component of the component view: `?id=` of the URL, the only place it is kept. Opening or
 * leaving a component view adds a history entry, so the browser's back and forward buttons go
 * between the views. The path stays; only `?id=` changes.
 */
export const componentIdAtom = atom(
    get => {
        get(urlVersionAtom);
        return readComponentId();
    },
    (_get, set, componentId: string | undefined) => {
        // From the URL itself: unmounted, the atom may not have seen back and forward.
        if (componentId === readComponentId()) {
            return;
        }
        const url = new URL(window.location.href);
        if (componentId === undefined) {
            url.searchParams.delete(componentParam);
        } else {
            // URLSearchParams encodes '#' as %23, so it does not become the fragment.
            url.searchParams.set(componentParam, componentId);
        }
        window.history.pushState(null, '', url);
        set(urlVersionAtom, version => version + 1);
    }
);
