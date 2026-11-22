import { Button } from '../../../ui/Button/Button';
import { TableRow } from '../../../ui/TableRow/TableRow';
import { AppointmentSortSelect } from './AppointmentSortSelect';

export const AppointmentHistory = ({ items, onSelect, loading }) => {
  const isOverdue = (dueAt) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const formatPercent = (ratio) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const formatDate = (value) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  if (loading) {
    return null;
  }

  return (
    <section className="appointment-history">
      <AppointmentSortSelect />
      <Button>Share</Button>
      <TableRow variant="ghost" />
    </section>
  );
};
