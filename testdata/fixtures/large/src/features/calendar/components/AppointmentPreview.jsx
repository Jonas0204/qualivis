import { Stack } from '../../../ui/Stack/Stack';
import { AppointmentActionsMenu } from './AppointmentActionsMenu';
import { AppointmentAvatar } from './AppointmentAvatar';
import { AppointmentPriorityIcon } from './AppointmentPriorityIcon';

export const AppointmentPreview = ({ item, onSelect, compact }) => {
  const validate = (values) => {
    const errors = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  return (
    <article className="appointment-preview">
      <AppointmentPriorityIcon label="Appointment priority icon" />
      <AppointmentAvatar label="Appointment avatar" />
      <AppointmentActionsMenu />
      <Stack variant="ghost" />
    </article>
  );
};
