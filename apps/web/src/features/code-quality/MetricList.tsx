import { Accordion } from 'common-components';
import { useAtomValue } from 'jotai';
import { selectedMetricRowsAtom } from '../../state/selectionAtoms';
import { MetricExplanation } from './MetricExplanation';
import { MetricSummary } from './MetricSummary';

/** The metrics of the selected node; a click on one opens its explanation (ADR-011 A23). */
export const MetricList = () => {
    const rows = useAtomValue(selectedMetricRowsAtom);
    return rows.length === 0 ? null : (
        <Accordion
            items={rows.map(row => ({
                id: row.id,
                title: <MetricSummary row={row} />,
                content: <MetricExplanation row={row} />,
            }))}
        />
    );
};
