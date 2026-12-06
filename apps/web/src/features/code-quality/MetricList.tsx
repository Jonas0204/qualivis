import { QualiAccordion } from '@qualivis/qualicomps';
import { useAtomValue } from 'jotai';
import { selectedMetricRowsAtom } from '../../state/selectionAtoms';
import { MetricExplanation } from './MetricExplanation';
import { MetricSummary } from './MetricSummary';

/** The metrics of the selected node; a click on one opens its explanation. */
export const MetricList = () => {
    const rows = useAtomValue(selectedMetricRowsAtom);
    return rows.length === 0 ? null : (
        <QualiAccordion
            items={rows.map(row => ({
                id: row.id,
                title: <MetricSummary row={row} />,
                content: <MetricExplanation row={row} />,
            }))}
        />
    );
};
