import { Checkbox } from '../../../ui/Checkbox/Checkbox';
import { AppointmentHistoryItem } from './AppointmentHistoryItem';
import { AppointmentSortSelect } from './AppointmentSortSelect';

export const AppointmentChartPanel = ({ item, onSelect, compact }) => {
  const exportCsv = (rows) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  return (
    <article className="appointment-chart-panel">
      <AppointmentSortSelect />
      <AppointmentHistoryItem item={item} />
      <Checkbox />
    </article>
  );
};
