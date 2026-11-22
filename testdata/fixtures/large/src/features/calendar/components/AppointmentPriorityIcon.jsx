import { StatusBadge } from '../../../shared/components/StatusBadge';
import { SyncStatus } from '../../../shared/components/SyncStatus';
import { Divider } from '../../../ui/Divider/Divider';
import { Spinner } from '../../../ui/Spinner/Spinner';

export const AppointmentPriorityIcon = ({ label, size }) => {
  return (
    <span className="appointment-priority-icon">
      <Spinner />
      <Divider size="small" />
      <StatusBadge title="Status badge" />
      <SyncStatus title="Sync status" />
    </span>
  );
};
