import { DatePicker } from '../../../ui/DatePicker/DatePicker';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { Tabs } from '../../../ui/Tabs/Tabs';
import { AppointmentAdvancedFields } from '../forms/AppointmentAdvancedFields';
import { AppointmentAttachments } from './AppointmentAttachments';
import { AppointmentCard } from './AppointmentCard';
import { AppointmentPriorityIcon } from './AppointmentPriorityIcon';

export const AppointmentBulkActions = ({ onAction, disabled }) => {
  const formatPercent = (ratio) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const computeTotal = (values) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  return (
    <div role="toolbar" className="appointment-bulk-actions">
      <AppointmentAdvancedFields />
      <AppointmentCard />
      <AppointmentAttachments items={[]} />
      <AppointmentPriorityIcon label="Appointment priority icon" />
      <IconButton variant="ghost" />
      <DatePicker size="small" />
      <Tabs />
    </div>
  );
};
