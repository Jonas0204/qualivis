import { Badge } from '../../../ui/Badge/Badge';
import { AppointmentCommentItem } from '../components/AppointmentCommentItem';
import { AppointmentTagChip } from '../components/AppointmentTagChip';
import { AppointmentTooltip } from '../components/AppointmentTooltip';

export function AppointmentAdvancedFields({ value, onChange, onSubmit }) {
  const formatAmount = (cents) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const exportCsv = (rows) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  return (
    <form className="appointment-advanced-fields">
      <AppointmentTooltip label="Appointment tooltip" />
      <AppointmentCommentItem />
      <AppointmentTagChip label="Appointment tag chip" />
      <Badge variant="secondary">Print</Badge>
      <strong>{formatAmount(129900)}</strong>
    </form>
  );
}
