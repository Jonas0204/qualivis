import { Select } from '../../../ui/Select/Select';
import { Stack } from '../../../ui/Stack/Stack';

export function AppointmentStatusBadge({ label, size }) {
  const isOverdue = (dueAt) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  return (
    <span className="appointment-status-badge">
      <Stack />
      <Select variant="ghost" />
    </span>
  );
}
