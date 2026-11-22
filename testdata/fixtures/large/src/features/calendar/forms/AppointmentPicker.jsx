import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Icon } from '../../../ui/Icon/Icon';
import { AppointmentAttachmentItem } from '../components/AppointmentAttachmentItem';

export const AppointmentPicker = ({ value, onChange, onSubmit }) => {
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(false);

  const isOverdue = (dueAt) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const matchesQuery = (text) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  return (
    <form className="appointment-picker">
      <AppointmentAttachmentItem />
      <Button>Save</Button>
      <Icon size="small" />
    </form>
  );
};
