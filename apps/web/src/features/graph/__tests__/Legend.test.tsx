import { describe, expect, it } from 'vitest';
import { renderWithState } from '../../../test/renderWithState';
import { svgMarkup } from '../../../test/svgSnapshot';
import { Legend } from '../Legend';

describe('Legend', () => {
    // The app view draws inner functions as preview circles; links are composition and
    // inheritance there, function use in the component view.
    it.each(['app', 'component'] as const)('shows the symbols of the %s view', async view => {
        const { container } = renderWithState(<Legend view={view} />);

        await expect(svgMarkup(container.firstElementChild as Element)).toMatchFileSnapshot(
            `__snapshots__/Legend.${view}.html`
        );
    });
});
