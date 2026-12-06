import { getNodeIcons, metricRows, type Unit } from '@qualivis/core';
import { atom } from 'jotai';
import { analysisResultAtom } from './analysisAtoms';
import { componentIdAtom } from './componentIdAtom';
import { viewGraphAtom } from './viewAtoms';

/**
 * What the user selected, and the component view it was selected in (undefined: the app view).
 * The units are those of the analysis result, not copies.
 */
type Selection = { componentId: string | undefined; units: readonly Unit[] };

const selectionAtom = atom<Selection | undefined>(undefined);

/**
 * The selected units: in a component view without a selection of its own all components of its
 * file, otherwise the last selection.
 */
export const selectedUnitsAtom = atom<readonly Unit[]>(get => {
    const selection = get(selectionAtom);
    const componentId = get(componentIdAtom);
    const result = get(analysisResultAtom);
    if (
        result &&
        componentId !== undefined &&
        selection?.componentId !== componentId &&
        get(viewGraphAtom)?.view === 'component'
    ) {
        const file = result.components.get(componentId)?.file;
        return [...result.components.values()]
            .filter(component => component.file === file)
            .map(component => component.unit);
    }
    return selection?.units ?? [];
});

/** The unit the code quality panel shows: the first selected one. */
export const selectedUnitAtom = atom(get => get(selectedUnitsAtom)[0]);

/** The metric bars and the hints of that unit. */
export const selectedMetricRowsAtom = atom(get => {
    const unit = get(selectedUnitAtom);
    return unit ? metricRows(unit) : [];
});

export const selectedIconsAtom = atom(get => {
    const unit = get(selectedUnitAtom);
    return unit ? getNodeIcons(unit) : [];
});

/** Ids of the selected units. */
export const selectedIdsAtom = atom<ReadonlySet<string>>(
    get => new Set(get(selectedUnitsAtom).map(unit => unit.id))
);

/** Selects one unit: a node of the graph, or the function of a preview circle. */
export const selectUnitAtom = atom(null, (get, set, unit: Unit) => {
    const componentId = get(componentIdAtom);
    const selection = get(selectionAtom);
    // A second click, e.g. to end the fading: the same selection again, so nothing renders.
    const [only, ...others] =
        selection && selection.componentId === componentId ? selection.units : [];
    if (only === unit && others.length === 0) {
        return;
    }
    set(selectionAtom, { componentId, units: [unit] });
});

/** Clears the selection; also in a component view, which then shows none. */
export const deselectAtom = atom(null, (get, set) => {
    set(selectionAtom, { componentId: get(componentIdAtom), units: [] });
});

/** A new analysis starts without a selection. */
export const resetSelectionAtom = atom(null, (_get, set) => {
    set(selectionAtom, undefined);
});
