import { fn, metrics } from '@qualivis/core/testing';
import { act } from '@testing-library/react';
import { createStore } from 'jotai';
import { describe, expect, it } from 'vitest';
import { selectUnitAtom } from '../../../state/selectionAtoms';
import { fullScreenAtom } from '../../../state/viewAtoms';
import { renderWithState } from '../../../test/renderWithState';
import { GraphPage } from '../GraphPage';

const selected = fn('render', {
    metrics: metrics({
        loc: 34,
        logicalLoc: 20,
        cyclomatic: 3,
        halsteadDifficulty: 34.286,
        halsteadBugs: 0.373,
    }),
});

const drawPage = () => {
    const store = createStore();
    store.set(selectUnitAtom, selected);
    return renderWithState(<GraphPage />, { store });
};

describe('GraphPage', () => {
    it('shows the graph and the code quality of the selection side by side', () => {
        const { container, getByRole } = drawPage();

        expect(container.querySelector('.qv-graph-area')).not.toBeNull();
        const side = getByRole('complementary', { name: 'Code quality' });
        expect(side.querySelector('h2')?.textContent).toBe('Code Quality render');
    });

    it('hides the side column in full screen and keeps its panel mounted', () => {
        const { getByRole, queryByRole, store } = drawPage();

        act(() => store.set(fullScreenAtom, true));

        expect(queryByRole('complementary')).toBeNull();
        const hidden = getByRole('complementary', { hidden: true });
        expect(hidden.querySelector('h2')?.textContent).toBe('Code Quality render');

        act(() => store.set(fullScreenAtom, false));
        expect(getByRole('complementary', { name: 'Code quality' })).toBeTruthy();
    });
});
