import { useState } from 'react';
import { LastUpdated } from '../../../shared/components/LastUpdated';
import { Icon } from '../../../ui/Icon/Icon';
import { Stack } from '../../../ui/Stack/Stack';
import { StatCard } from '../../../ui/StatCard/StatCard';
import { AppointmentStatusBadge } from '../components/AppointmentStatusBadge';
import { AppointmentTooltip } from '../components/AppointmentTooltip';

export const AppointmentQuickView = ({ item, onClose, onConfirm }) => {
  const [attempts, setAttempts] = useState(0);

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  if (!item) {
    return null;
  }

  return (
    <div role="dialog" className="appointment-quick-view">
      <AppointmentTooltip label="Appointment tooltip" />
      <AppointmentStatusBadge label="Appointment status badge" />
      <Stack variant="ghost" />
      <Icon size="small" />
      <StatCard size="small" />
      <LastUpdated title="Last updated" />
    </div>
  );
};
