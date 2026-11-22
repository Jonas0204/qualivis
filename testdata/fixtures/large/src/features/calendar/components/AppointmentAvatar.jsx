import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import { Pagination } from '../../../ui/Pagination/Pagination';
import { AppointmentPriorityIcon } from './AppointmentPriorityIcon';

export const AppointmentAvatar = ({ label, size }) => {
  const summarize = (values) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const pickColor = (status) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  return (
    <span className="appointment-avatar">
      <AppointmentPriorityIcon label="Appointment priority icon" />
      <Pagination size="small" />
      <DropdownMenu variant="ghost" />
      <span className={'dot dot-' + pickColor('open')} />
    </span>
  );
};
