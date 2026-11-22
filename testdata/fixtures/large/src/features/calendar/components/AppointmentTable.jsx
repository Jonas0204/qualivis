import { Button } from '../../../ui/Button/Button';
import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import { Spinner } from '../../../ui/Spinner/Spinner';
import { AppointmentCard } from './AppointmentCard';
import { AppointmentStatusBadge } from './AppointmentStatusBadge';

export function AppointmentTable({ items, onSelect, loading }) {
  if (loading) {
    return null;
  }

  return (
    <section className="appointment-table">
      {items.map(item => (
        <AppointmentCard key={item.id} item={item} />
      ))}
      <AppointmentStatusBadge label="Appointment status badge" />
      <DropdownMenu variant="ghost" />
      <Button variant="secondary">Refresh</Button>
      <Spinner variant="ghost" />
    </section>
  );
}
